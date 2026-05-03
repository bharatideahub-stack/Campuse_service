"use client";

import { useState } from "react";
import { User, Mail, Phone, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/components/layout/page-shell";
import { TopBar } from "@/components/layout/top-bar";
import { Avatar } from "@/components/ui/avatar";
import { mockUser } from "@/lib/mock-data";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function EditProfilePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: mockUser.name,
    phone: mockUser.phone ?? "",
    bio: mockUser.bio ?? "",
  });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast.success("Profile updated!");
    router.push("/profile");
  };

  return (
    <PageShell noPadding>
      <TopBar title="Edit Profile" showBack showNotif={false} />
      <div className="px-4 pb-6 space-y-5 mt-6">
        {/* Avatar */}
        <div className="flex flex-col items-center gap-3">
          <Avatar name={form.name || "User"} size="xl" />
          <button className="text-sm text-primary font-medium">Change Photo</button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">Full Name *</label>
            <Input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
              icon={<User className="h-4 w-4" />}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">Email</label>
            <Input
              value={mockUser.email}
              disabled
              icon={<Mail className="h-4 w-4" />}
              className="opacity-60 cursor-not-allowed"
            />
            <p className="text-[10px] text-muted-foreground mt-1 px-1">Email cannot be changed</p>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">Phone</label>
            <Input
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="+91 9876543210"
              icon={<Phone className="h-4 w-4" />}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 block">Bio</label>
            <textarea
              rows={3}
              placeholder="Tell others about yourself..."
              value={form.bio}
              onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
              className="w-full rounded-2xl border border-border bg-secondary px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
            />
            <p className="text-[10px] text-muted-foreground mt-1 px-1">{form.bio.length}/150 characters</p>
          </div>
        </div>

        <Button
          variant="gradient"
          size="lg"
          className="w-full"
          loading={loading}
          onClick={handleSave}
        >
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </PageShell>
  );
}
