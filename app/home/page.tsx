"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, TrendingUp, Plus, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { PageShell } from "@/components/layout/page-shell";
import { RequestCard } from "@/components/requests/request-card";
import { SkeletonList } from "@/components/ui/skeleton";
import { mockUser, mockRequests, categories } from "@/lib/mock-data";
import Link from "next/link";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const filtered = mockRequests.filter(
    (r) =>
      !search ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageShell>
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl pb-3 pt-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
              <MapPin className="h-3 w-3 text-primary" />
              <span>Campus Main</span>
            </div>
            <h1 className="text-xl font-bold">
              Hey, {mockUser.name.split(" ")[0]} 👋
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/profile">
              <Avatar name={mockUser.name} size="md" />
            </Link>
          </div>
        </div>

        <Input
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={<Search className="h-4 w-4" />}
        />
      </div>

      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-blue-600 p-5 mb-6"
      >
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-2xl rounded-full -mr-8 -mt-8" />
        <div className="relative">
          <div className="flex items-center gap-1.5 mb-2">
            <Zap className="h-3.5 w-3.5 text-yellow-300" />
            <span className="text-xs font-medium text-yellow-300">LIVE NOW</span>
          </div>
          <p className="text-white font-bold text-lg leading-tight mb-1">
            12 active requests<br />near you
          </p>
          <p className="text-white/70 text-xs mb-3">Earn while helping classmates</p>
          <Link href="/provider">
            <button className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/30 transition-colors">
              Go Online
              <TrendingUp className="h-3 w-3" />
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Categories */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sm">Categories</h2>
          <span className="text-xs text-muted-foreground">{categories.length} types</span>
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          {categories.map(({ id, label, emoji, color }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * i }}
            >
              <Link href={`/request/new?category=${id}`}>
                <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card p-2.5 hover:border-primary/50 hover:shadow-glow transition-all duration-200 cursor-pointer active:scale-95">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-xl shadow-sm`}
                  >
                    {emoji}
                  </div>
                  <span className="text-[10px] font-medium text-center leading-tight">{label}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Active Requests Feed */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sm">
            {search ? `Results for "${search}"` : "Live Requests"}
          </h2>
          <Badge variant="success" className="text-[10px]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400 mr-1 animate-pulse" />
            {filtered.length} active
          </Badge>
        </div>

        {loading ? (
          <SkeletonList count={3} />
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Search className="h-10 w-10 mx-auto mb-2 opacity-30" />
            <p>No requests found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((req, i) => (
              <RequestCard key={req.id} request={req} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* FAB */}
      <Link href="/request/new">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-24 right-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-glow z-50 text-white"
        >
          <Plus className="h-6 w-6" />
        </motion.button>
      </Link>
    </PageShell>
  );
}
