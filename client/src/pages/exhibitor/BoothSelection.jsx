import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const initialBooths = [
  { code: "A-101", zone: "Hall A", size: "3x3m", status: "reserved", owner: "Helios Solar" },
  { code: "A-102", zone: "Hall A", size: "6x3m", status: "mine", owner: "Your Company" },
  { code: "A-103", zone: "Hall A", size: "3x3m", status: "available", owner: null },
  { code: "A-104", zone: "Hall A", size: "3x3m", status: "available", owner: null },
  { code: "B-201", zone: "Hall B", size: "3x3m", status: "reserved", owner: "Pulse Diagnostics" },
  { code: "B-202", zone: "Hall B", size: "6x6m", status: "available", owner: null },
  { code: "B-203", zone: "Hall B", size: "3x3m", status: "available", owner: null },
  { code: "B-204", zone: "Hall B", size: "3x3m", status: "reserved", owner: "GridCore" },
];

export default function BoothSelection() {
  const [booths, setBooths] = useState(initialBooths);
  const [selectedCode, setSelectedCode] = useState("A-102");

  const selectedBooth = booths.find((b) => b.code === selectedCode);

  const handleReserve = () => {
    if (!selectedBooth || selectedBooth.status !== "available") return;
    setBooths((prev) =>
      prev.map((booth) => {
        if (booth.status === "mine") {
          return { ...booth, status: "available", owner: null };
        }
        if (booth.code === selectedCode) {
          return { ...booth, status: "mine", owner: "Your Company" };
        }
        return booth;
      })
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Booth Selection</h2>
        <p className="text-sm text-slate-600">
          Inspect live floor plan availability and reserve your preferred booth space.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Floor Plan Grid</CardTitle>
            <CardDescription className="flex flex-wrap gap-3 pt-1">
              <Badge variant="outline">Available</Badge>
              <Badge>Your Booth</Badge>
              <Badge variant="secondary">Reserved</Badge>
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {booths.map((booth) => {
              const isSelected = booth.code === selectedCode;
              const styleClass =
                booth.status === "mine"
                  ? "bg-slate-900 text-white border-slate-900"
                  : booth.status === "reserved"
                  ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                  : "bg-white text-slate-900 border-slate-300 hover:border-slate-900";

              return (
                <button
                  key={booth.code}
                  type="button"
                  disabled={booth.status === "reserved"}
                  onClick={() => setSelectedCode(booth.code)}
                  className={`p-4 rounded-lg border text-left transition ${styleClass} ${
                    isSelected ? "ring-2 ring-slate-900 ring-offset-2" : ""
                  }`}
                >
                  <div className="font-bold text-sm">{booth.code}</div>
                  <div className="text-xs opacity-80">{booth.zone} · {booth.size}</div>
                  <div className="text-[11px] mt-2 capitalize">
                    {booth.status === "mine" ? "Reserved by you" : booth.status}
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Booth Details</CardTitle>
            <CardDescription>Select an open booth to request reservation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedBooth ? (
              <>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="text-slate-500">Code:</span>{" "}
                    <span className="font-medium">{selectedBooth.code}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Zone:</span> {selectedBooth.zone}
                  </div>
                  <div>
                    <span className="text-slate-500">Dimensions:</span> {selectedBooth.size}
                  </div>
                  <div>
                    <span className="text-slate-500">Status:</span>{" "}
                    <span className="capitalize font-medium">{selectedBooth.status}</span>
                  </div>
                </div>
                <Button
                  className="w-full"
                  disabled={selectedBooth.status !== "available"}
                  onClick={handleReserve}
                >
                  {selectedBooth.status === "mine"
                    ? "Currently Your Booth"
                    : selectedBooth.status === "available"
                    ? "Reserve Booth"
                    : "Unavailable"}
                </Button>
              </>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
