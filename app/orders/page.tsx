"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, ChevronRight, Clock } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { TopBar } from "@/components/layout/top-bar";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { mockOrders } from "@/lib/mock-data";
import { formatRelativeTime, getCategoryColor, getCategoryIcon } from "@/lib/utils";
import Link from "next/link";
import { cn } from "@/lib/utils";

const statusConfig: Record<string, { variant: "default" | "success" | "warning" | "info" | "destructive" | "outline"; label: string }> = {
  PENDING: { variant: "warning", label: "Pending" },
  ACCEPTED: { variant: "info", label: "Accepted" },
  IN_PROGRESS: { variant: "info", label: "In Progress" },
  COMPLETED: { variant: "success", label: "Completed" },
  CANCELLED: { variant: "destructive", label: "Cancelled" },
};

export default function OrdersPage() {
  const [tab, setTab] = useState<"active" | "history">("active");

  const active = mockOrders.filter((o) => !["COMPLETED", "CANCELLED"].includes(o.status));
  const history = mockOrders.filter((o) => ["COMPLETED", "CANCELLED"].includes(o.status));

  const orders = tab === "active" ? active : history;

  return (
    <PageShell>
      <TopBar title="My Orders" />
      <div className="mt-4">
        {/* Tabs */}
        <div className="flex rounded-2xl border border-border bg-card p-1 mb-5">
          {(["active", "history"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex-1 rounded-xl py-2 text-sm font-medium transition-all capitalize",
                tab === t
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t === "active" ? `Active (${active.length})` : `History (${history.length})`}
            </button>
          ))}
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <ShoppingBag className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No {tab} orders</p>
            <p className="text-xs mt-1">Your orders will appear here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order, i) => {
              const st = statusConfig[order.status] ?? { variant: "outline" as const, label: order.status };
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link href={`/orders/${order.id}`}>
                    <div className="group rounded-2xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-glow transition-all">
                      <div className="flex items-start gap-3">
                        <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${getCategoryColor(order.request.category)} text-xl flex-shrink-0`}>
                          {getCategoryIcon(order.request.category)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold text-sm line-clamp-1">{order.request.title}</p>
                            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Avatar name={order.provider.name} size="sm" />
                            <span className="text-xs text-muted-foreground">{order.provider.name}</span>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {formatRelativeTime(order.createdAt)}
                            </div>
                            <Badge variant={st.variant}>{st.label}</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </PageShell>
  );
}
