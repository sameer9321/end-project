import { Link } from "react-router-dom";
import { Store, Map, MessageSquare, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExhibitorDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Exhibitor Portal</h2>
          <p className="text-sm text-slate-600">
            Track your application status, reserved booth, and inquiries.
          </p>
        </div>
        <Badge className="w-fit">Application Approved</Badge>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Reserved Booth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">A-102</div>
            <p className="text-xs text-slate-500 mt-1">Hall A · Standard Corner</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Profile Completion</CardTitle>
            <Store className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-slate-500 mt-1">Add staff badge list to finish</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Unread Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-slate-500 mt-1">1 organizer note · 2 attendee leads</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pre-Expo Checklist</CardTitle>
          <CardDescription>Complete these items before floor setup opens.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Company profile &amp; product catalog submitted
            </div>
            <Button size="sm" variant="outline" asChild>
              <Link to="/exhibitor/profile">Edit Profile</Link>
            </Button>
          </div>
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Booth space confirmed on interactive floor plan
            </div>
            <Button size="sm" variant="outline" asChild>
              <Link to="/exhibitor/booths">View Floor Plan</Link>
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              Reply to exhibitor &amp; organizer messages
            </div>
            <Button size="sm" asChild>
              <Link to="/exhibitor/messages">Open Messages</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
