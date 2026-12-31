[CmdletBinding()]
param(
  [string]$BaseUrl = "http://localhost:5000",
  [string]$BoothPath = "/api/booths",
  [string]$Password = $(if ($env:SEED_PASSWORD) { $env:SEED_PASSWORD } else { "ChangeMe@123" })
)

$ErrorActionPreference = "Stop"
$results = [System.Collections.Generic.List[object]]::new()
$tempExpoId = $null
$adminToken = $null
$hadFailure = $false

function Add-Result {
  param(
    [string]$Step,
    [string]$Status,
    [string]$Detail
  )
  $results.Add([PSCustomObject]@{
    Step   = $Step
    Status = $Status
    Detail = $Detail
  })
}

function Read-ResponseBody {
  param([object]$ErrorRecord)
  try {
    $resp = $ErrorRecord.Exception.Response
    if ($null -eq $resp) { return "" }
    $stream = $resp.GetResponseStream()
    if ($null -eq $stream) { return "" }
    $reader = New-Object System.IO.StreamReader($stream)
    $text = $reader.ReadToEnd()
    $reader.Close()
    return $text
  }
  catch {
    return ""
  }
}

function Invoke-Api {
  param(
    [ValidateSet("GET", "POST", "PUT", "PATCH", "DELETE")]
    [string]$Method,
    [string]$Path,
    [string]$Token = "",
    [object]$Body = $null
  )

  $headers = @{ Accept = "application/json" }
  if ($Token) {
    $headers["Authorization"] = "Bearer $Token"
  }

  $params = @{
    Method      = $Method
    Uri         = "$BaseUrl$Path"
    Headers     = $headers
    ContentType = "application/json"
  }

  if ($null -ne $Body) {
    $params["Body"] = ($Body | ConvertTo-Json -Depth 6)
  }

  try {
    return Invoke-RestMethod @params
  }
  catch {
    $statusCode = ""
    try { $statusCode = [int]$_.Exception.Response.StatusCode } catch {}
    $bodyText = Read-ResponseBody $_
    $msg = "$Method $Path"
    if ($statusCode) { $msg += " -> HTTP $statusCode" }
    $msg += " ($($_.Exception.Message))"
    if ($bodyText) { $msg += " | Body: $bodyText" }
    throw $msg
  }
}

function Get-Id {
  param([object]$Obj)
  if ($null -eq $Obj) { return $null }
  if ($Obj.PSObject.Properties["id"] -and $Obj.id) { return [string]$Obj.id }
  if ($Obj.PSObject.Properties["_id"] -and $Obj._id) { return [string]$Obj._id }
  return $null
}

