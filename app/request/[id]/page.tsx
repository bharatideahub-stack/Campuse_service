"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, Clock, CheckCircle2, Gavel, MapPin, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { PageShell } from "@/components/layout/page-shell";
import { TopBar } from "@/components/layout/top-bar";
import { SkeletonList } from "@/components/ui/skeleton";
import { mockRequests } from "@/lib/mock-data";
import { formatCurrency, formatRelativeTime, getCategoryColor, getCategoryIcon } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Simulate incoming bids in real-time
const extraBids = [
  { id: "bid_4", price: 90, eta: "45 mins", provider: { name: "Arjun T", rating: 4.6 }, message: "I'm in the library right now!" },
  { id: "bid_5", price: 110, eta: "20 mins", provider: { name: "Pooja N", rating: 4.8 }, message: "I can start immediately" },
];

export default function RequestDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const request = mockRequests.find((r) => r.id === params.id) ?? mockRequests[0];
  const [bids, setBids] = useState(request.bids);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  // Simulate realtime bids
  useEffect(() => {
    if (loading) return;
    const t1 = setTimeout(() => {
      setBids((b) => [...b, extraBids[0]]);
      toast("New bid received! 🎉", { description: `${extraBids[0].provider.name} bid ₹${extraBids[0].price}` });
    }, 3000);
    const t2 = setTimeout(() => {
      setBids((b) => [...b, extraBids[1]]);
      toast("New bid received! 🎉", { description: `${extraBids[1].provider.name} bid ₹${extraBids[1].price}` });
    }, 6000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [loading]);

  const handleAccept = async (bidId: string) => {
    setAccepting(bidId);
    await new Promise((r) => setTimeout(r, 1500));
    setAccepting(null);
    toast.success("Bid accepted! Order created 🚀");
    router.push("/orders");
  };

  return (
    <PageShell noPadding>
      <TopBar title="Request Details" showBack showNotif={false} />
      <div className="px-4 pb-6 space-y-5 mt-4">
        {loading ? (
          <SkeletonList count={3} />
        ) : (
          <>
            {/* Request Info */}
            <div className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${getCategoryColor(request.category)} text-2xl flex-shrink-0`}>
                  {getCategoryIcon(request.category)}
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold text-base leading-snug">{request.title}</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">{request.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground border-t border-border/50 pt-3">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {request.location ?? "Campus"}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatRelativeTime(request.createdAt)}
                </div>
                <div className="flex items-center gap-1 text-green-400 font-semibold ml-auto">
                  Budget: {formatCurrency(request.budget)}
                </div>
              </div>
            </div>

            {/* Bids Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Gavel className="h-4 w-4 text-primary" />
                  <h3 className="font-semibold text-sm">Bids</h3>
                </div>
                <Badge variant="info">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-400 mr-1 animate-pulse" />
                  {bids.length} received
                </Badge>
              </div>

              {bids.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground">
                  <Gavel className="h-10 w-10 mx-auto mb-2 opacity-20" />
                  <p className="text-sm">Waiting for bids...</p>
                  <p className="text-xs mt-1">Providers will bid shortly</p>
                </div>
              ) : (
                <AnimatePresence>
                  <div className="space-y-3">
                    {bids.map((bid, i) => (
                      <motion.div
                        key={bid.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className="rounded-2xl border border-border bg-card p-4 hover:border-primary/40 transition-all"
                      >
                        <div className="flex items-start gap-3">
                          <Avatar
                            name={bid.provider.name}
                            showRating
                            rating={bid.provider.rating}
                            size="md"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-sm">{bid.provider.name}</span>
                              <span className="text-green-400 font-bold text-base">{formatCurrency(bid.price)}</span>
                            </div>
                            {bid.message && (
                              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">&ldquo;{bid.message}&rdquo;</p>
                            )}
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                ETA: {bid.eta}
                              </div>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                {bid.provider.rating}
                              </div>
                              {i === 0 && (
                                <Badge variant="success" className="ml-auto">
                                  <Zap className="h-2.5 w-2.5 mr-1" />
                                  Best
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="gradient"
                          size="sm"
                          className="w-full mt-3"
                          loading={accepting === bid.id}
                          onClick={() => handleAccept(bid.id)}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          Accept Bid
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </AnimatePresence>
              )}
            </div>
          </>
        )}
      </div>
    </PageShell>
  );
}
