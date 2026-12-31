import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const boothOptions = ["Unassigned", "A-101", "A-102", "B-204", "C-301"];

const initialApplications = [
  {
    id: 1,
    company: "Nova Robotics",
    category: "Automation",
    contact: "ops@novarobotics.io",
    status: "pending",
    booth: "Unassigned",
  },
  {
    id: 2,
    company: "Helios Solar",
    category: "Clean Energy",
    contact: "events@heliossolar.com",
    status: "approved",
    booth: "B-204",
  },
  {
    id: 3,
    company: "Pulse Diagnostics",
    category: "MedTech",
    contact: "team@pulsedx.com",
    status: "rejected",
    booth: "Unassigned",
  },
];

export default function ManageExhibitors() {
  const [applications, setApplications] = useState(initialApplications);

  const updateStatus = (id, status) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
  };

  const updateBooth = (id, booth) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, booth } : app))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Manage Exhibitors</h2>
        <p className="text-sm text-slate-600">
          Review registrations, approve or reject applications, and allocate floor booths.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exhibitor Applications</CardTitle>
          <CardDescription>Booth assignments sync with floor plan availability.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Booth</TableHead>
                <TableHead className="text-right">Decision</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell>
                    <div className="font-medium">{app.company}</div>
                    <div className="text-xs text-slate-500">{app.contact}</div>
                  </TableCell>
                  <TableCell>{app.category}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        app.status === "approved"
                          ? "default"
                          : app.status === "rejected"
                          ? "destructive"
                          : "secondary"
                      }
                      className="capitalize"
                    >
                      {app.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="w-40">
                    <Select value={app.booth} onValueChange={(val) => updateBooth(app.id, val)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {boothOptions.map((booth) => (
                          <SelectItem key={booth} value={booth}>
                            {booth}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      size="sm"
                      onClick={() => updateStatus(app.id, "approved")}
                      disabled={app.status === "approved"}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(app.id, "rejected")}
                      disabled={app.status === "rejected"}
                    >
                      Reject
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
