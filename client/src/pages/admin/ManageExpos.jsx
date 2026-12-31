import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const initialExpos = [
  {
    id: 1,
    title: "Global Tech & AI Trade Expo",
    theme: "Enterprise AI",
    date: "2027-02-18",
    location: "Expo Center, Hall A",
    totalBooths: 60,
    description: "Flagship trade show for AI infrastructure and robotics.",
  },
  {
    id: 2,
    title: "Clean Energy & Grid Summit",
    theme: "Renewables",
    date: "2027-03-10",
    location: "Convention Arena",
    totalBooths: 40,
    description: "Battery storage, solar inverters, and utility partners.",
  },
];

const emptyExpo = {
  title: "",
  theme: "",
  date: "",
  location: "",
  totalBooths: 30,
  description: "",
};

export default function ManageExpos() {
  const [expos, setExpos] = useState(initialExpos);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyExpo);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyExpo);
    setOpen(true);
  };

  const openEdit = (expo) => {
    setEditingId(expo.id);
    setForm({
      title: expo.title,
      theme: expo.theme,
      date: expo.date,
      location: expo.location,
      totalBooths: expo.totalBooths,
      description: expo.description,
    });
    setOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = { ...form, totalBooths: Number(form.totalBooths) || 0 };

    if (editingId) {
      setExpos((prev) => prev.map((item) => (item.id === editingId ? { ...item, ...payload } : item)));
    } else {
      setExpos((prev) => [...prev, { id: Date.now(), ...payload }]);
    }
    setOpen(false);
  };

  const handleDelete = (id) => {
    setExpos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Manage Expos</h2>
          <p className="text-sm text-slate-600">
            Create, edit, or remove expo events and configure total booth capacity.
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate} className="gap-2">
              <Plus className="h-4 w-4" /> Create Expo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Expo" : "Create Expo"}</DialogTitle>
              <DialogDescription>
                Set event title, theme, date, venue, and booth allocation count.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="expo-title">Title</Label>
                <Input
                  id="expo-title"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  required
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expo-theme">Theme</Label>
                  <Input
                    id="expo-theme"
                    value={form.theme}
                    onChange={(e) => setForm((p) => ({ ...p, theme: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expo-date">Start Date</Label>
                  <Input
                    id="expo-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expo-location">Location</Label>
                  <Input
                    id="expo-location"
                    value={form.location}
                    onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expo-booths">Total Booths</Label>
                  <Input
                    id="expo-booths"
                    type="number"
                    min="1"
                    value={form.totalBooths}
                    onChange={(e) => setForm((p) => ({ ...p, totalBooths: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="expo-desc">Description</Label>
                <Textarea
                  id="expo-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                />
              </div>
              <DialogFooter>
                <Button type="submit">{editingId ? "Save Changes" : "Create Expo"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Scheduled Expos</CardTitle>
          <CardDescription>Wire actions to /api/expos CRUD endpoints.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Expo</TableHead>
                <TableHead>Theme</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Booths</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expos.map((expo) => (
                <TableRow key={expo.id}>
                  <TableCell className="font-medium">{expo.title}</TableCell>
                  <TableCell>{expo.theme}</TableCell>
                  <TableCell>{expo.date}</TableCell>
                  <TableCell>{expo.location}</TableCell>
                  <TableCell>{expo.totalBooths}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button size="sm" variant="outline" onClick={() => openEdit(expo)}>
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => handleDelete(expo.id)}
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
