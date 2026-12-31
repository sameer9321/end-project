import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const initialSessions = [
  {
    id: 1,
    topic: "Opening Keynote: Future of Trade Shows",
    speaker: "Dr. Maya Chen",
    location: "Main Stage",
    timeSlot: "09:30 - 10:30",
  },
  {
    id: 2,
    topic: "Autonomous Warehousing Panel",
    speaker: "Devon Brooks",
    location: "Hall A - Theater",
    timeSlot: "11:00 - 12:00",
  },
];

export default function ManageSchedule() {
  const [sessions, setSessions] = useState(initialSessions);
  const [form, setForm] = useState({
    topic: "",
    speaker: "",
    location: "",
    timeSlot: "",
  });

  const handleAddSession = (e) => {
    e.preventDefault();
    setSessions((prev) => [...prev, { id: Date.now(), ...form }]);
    setForm({ topic: "", speaker: "", location: "", timeSlot: "" });
  };

  const handleDelete = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Manage Schedule</h2>
        <p className="text-sm text-slate-600">
          Assign speakers, rooms, and time slots for workshops and keynotes.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Session</CardTitle>
          <CardDescription>Changes can trigger real-time Socket.io schedule updates.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddSession} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="space-y-2 lg:col-span-2">
              <Label htmlFor="topic">Session Topic</Label>
              <Input
                id="topic"
                placeholder="Edge AI Workshop"
                value={form.topic}
                onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="speaker">Speaker</Label>
              <Input
                id="speaker"
                placeholder="Samira Patel"
                value={form.speaker}
                onChange={(e) => setForm((p) => ({ ...p, speaker: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="Room 102"
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timeSlot">Time Slot</Label>
              <Input
                id="timeSlot"
                placeholder="14:00 - 15:00"
                value={form.timeSlot}
                onChange={(e) => setForm((p) => ({ ...p, timeSlot: e.target.value }))}
                required
              />
            </div>
            <Button type="submit" className="lg:col-span-5 w-full sm:w-auto justify-self-start">
              Add Session
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Event Timetable</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Topic</TableHead>
                <TableHead>Speaker</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Time Slot</TableHead>
                <TableHead className="text-right">Remove</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell className="font-medium">{session.topic}</TableCell>
                  <TableCell>{session.speaker}</TableCell>
                  <TableCell>{session.location}</TableCell>
                  <TableCell>{session.timeSlot}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => handleDelete(session.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
