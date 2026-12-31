import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, BookmarkCheck, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const expos = [
  {
    id: "expo-1",
    title: "Global Tech & AI Trade Expo",
    theme: "Enterprise AI & Robotics",
    date: "Feb 18–20, 2027",
    location: "Expo Center, Hall A",
    sessions: 28,
  },
  {
    id: "expo-2",
    title: "Clean Energy & Grid Summit",
    theme: "Renewables & Storage",
    date: "Mar 10–12, 2027",
    location: "Convention Arena, West Wing",
    sessions: 19,
  },
];

export default function AttendeeDashboard() {
  const [registeredIds, setRegisteredIds] = useState(["expo-1"]);

  const toggleRegistration = (id) => {
    setRegisteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Explore Expos</h2>
        <p className="text-sm text-slate-600">
          Register for upcoming trade shows, browse exhibitors, and track bookmarked sessions.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Registered Expos</CardTitle>
            <Calendar className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{registeredIds.length}</div>
            <p className="text-xs text-slate-500 mt-1">Badge QR ready on check-in</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Saved Sessions</CardTitle>
            <BookmarkCheck className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-slate-500 mt-1">
              <Link to="/attendee/schedule" className="underline hover:text-slate-900">
                View schedule
              </Link>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Exhibitors</CardTitle>
            <Users className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">64</div>
            <p className="text-xs text-slate-500 mt-1">
              <Link to="/attendee/exhibitors" className="underline hover:text-slate-900">
                Open directory
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {expos.map((expo) => {
          const isRegistered = registeredIds.includes(expo.id);
          return (
            <Card key={expo.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline">{expo.theme}</Badge>
                  {isRegistered && <Badge>Registered</Badge>}
                </div>
                <CardTitle>{expo.title}</CardTitle>
                <CardDescription className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <Calendar className="h-3.5 w-3.5" /> {expo.date}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <MapPin className="h-3.5 w-3.5" /> {expo.location}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex items-center justify-between border-t pt-4">
                <span className="text-xs text-slate-500">{expo.sessions} sessions</span>
                <Button
                  variant={isRegistered ? "outline" : "default"}
                  size="sm"
                  onClick={() => toggleRegistration(expo.id)}
                >
                  {isRegistered ? "Cancel Registration" : "Register for Expo"}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
