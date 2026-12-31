import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Calendar, Store, Users, MapPin } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const kpis = [
  { label: "Active Expos", value: "3", delta: "+1 this quarter", icon: Calendar },
  { label: "Registered Attendees", value: "1,420", delta: "78% check-in rate", icon: Users },
  { label: "Approved Exhibitors", value: "64", delta: "11 pending review", icon: Store },
  { label: "Booth Occupancy", value: "82%", delta: "98 / 120 allocated", icon: MapPin },
];

const boothTrafficData = [
  { zone: "Hall A - AI", visits: 410 },
  { zone: "Hall B - Energy", visits: 325 },
  { zone: "Hall C - MedTech", visits: 290 },
  { zone: "Pavilion D", visits: 185 },
];

const popularSessions = [
  { title: "Scaling Enterprise Agents", room: "Main Stage", attendees: 310, status: "Live" },
  { title: "Grid Storage Economics", room: "Room 204", attendees: 195, status: "Upcoming" },
  { title: "HIPAA-Ready AI Pipelines", room: "Lab B", attendees: 164, status: "Upcoming" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Organizer Dashboard</h2>
        <p className="text-sm text-slate-600">
          Monitor expo performance, booth occupancy, and attendee engagement.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">{item.label}</CardTitle>
                <Icon className="h-4 w-4 text-slate-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{item.value}</div>
                <p className="text-xs text-slate-500 mt-1">{item.delta}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts & Session Popularity */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Booth Traffic by Zone</CardTitle>
            <CardDescription>Replace with live metrics from GET /api/admin/analytics</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={boothTrafficData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="zone" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="visits" fill="#0f172a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Sessions</CardTitle>
            <CardDescription>Highest registration counts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {popularSessions.map((session) => (
              <div
                key={session.title}
                className="flex items-start justify-between gap-3 border-b pb-3 last:border-b-0 last:pb-0"
              >
                <div>
                  <div className="text-sm font-medium">{session.title}</div>
                  <div className="text-xs text-slate-500">
                    {session.room} · {session.attendees} registered
                  </div>
                </div>
                <Badge variant={session.status === "Live" ? "default" : "secondary"}>
                  {session.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
