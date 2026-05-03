"use client";

import { useState, useEffect, useRef } from "react";
import {
  CheckCircle2, Circle, MessageCircle, Send, Star, Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { PageShell } from "@/components/layout/page-shell";
import { TopBar } from "@/components/layout/top-bar";
import { mockOrders, mockMessages } from "@/lib/mock-data";
import { formatCurrency, formatRelativeTime, getCategoryColor, getCategoryIcon } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const statusSteps = [
  { key: "PENDING", label: "Requested", desc: "Looking for a provider" },
  { key: "ACCEPTED", label: "Accepted", desc: "Provider is on the way" },
  { key: "IN_PROGRESS", label: "In Progress", desc: "Working on your request" },
  { key: "COMPLETED", label: "Completed", desc: "All done!" },
];

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = mockOrders.find((o) => o.id === params.id) ?? mockOrders[0];
  const [messages, setMessages] = useState(mockMessages);
  const [newMsg, setNewMsg] = useState("");
  const [status, setStatus] = useState("IN_PROGRESS");
  const bottomRef = useRef<HTMLDivElement>(null);

  const currentStepIdx = statusSteps.findIndex((s) => s.key === status);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    setMessages((m) => [
      ...m,
      { id: `msg_${Date.now()}`, content: newMsg, senderId: "user_1", createdAt: new Date() },
    ]);
    setNewMsg("");
  };

  return (
    <PageShell noPadding>
      <TopBar title="Order Tracking" showBack showNotif={false} />
      <div className="px-4 pb-6 space-y-4 mt-4">
        {/* Provider Card */}
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-3">
            <Avatar
              name={order.provider.name}
              showRating
              rating={order.provider.rating}
              size="lg"
            />
            <div className="flex-1">
              <p className="font-semibold">{order.provider.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-muted-foreground">{order.provider.rating} · Provider</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-border hover:bg-accent transition-colors">
                <Phone className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="rounded-2xl border border-border bg-card p-4">
          <h3 className="font-semibold text-sm mb-4">Order Status</h3>
          <div className="space-y-0">
            {statusSteps.map((step, i) => {
              const isDone = i <= currentStepIdx;
              const isCurrent = i === currentStepIdx;
              const isLast = i === statusSteps.length - 1;
              return (
                <div key={step.key} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all",
                        isDone
                          ? "border-primary bg-primary/20 text-primary"
                          : "border-border bg-secondary text-muted-foreground"
                      )}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Circle className="h-4 w-4" />
                      )}
                    </div>
                    {!isLast && (
                      <div
                        className={cn(
                          "w-0.5 h-8 my-1 rounded-full",
                          i < currentStepIdx ? "bg-primary" : "bg-border"
                        )}
                      />
                    )}
                  </div>
                  <div className={cn("pb-6 pt-0.5", isLast && "pb-0")}>
                    <p className={cn("text-sm font-medium", isCurrent ? "text-primary" : isDone ? "text-foreground" : "text-muted-foreground")}>
                      {step.label}
                      {isCurrent && (
                        <span className="ml-2 inline-block h-2 w-2 rounded-full bg-primary animate-pulse" />
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Request Summary */}
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${getCategoryColor(order.request.category)} text-lg`}>
              {getCategoryIcon(order.request.category)}
            </div>
            <div>
              <p className="font-medium text-sm">{order.request.title}</p>
              <p className="text-xs text-muted-foreground">{formatCurrency(order.request.budget)}</p>
            </div>
          </div>
        </div>

        {/* Chat */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <MessageCircle className="h-4 w-4 text-primary" />
            <span className="font-semibold text-sm">Chat</span>
          </div>
          <div className="p-3 space-y-3 max-h-64 overflow-y-auto">
            {messages.map((msg) => {
              const isMe = msg.senderId === "user_1";
              return (
                <div key={msg.id} className={cn("flex gap-2", isMe && "flex-row-reverse")}>
                  <Avatar
                    name={isMe ? "You" : order.provider.name}
                    size="sm"
                  />
                  <div
                    className={cn(
                      "rounded-2xl px-3 py-2 text-sm max-w-[75%]",
                      isMe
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

        {status === "IN_PROGRESS" && (
          <Button
            variant="gradient"
            size="lg"
            className="w-full"
            onClick={() => {
              setStatus("COMPLETED");
              toast.success("Order marked as complete! 🎉");
            }}
          >
            <CheckCircle2 className="h-4 w-4" />
            Mark as Delivered
          </Button>
        )}

        {status === "COMPLETED" && (
          <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-4 text-center">
            <CheckCircle2 className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <p className="font-semibold text-green-400">Order Completed!</p>
            <p className="text-xs text-muted-foreground mt-1">Rate your experience</p>
            <div className="flex justify-center gap-2 mt-3">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} onClick={() => toast.success("Thanks for rating!")}>
                  <Star className="h-7 w-7 text-yellow-400 hover:fill-yellow-400 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}
