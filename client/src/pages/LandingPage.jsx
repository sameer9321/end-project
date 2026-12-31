import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Store, Users, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const featuredExpos = [
  {
    id: "expo-1",
    title: "Global Tech & AI Trade Expo",
    theme: "Enterprise AI & Robotics",
    date: "Feb 18–20, 2027",
    location: "Expo Center, Hall A",
    boothsAvailable: 14,
    sessionsCount: 28,
  },
  {
    id: "expo-2",
    title: "Clean Energy & Grid Summit",
    theme: "Solar, Storage & EV Infrastructure",
    date: "Mar 10–12, 2027",
    location: "Convention Arena, West Wing",
    boothsAvailable: 9,
    sessionsCount: 19,
  },
  {
    id: "expo-3",
    title: "MedTech & Diagnostics Showcase",
    theme: "Connected Care & Lab Systems",
    date: "Apr 4–6, 2027",
    location: "Civic Exhibition Pavilion",
    boothsAvailable: 21,
    sessionsCount: 22,
  },
];

const roleCards = [
  {
    role: "Attendees",
    icon: Users,
    description: "Browse expos, filter exhibitors, reserve workshop seats, and bookmark sessions.",
    cta: "Join as Attendee",
    to: "/register",
  },
  {
    role: "Exhibitors",
    icon: Store,
    description: "Submit company profiles, inspect floor plans, reserve booths, and message leads.",
    cta: "Register as a Company",
    to: "/register/company",
  },
  {
    role: "Organizers",
    icon: Calendar,
    description: "Manage expo details, approve exhibitors, allocate booths, and track live analytics.",
    cta: "Organizer Login",
    to: "/login",
  },
];

export default function LandingPage() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedback, setFeedback] = useState({ name: "", email: "", message: "" });

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setFeedbackSent(true);
  };

  const resetFeedbackModal = (open) => {
    setFeedbackOpen(open);
    if (!open) {
      setFeedbackSent(false);
      setFeedback({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
            EventSphere
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#expos" className="hover:text-slate-900">
              Expos
            </a>
            <a href="#portals" className="hover:text-slate-900">
              Portals
            </a>
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className="hover:text-slate-900"
            >
              Support
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link to="/register">Create Account</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <Badge variant="secondary" className="px-3 py-1 text-xs">
              Expo &amp; Trade Show Platform
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Run large-scale expos with live floor plans and real-time schedules.
            </h1>
            <p className="text-base md:text-lg text-slate-600">
              EventSphere brings organizers, exhibitors, and attendees into one workspace for booth
              allocations, exhibitor approvals, session bookmarks, and engagement analytics.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/register">
                  Create Account <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#expos">Explore Expos</a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/register/company">Register as a Company</Link>
              </Button>
            </div>
          </div>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Live Expo Snapshot</CardTitle>
              <CardDescription>Sample overview for organizers &amp; visitors</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-slate-50 p-3 border">
                  <div className="text-2xl font-bold">3</div>
                  <div className="text-xs text-slate-500">Active Expos</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 border">
                  <div className="text-2xl font-bold">44</div>
                  <div className="text-xs text-slate-500">Open Booths</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 border">
                  <div className="text-2xl font-bold">69</div>
                  <div className="text-xs text-slate-500">Sessions</div>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Role-based access for admins, exhibitors, and attendees
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Interactive booth selection and schedule reminders
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Ready for Socket.io real-time updates
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Expos */}
      <section id="expos" className="max-w-6xl w-full mx-auto px-4 py-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Upcoming Expos</h2>
            <p className="text-sm text-slate-600">
              Preview trade shows, themes, and booth availability before signing in.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredExpos.map((expo) => (
            <Card key={expo.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline">{expo.theme}</Badge>
                  <span className="text-xs font-medium text-emerald-700">
                    {expo.boothsAvailable} booths open
                  </span>
                </div>
                <CardTitle className="text-xl">{expo.title}</CardTitle>
                <CardDescription className="space-y-1 pt-1">
                  <div className="flex items-center gap-2 text-xs">
                    <Calendar className="h-3.5 w-3.5" /> {expo.date}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <MapPin className="h-3.5 w-3.5" /> {expo.location}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex items-center justify-between border-t pt-4">
                <span className="text-xs text-slate-500">{expo.sessionsCount} sessions</span>
                <Button size="sm" asChild>
                  <Link to="/register">Register</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Role Portals */}
      <section id="portals" className="max-w-6xl w-full mx-auto px-4 pb-16 space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Built for Every Role</h2>
          <p className="text-sm text-slate-600">
            Dedicated workflows tailored to each stakeholder in the expo lifecycle.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roleCards.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.role}>
                <CardHeader>
                  <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center mb-2">
                    <Icon className="h-5 w-5 text-slate-800" />
                  </div>
                  <CardTitle>{item.role}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to={item.to}>{item.cta}</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Footer + Feedback Modal */}
      <footer className="mt-auto bg-white border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <span>EventSphere Management Platform</span>
          <Dialog open={feedbackOpen} onOpenChange={resetFeedbackModal}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <MessageSquare className="h-4 w-4" /> Send Feedback or Support
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Feedback &amp; Support</DialogTitle>
                <DialogDescription>
                  Report an issue or suggest an improvement for upcoming expos.
                </DialogDescription>
              </DialogHeader>

              {feedbackSent ? (
                <div className="py-4 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md px-4">
                  Thanks — your message has been recorded for the EventSphere team.
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fb-name">Name</Label>
                    <Input
                      id="fb-name"
                      value={feedback.name}
                      onChange={(e) => setFeedback((p) => ({ ...p, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fb-email">Email</Label>
                    <Input
                      id="fb-email"
                      type="email"
                      value={feedback.email}
                      onChange={(e) => setFeedback((p) => ({ ...p, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fb-message">Message</Label>
                    <Textarea
                      id="fb-message"
                      rows={4}
                      value={feedback.message}
                      onChange={(e) => setFeedback((p) => ({ ...p, message: e.target.value }))}
                      required
                    />
                  </div>
                  <DialogFooter>
                    <Button type="submit">Submit Feedback</Button>
                  </DialogFooter>
                </form>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </footer>
    </div>
  );
}
