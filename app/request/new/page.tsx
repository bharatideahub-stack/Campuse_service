"use client";

import { useState, Suspense } from "react";
import {
  FileText, Upload, MapPin, DollarSign, Gavel, Send
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/components/layout/page-shell";
import { TopBar } from "@/components/layout/top-bar";
import { categories } from "@/lib/mock-data";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function NewRequestPage() {
  return (
    <Suspense fallback={null}>
      <NewRequestForm />
    </Suspense>
  );
}

function NewRequestForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultCat = searchParams?.get("category") ?? "NOTES";

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: defaultCat,
    budget: "",
    location: "",
    isBidding: true,
  });
  const [loading, setLoading] = useState(false);

  const selectedCat = categories.find((c) => c.id === form.category);

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.description.trim() || !form.budget) {
      toast.error("Please fill all required fields");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success("Request posted! Bids incoming... 🚀");
    router.push("/home");
  };

  return (
    <PageShell noPadding>
      <TopBar title="New Request" showBack showNotif={false} />
      <div className="px-4 pb-6 space-y-5 mt-4">
        {/* Category Selector */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Category</label>
          <div className="grid grid-cols-4 gap-2">
            {categories.map(({ id, label, emoji, color }) => (
              <button
                key={id}
                onClick={() => setForm((f) => ({ ...f, category: id }))}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl border p-2.5 transition-all duration-200",
                  form.category === id
                    ? "border-primary bg-primary/10 shadow-glow"
                    : "border-border bg-card hover:border-primary/40"
                )}
              >
                <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-lg`}>
                  {emoji}
                </div>
                <span className="text-[10px] font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Title *</label>
          <Input
            placeholder={`What do you need? e.g. ${selectedCat?.description}`}
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            icon={<FileText className="h-4 w-4" />}
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Description *</label>
          <textarea
            rows={3}
            placeholder="Add more details about what you need..."
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="w-full rounded-2xl border border-border bg-secondary px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
          />
        </div>

        {/* Location */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Delivery Location</label>
          <Input
            placeholder="e.g. Boys Hostel Block A, Room 204"
            value={form.location}
            onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
            icon={<MapPin className="h-4 w-4" />}
          />
        </div>

        {/* Budget */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Budget (₹) *</label>
          <Input
            type="number"
            placeholder="Enter your budget"
            value={form.budget}
            onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
            icon={<DollarSign className="h-4 w-4" />}
          />
        </div>

        {/* Bidding Toggle */}
        <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20">
              <Gavel className="h-4 w-4 text-violet-400" />
            </div>
            <div>
              <p className="text-sm font-medium">Enable Bidding</p>
              <p className="text-xs text-muted-foreground">Let providers bid on your request</p>
            </div>
          </div>
          <button
            onClick={() => setForm((f) => ({ ...f, isBidding: !f.isBidding }))}
            className={cn(
              "relative h-6 w-11 rounded-full transition-colors duration-200",
              form.isBidding ? "bg-primary" : "bg-secondary border border-border"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200",
                form.isBidding ? "translate-x-5" : "translate-x-0.5"
              )}
            />
          </button>
        </div>

        {/* Upload */}
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-border p-5 hover:border-primary/50 transition-colors cursor-pointer">
          <Upload className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Attach photo or file (optional)</span>
        </div>

        {/* Submit */}
        <Button
          variant="gradient"
          size="lg"
          className="w-full"
          loading={loading}
          onClick={handleSubmit}
        >
          <Send className="h-4 w-4" />
          Post Request
        </Button>
      </div>
    </PageShell>
  );
}
