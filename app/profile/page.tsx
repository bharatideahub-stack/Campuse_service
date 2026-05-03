"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Star, Edit2, LogOut, ChevronRight,
  Moon, Sun, Bell, Shield, HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { PageShell } from "@/components/layout/page-shell";
import { TopBar } from "@/components/layout/top-bar";
import { mockUser, mockStats } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const settingsGroups = [
  {
    title: "Account",
    items: [
      { icon: Edit2, label: "Edit Profile", href: "/profile/edit" },
      { icon: Bell, label: "Notifications", href: "/profile/notifications" },
      { icon: Shield, label: "Privacy & Security", href: "/profile/security" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help & FAQ", href: "/profile/help" },
      { icon: Star, label: "Rate the App", href: "#" },
    ],
  },
];

export default function ProfilePage() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    router.push("/auth/login");
  };

  return (
    <PageShell>
      <TopBar title="Profile" showNotif={false} />

      {/* Profile Hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 rounded-3xl border border-border bg-card p-5"
      >
        <div className="flex items-start gap-4">
          <div className="relative">
            <Avatar name={mockUser.name} size="xl" />
            <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary border-2 border-background">
              <Edit2 className="h-3 w-3 text-white" />
            </button>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold">{mockUser.name}</h2>
            <p className="text-xs text-muted-foreground">{mockUser.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="default">
                <Star className="h-2.5 w-2.5 mr-1 fill-current" />
                {mockUser.rating} Rating
              </Badge>
              <Badge variant="info">
                Student
              </Badge>
            </div>
            {mockUser.bio && (
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{mockUser.bio}</p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { label: "Earned", value: formatCurrency(mockStats.totalEarnings), color: "text-green-400" },
          { label: "Completed", value: String(mockStats.completedOrders), color: "text-blue-400" },
          { label: "Reviews", value: String(mockUser.totalRatings), color: "text-yellow-400" },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-3 text-center">
            <p className={`font-bold text-base ${color}`}>{value}</p>
            <p className="text-[10px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* Role Toggle */}
      <div className="mt-4 rounded-2xl border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground mb-3">Current Role</p>
        <div className="flex rounded-xl border border-border p-1 gap-1">
          {["Customer", "Provider"].map((role) => (
            <button
              key={role}
              className={cn(
                "flex-1 py-2 rounded-lg text-sm font-medium transition-all",
                role === "Customer"
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="mt-4 space-y-4">
        {settingsGroups.map(({ title, items }) => (
          <div key={title}>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">{title}</p>
            <div className="rounded-2xl border border-border bg-card overflow-hidden divide-y divide-border">
              {items.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className="flex w-full items-center gap-3 px-4 py-3.5 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <span className="text-sm flex-1 text-left">{label}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Theme Toggle */}
      <div className="mt-4 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary">
              {darkMode ? <Moon className="h-4 w-4 text-blue-400" /> : <Sun className="h-4 w-4 text-yellow-400" />}
            </div>
            <span className="text-sm">{darkMode ? "Dark Mode" : "Light Mode"}</span>
          </div>
          <button
            onClick={() => setDarkMode((v) => !v)}
            className={cn(
              "relative h-6 w-11 rounded-full transition-colors duration-200",
              darkMode ? "bg-primary" : "bg-secondary border border-border"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200",
                darkMode ? "translate-x-5" : "translate-x-0.5"
              )}
            />
          </button>
        </div>
      </div>

      {/* Logout */}
      <div className="mt-4 mb-2">
        <Button
          variant="outline"
          size="lg"
          className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </PageShell>
  );
}
