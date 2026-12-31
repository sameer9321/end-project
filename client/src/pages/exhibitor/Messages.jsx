import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const threads = [
  { id: "admin", label: "Organizer Support", subtitle: "Floor setup & power requests" },
  { id: "helios", label: "Helios Solar (A-101)", subtitle: "Neighboring exhibitor" },
];

const initialMessages = {
  admin: [
    { id: 1, sender: "them", text: "Booth A-102 power drop is scheduled for 07:00." },
    { id: 2, sender: "me", text: "Thanks — our team will be on site by 06:45." },
  ],
  helios: [
    { id: 1, sender: "them", text: "Hi! Interested in co-hosting a quick demo on Day 2." },
  ],
};

export default function Messages() {
  const [activeThread, setActiveThread] = useState("admin");
  const [messagesByThread, setMessagesByThread] = useState(initialMessages);
  const [draft, setDraft] = useState("");

  const currentMessages = messagesByThread[activeThread] || [];

  const handleSend = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setMessagesByThread((prev) => ({
      ...prev,
      [activeThread]: [
        ...(prev[activeThread] || []),
        { id: Date.now(), sender: "me", text },
      ],
    }));
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Messages</h2>
        <p className="text-sm text-slate-600">
          Coordinate with organizers and neighboring exhibitors.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Conversations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {threads.map((thread) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => setActiveThread(thread.id)}
                className={`w-full text-left p-3 rounded-lg border transition ${
                  activeThread === thread.id
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white hover:bg-slate-50"
                }`}
              >
                <div className="text-sm font-medium">{thread.label}</div>
                <div
                  className={`text-xs ${
                    activeThread === thread.id ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {thread.subtitle}
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="md:col-span-2 flex flex-col">
          <CardHeader className="border-b">
            <CardTitle className="text-base">
              {threads.find((t) => t.id === activeThread)?.label}
            </CardTitle>
            <CardDescription>Hook this thread to Socket.io rooms when ready.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between pt-4 space-y-4">
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {currentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                    msg.sender === "me"
                      ? "ml-auto bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex gap-2 pt-2 border-t">
              <Input
                placeholder="Write a message..."
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <Button type="submit" size="icon" aria-label="Send message">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