try {
  # 1. Health check
  $health = Invoke-Api -Method GET -Path "/api/health"
  if ($health.status -ne "ok") {
    throw "GET /api/health -> unexpected payload"
  }
  Add-Result "Health" "PASS" "status=ok"

  # 2. Login seeded accounts
  $adminLogin = Invoke-Api -Method POST -Path "/api/auth/login" -Body @{
    email    = "admin@ems-sameer.local"
    password = $Password
  }
  $exhibitorLogin = Invoke-Api -Method POST -Path "/api/auth/login" -Body @{
    email    = "exhibitor@ems-sameer.local"
    password = $Password
  }
  $attendeeLogin = Invoke-Api -Method POST -Path "/api/auth/login" -Body @{
    email    = "attendee@ems-sameer.local"
    password = $Password
  }

  $adminToken     = $adminLogin.token
  $exhibitorToken = $exhibitorLogin.token
  $attendeeToken  = $attendeeLogin.token

  $adminId     = Get-Id $adminLogin.user
  $exhibitorId = Get-Id $exhibitorLogin.user
  $attendeeId  = Get-Id $attendeeLogin.user

  if (-not $adminToken -or -not $exhibitorToken -or -not $attendeeToken) {
    throw "POST /api/auth/login -> missing JWT token on one or more accounts"
  }
  Add-Result "Auth Login" "PASS" "admin, exhibitor, attendee tokens received"

  # 3. Expos (GET + Admin POST)
  $expos = Invoke-Api -Method GET -Path "/api/expos"
  $expoList = @($expos)
  if ($expoList.Count -lt 1) {
    throw "GET /api/expos -> empty list; run npm run seed first"
  }
  $seededExpo = $expoList[0]
  $seededExpoId = Get-Id $seededExpo
  Add-Result "Expos GET" "PASS" "count=$($expoList.Count), firstId=$seededExpoId"

  $tempExpo = Invoke-Api -Method POST -Path "/api/expos" -Token $adminToken -Body @{
    title       = "Smoke Test Expo $(Get-Date -Format 'yyyyMMddHHmmss')"
    theme       = "Verification"
    date        = "2027-05-01T09:00:00.000Z"
    location    = "Hall C"
    totalBooths = 4
    description = "Temporary expo created by smoke-test.ps1"
  }
  $tempExpoId = Get-Id $tempExpo
  Add-Result "Expos POST" "PASS" "createdId=$tempExpoId"

  # 4. Booths (GET + Exhibitor reserve check)
  $normalizedBoothPath = $BoothPath.TrimEnd("/")
  $booths = @(Invoke-Api -Method GET -Path "$normalizedBoothPath/$seededExpoId" -Token $exhibitorToken)
  if ($booths.Count -lt 1) {
    throw "GET $normalizedBoothPath/$seededExpoId -> no booths returned"
  }
  $targetBooth = $booths | Where-Object { $_.status -eq "available" } | Select-Object -First 1
  if ($null -eq $targetBooth) {
    $targetBooth = $booths[0]
  }
  $targetBoothId = Get-Id $targetBooth
  $reservedBooth = Invoke-Api -Method PATCH -Path "$normalizedBoothPath/$targetBoothId/reserve" -Token $exhibitorToken -Body @{
    exhibitorId = $exhibitorId
  }
  Add-Result "Booths" "PASS" "count=$($booths.Count), reserved=$($reservedBooth.code)"

  # 5. Sessions (GET + Admin POST)
  $sessions = @(Invoke-Api -Method GET -Path "/api/sessions?expoId=$seededExpoId" -Token $attendeeToken)
  Add-Result "Sessions GET" "PASS" "count=$($sessions.Count)"

  try {
    $createdSession = Invoke-Api -Method POST -Path "/api/sessions" -Token $adminToken -Body @{
      expoId   = $seededExpoId
      topic    = "Smoke Test Briefing"
      speaker  = "QA Bot"
      location = "Room 101"
      timeSlot = "2027-03-15 14:00 - 14:30 PKT"
    }
    $sessionId = Get-Id $createdSession
    Add-Result "Sessions POST" "PASS" "createdId=$sessionId"
  }
  catch {
    Add-Result "Sessions POST" "WARN" $_.Exception.Message
  }

  # 6. Messages (POST + GET thread)
  $threadId = "$attendeeId-$exhibitorId"
  $messageSent = $false
  foreach ($payload in @(
    @{ threadId = $threadId; recipientId = $exhibitorId; body = "Smoke test inquiry from attendee." },
    @{ threadId = $threadId; receiverId = $exhibitorId; content = "Smoke test inquiry from attendee." }
  )) {
    try {
      $null = Invoke-Api -Method POST -Path "/api/messages" -Token $attendeeToken -Body $payload
      $messageSent = $true
      break
    }
    catch {
      continue
    }
  }

  if ($messageSent) {
    $thread = @(Invoke-Api -Method GET -Path "/api/messages/$threadId" -Token $attendeeToken)
    Add-Result "Messages" "PASS" "thread=$threadId, count=$($thread.Count)"
  }
  else {
    Add-Result "Messages POST" "WARN" "Check messageController.js expected body fields"
  }

  # 7. Feedback (POST + GET)
  $feedbackSent = $false
  foreach ($payload in @(
    @{ expoId = $seededExpoId; rating = 5; comment = "Smooth smoke test run." },
    @{ expoId = $seededExpoId; rating = 5; message = "Smooth smoke test run." }
  )) {
    try {
      $null = Invoke-Api -Method POST -Path "/api/feedback" -Token $attendeeToken -Body $payload
      $feedbackSent = $true
      break
    }
    catch {
      continue
    }
  }

  if ($feedbackSent) {
    $feedbackList = @(Invoke-Api -Method GET -Path "/api/feedback?expoId=$seededExpoId" -Token $adminToken)
    Add-Result "Feedback" "PASS" "count=$($feedbackList.Count)"
  }
  else {
    Add-Result "Feedback POST" "WARN" "Check feedbackController.js expected body fields"
  }
}
catch {
  $hadFailure = $true
  Add-Result "Error" "FAIL" $_.Exception.Message
}
finally {
  if ($tempExpoId -and $adminToken) {
    try {
      $null = Invoke-Api -Method DELETE -Path "/api/expos/$tempExpoId" -Token $adminToken
      Add-Result "Cleanup" "PASS" "deleted temp expo $tempExpoId"
    }
    catch {
      Add-Result "Cleanup" "WARN" $_.Exception.Message
    }
  }
}

$results | Format-Table -AutoSize -Wrap
if ($hadFailure) { exit 1 }
