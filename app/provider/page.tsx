"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Wallet, Star, CheckCircle2, Zap, MapPin, Clock, ToggleLeft, ToggleRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageShell } from "@/components/layout/page-shell";
import { TopBar } from "@/components/layout/top-bar";
import { SkeletonList } from "@/components/ui/skeleton";
import { mockRequests, mockStats } from "@/lib/mock-data";
import { formatCurrency, formatRelativeTime, getCategoryColor, getCategoryIcon } from "@/lib/utils";
import { toast } from "sonner";

export default function ProviderPage() {
  const [online, setOnline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [placingBid, setPlacingBid] = useState<string | null>(null);
  const [bidPrice, setBidPrice] = useState<Record<string, string>>({});

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const handleToggle = () => {
    setOnline((v) => !v);
    toast(!online ? "You're now Online! 🟢" : "You're now Offline", {
      description: !online ? "Requests near you will appear" : "You won't receive new requests",
    });
  };

  const handleBid = async (reqId: string) => {
    const price = bidPrice[reqId];
    if (!price || isNaN(Number(price))) {
      toast.error("Enter a valid bid price");
      return;
    }
    setPlacingBid(reqId);
    await new Promise((r) => setTimeout(r, 1200));
    setPlacingBid(null);
    toast.success("Bid placed! ✅");
    setBidPrice((b) => ({ ...b, [reqId]: "" }));
  };

  const openRequests = mockRequests.filter((r) => r.status === "OPEN" || r.status === "BIDDING");

  return (
    <PageShell>
      <TopBar title="Provider Dashboard" />

      {/* Online Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`mt-4 rounded-3xl p-5 transition-all duration-500 ${
          online
            ? "bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30"
            : "bg-card border border-border"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all ${
                online ? "bg-green-500/20" : "bg-secondary"
              }`}
            >
              <Zap className={`h-6 w-6 ${online ? "text-green-400" : "text-muted-foreground"}`} />
            </div>
            <div>
              <p className="font-semibold">
                {online ? "You're Online" : "Go Online"}
              </p>
              <p className="text-xs text-muted-foreground">
                {online ? "Accepting new requests" : "Toggle to start earning"}
              </p>
            </div>
          </div>
          <button onClick={handleToggle}>
            {online ? (
              <ToggleRight className="h-10 w-10 text-green-400" />
            ) : (
              <ToggleLeft className="h-10 w-10 text-muted-foreground" />
            )}
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { label: "Earnings", value: formatCurrency(mockStats.totalEarnings), icon: Wallet, color: "text-green-400" },
          { label: "Completed", value: mockStats.completedOrders, icon: CheckCircle2, color: "text-blue-400" },
          { label: "Rating", value: `${mockStats.avgRating}★`, icon: Star, color: "text-yellow-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-3 text-center">
            <Icon className={`h-5 w-5 mx-auto mb-1 ${color}`} />
            <p className={`font-bold text-sm ${color}`}>{value}</p>
            <p className="text-[10px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* Request Feed */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sm">
            {online ? "Nearby Requests" : "Preview Feed"}
          </h2>
          <Badge variant={online ? "success" : "outline"}>
            {online ? (
              <><span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400 mr-1 animate-pulse" />Live</>
            ) : "Offline"}
          </Badge>
        </div>

        {loading ? (
          <SkeletonList count={3} />
        ) : (
          <div className="space-y-4">
            {openRequests.map((req, i) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={!online ? "opacity-50 pointer-events-none" : ""}
              >
                <div className="rounded-2xl border border-border bg-card p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${getCategoryColor(req.category)} text-xl flex-shrink-0`}>
                      {getCategoryIcon(req.category)}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{req.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{req.description}</p>
                      <div className="flex items-center gap-2 mt-1.5 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {req.location ?? "Campus"}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatRelativeTime(req.createdAt)}
                        </div>
                        <span className="ml-auto font-semibold text-green-400">
                          {formatCurrency(req.budget)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {req.isBidding ? (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Your bid (₹)"
                        value={bidPrice[req.id] ?? ""}
                        onChange={(e) => setBidPrice((b) => ({ ...b, [req.id]: e.target.value }))}
                        className="flex-1 h-9 rounded-xl border border-border bg-secondary px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                      <Button
                        variant="gradient"
                        size="sm"
                        loading={placingBid === req.id}
                        onClick={() => handleBid(req.id)}
                      >
                        Bid
                      </Button>
                    </div>
                  ) : (
                    <Button variant="gradient" size="sm" className="w-full">
                      <CheckCircle2 className="h-4 w-4" />
                      Accept Now
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
