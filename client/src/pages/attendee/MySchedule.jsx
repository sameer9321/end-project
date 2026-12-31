import { useState } from "react";
import { Bookmark, Bell, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const initialSessions = [
  {
    id: 1,
    topic: "Opening Keynote: Future of Trade Shows",
    speaker: "Dr. Maya Chen",
    location: "Main Stage",
    timeSlot: "09:30 - 10:30",
    bookmarked: true,
    reminder: true,
  },
  {
    id: 2,
    topic: "Autonomous Warehousing Panel",
    speaker: "Devon Brooks",
    location: "Hall A - Theater",
    timeSlot: "11:00 - 12:00",
    bookmarked: true,
    reminder: false,
  },
  {
    id: 3,
    topic: "Edge AI Workshop",
    speaker: "Samira Patel",
    location: "Room 102",
    timeSlot: "14:00 - 15:00",
    bookmarked: false,
    reminder: false,
  },
];

export default function MySchedule() {
  const [sessions, setSessions] = useState(initialSessions);
  const [filterSavedOnly, setFilterSavedOnly] = useState(false);

  const toggleBookmark = (id) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, bookmarked: !s.bookmarked } : s))
    );
  };

  const toggleReminder = (id) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, reminder: !s.reminder } : s))
    );
  };

  const visibleSessions = filterSavedOnly
    ? sessions.filter((s) => s.bookmarked)
    : sessions;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">My Schedule</h2>
          <p className="text-sm text-slate-600">
            Browse sessions, bookmark talks, and toggle reminders.
          </p>
        </div>
        <Button
          variant={filterSavedOnly ? "default" : "outline"}
          size="sm"
          onClick={() => setFilterSavedOnly((prev) => !prev)}
        >
          {filterSavedOnly ? "Showing Bookmarked" : "Show Bookmarked Only"}
        </Button>
      </div>

      <div className="space-y-4">
        {visibleSessions.map((session) => (
          <Card key={session.id}>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <CardTitle className="text-lg">{session.topic}</CardTitle>
                  {session.bookmarked && <Badge>Bookmarked</Badge>}
                </div>
                <CardDescription>Speaker: {session.speaker}</CardDescription>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant={session.reminder ? "secondary" : "outline"}
                  className="gap-1.5"
                  onClick={() => toggleReminder(session.id)}
                >
                  <Bell className="h-4 w-4" />
                  {session.reminder ? "Reminder On" : "Remind Me"}
                </Button>
                <Button
                  size="sm"
                  variant={session.bookmarked ? "default" : "outline"}
                  className="gap-1.5"
                  onClick={() => toggleBookmark(session.id)}
                >
                  <Bookmark className="h-4 w-4" />
                  {session.bookmarked ? "Saved" : "Bookmark"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-6 text-xs text-slate-600 pt-0">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> {session.timeSlot}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {session.location}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
