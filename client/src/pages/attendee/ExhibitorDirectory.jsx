import { useMemo, useState } from "react";
import { Search, MapPin, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const exhibitors = [
  {
    id: 1,
    company: "Nova Robotics",
    category: "Automation",
    booth: "A-102",
    products: "Autonomous pickers, Vision QC",
    email: "ops@novarobotics.example",
    description: "Industrial robotics systems for high-throughput logistics hubs.",
  },
  {
    id: 2,
    company: "Helios Solar",
    category: "Clean Energy",
    booth: "A-101",
    products: "Commercial inverters, Microgrids",
    email: "events@heliossolar.example",
    description: "Modular solar and battery storage for enterprise campuses.",
  },
  {
    id: 3,
    company: "Pulse Diagnostics",
    category: "MedTech",
    booth: "B-201",
    products: "Point-of-care analyzers, Lab API",
    email: "team@pulsedx.example",
    description: "Rapid diagnostic hardware and cloud reporting workflows.",
  },
];

export default function ExhibitorDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [inquiryTarget, setInquiryTarget] = useState(null);
  const [inquiryText, setInquiryText] = useState("");
  const [inquirySent, setInquirySent] = useState(false);

  const categories = useMemo(
    () => ["all", ...new Set(exhibitors.map((item) => item.category))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exhibitors.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery =
        !q ||
        item.company.toLowerCase().includes(q) ||
        item.products.toLowerCase().includes(q) ||
        item.booth.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const openInquiry = (exhibitor) => {
    setInquiryTarget(exhibitor);
    setInquiryText("");
    setInquirySent(false);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    // Replace with POST /api/inquiries or Socket.io chat event
    setInquirySent(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Exhibitor Directory</h2>
        <p className="text-sm text-slate-600">
          Search exhibitors by name, product, or booth code and request appointments.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            className="pl-9"
            placeholder="Search company, product, or booth (e.g., A-102)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat} className="capitalize">
                {cat === "all" ? "All Categories" : cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Card key={item.id} className="flex flex-col justify-between">
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary">{item.category}</Badge>
                <span className="text-xs font-medium flex items-center gap-1 text-slate-600">
                  <MapPin className="h-3.5 w-3.5" /> Booth {item.booth}
                </span>
              </div>
              <CardTitle className="text-lg">{item.company}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-slate-600">
              <span className="font-medium text-slate-800">Showcased:</span> {item.products}
            </CardContent>
            <CardFooter className="border-t pt-4">
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2"
                onClick={() => openInquiry(item)}
              >
                <Mail className="h-4 w-4" /> Contact / Request Demo
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={Boolean(inquiryTarget)} onOpenChange={(open) => !open && setInquiryTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Message {inquiryTarget?.company}</DialogTitle>
            <DialogDescription>
              Booth {inquiryTarget?.booth} · {inquiryTarget?.email}
            </DialogDescription>
          </DialogHeader>

          {inquirySent ? (
            <div className="py-3 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md px-4">
              Inquiry sent to {inquiryTarget?.company}.
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="inquiry-msg">Message or Preferred Time Slot</Label>
                <Textarea
                  id="inquiry-msg"
                  rows={4}
                  placeholder="Hi, could we schedule a 15-minute walkthrough on Day 1?"
                  value={inquiryText}
                  onChange={(e) => setInquiryText(e.target.value)}
                  required
                />
              </div>
              <DialogFooter>
                <Button type="submit">Send Inquiry</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
