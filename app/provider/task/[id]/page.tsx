"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, MapPin, DollarSign, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { PageShell } from "@/components/layout/page-shell";
import { TopBar } from "@/components/layout/top-bar";
import { mockOrders, mockMessages } from "@/lib/mock-data";
import { formatCurrency, formatRelativeTime, getCategoryColor, getCategoryIcon } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { RatingModal } from "@/components/reviews/rating-modal";

export default function ActiveTaskPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const order = mockOrders.find((o) => o.id === params.id) ?? mockOrders[0];
  const [messages, setMessages] = useState(mockMessages);
  const [newMsg, setNewMsg] = useState("");
  const [status, setStatus] = useState("IN_PROGRESS");
  const [showRating, setShowRating] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const customer = order.request.createdBy;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    setMessages((m) => [
      ...m,
      { id: `msg_${Date.now()}`, content: newMsg, senderId: "user_6", createdAt: new Date() },
    ]);
    setNewMsg("");
  };

  const handleComplete = async () => {
    setStatus("COMPLETED");
    toast.success("Task marked as complete! 🎉");
    setTimeout(() => setShowRating(true), 800);
  };

  return (
    <PageShell noPadding>
      <TopBar title="Active Task" showBack showNotif={false} />
      <div className="px-4 pb-6 space-y-4 mt-4">
        {/* Task Info */}
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${getCategoryColor(order.request.category)} text-xl flex-shrink-0`}>
              {getCategoryIcon(order.request.category)}
            </div>
            <div className="flex-1">
              <p className="font-semibold">{order.request.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{order.request.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground border-t border-border/50 pt-3">
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3 text-primary" />
              {order.request.location ?? "Campus"}
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="h-3 w-3 text-green-400" />
              <span className="text-green-400 font-semibold">{formatCurrency(order.request.budget)}</span>
            </div>
            <div className="flex items-center gap-1 ml-auto">
              <Badge variant={status === "COMPLETED" ? "success" : "info"}>
                {status === "COMPLETED" ? "Completed" : "In Progress"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Customer Card */}
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground mb-3">Customer</p>
          <div className="flex items-center gap-3">
            <Avatar name={customer.name} size="md" showRating rating={customer.rating} />
            <div>
              <p className="font-semibold text-sm">{customer.name}</p>
              <p className="text-xs text-muted-foreground">⭐ {customer.rating} rating</p>
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <MessageCircle className="h-4 w-4 text-primary" />
            <span className="font-semibold text-sm">Chat with Customer</span>
          </div>
          <div className="p-3 space-y-3 max-h-64 overflow-y-auto">
            {messages.map((msg) => {
              const isProvider = msg.senderId === "user_6";
              return (
                <div key={msg.id} className={cn("flex gap-2", isProvider && "flex-row-reverse")}>
                  <Avatar
                    name={isProvider ? order.provider.name : customer.name}
                    size="sm"
                  />
                  <div
                    className={cn(
                      "rounded-2xl px-3 py-2 text-sm max-w-[75%]",
                      isProvider
                        ? "bg-primary text-primary-foreground rounded-tr-sm"
                        : "bg-secondary text-foreground rounded-tl-sm"
                    )}
                  >
                    {msg.content}
                    <p className="text-[10px] opacity-60 mt-0.5">
                      {formatRelativeTime(msg.createdAt)}
                    </p>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
          <div className="flex gap-2 p-3 border-t border-border">
            <Input
              placeholder="Type a message..."
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1"
            />
            <Button variant="gradient" size="icon" onClick={sendMessage}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {status !== "COMPLETED" && (
          <Button
            variant="gradient"
            size="lg"
            className="w-full"
            onClick={handleComplete}
          >
            <CheckCircle2 className="h-4 w-4" />
            Mark as Complete
          </Button>
        )}

        {status === "COMPLETED" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-green-500/30 bg-green-500/10 p-5 text-center"
          >
            <CheckCircle2 className="h-10 w-10 text-green-400 mx-auto mb-2" />
            <p className="font-bold text-green-400 text-lg">Task Completed!</p>
            <p className="text-xs text-muted-foreground mt-1">
              Earnings of {formatCurrency(order.request.budget)} added to your wallet
            </p>
          </motion.div>
        )}
      </div>

      {showRating && (
        <RatingModal
          providerName={customer.name}
          orderId={order.id}
          onClose={() => {
            setShowRating(false);
            router.push("/provider");
          }}
        />
      )}
    </PageShell>
  );
}
