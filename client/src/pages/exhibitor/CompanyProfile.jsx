import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CompanyProfile() {
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    companyName: "Nova Robotics",
    category: "Automation",
    website: "https://novarobotics.example",
    contactEmail: "ops@novarobotics.example",
    products: "Autonomous warehouse pickers, Vision QC kits",
    staffList: "Elena Vance (Booth Lead), Tariq Mahmood (Sales Engineer)",
    description: "Industrial robotics systems built for high-throughput logistics hubs.",
    logoUrl: "",
  });

  const handleChange = (field, value) => {
    setSaved(false);
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with PUT /api/exhibitors/profile (multipart/form-data for logo & docs)
    setSaved(true);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Company Profile</h2>
        <p className="text-sm text-slate-600">
          Manage your public showcase details, products/services, and booth staff.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exhibitor Details</CardTitle>
          <CardDescription>Displayed in the attendee exhibitor directory.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {saved && (
              <div className="rounded-md bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm text-emerald-800">
                Company profile saved locally. Connect to backend API to persist changes.
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input
                  id="company-name"
                  value={profile.companyName}
                  onChange={(e) => handleChange("companyName", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={profile.category}
                  onChange={(e) => handleChange("category", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contact-email">Contact Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  value={profile.contactEmail}
                  onChange={(e) => handleChange("contactEmail", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={profile.website}
                  onChange={(e) => handleChange("website", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="products">Products &amp; Services Showcased</Label>
              <Input
                id="products"
                value={profile.products}
                onChange={(e) => handleChange("products", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="staff">Booth Staff Information</Label>
              <Input
                id="staff"
                value={profile.staffList}
                onChange={(e) => handleChange("staffList", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="logo-upload">Logo / Compliance Document</Label>
              <Input
                id="logo-upload"
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => handleChange("logoUrl", e.target.files?.[0]?.name || "")}
              />
              {profile.logoUrl && (
                <p className="text-xs text-slate-500">Selected file: {profile.logoUrl}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={4}
                value={profile.description}
                onChange={(e) => handleChange("description", e.target.value)}
              />
            </div>

            <Button type="submit">Save Profile</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
