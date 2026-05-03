"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface RatingModalProps {
  providerName: string;
  orderId?: string;
  onClose: () => void;
  onSubmit?: (rating: number, comment: string) => void;
}

export function RatingModal({ providerName, orderId, onClose, onSubmit }: RatingModalProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    onSubmit?.(rating, comment);
    toast.success("Review submitted! Thank you 🙏");
    onClose();
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="w-full max-w-md rounded-3xl border border-border bg-card p-6 space-y-5"
      >
        <div className="text-center">
          <h3 className="text-lg font-bold">Rate your experience</h3>
          <p className="text-sm text-muted-foreground mt-1">How was {providerName}?</p>
        </div>

        <div className="flex justify-center gap-3">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              onMouseEnter={() => setHovered(s)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => setRating(s)}
            >
              <Star
                className={cn(
                  "h-9 w-9 transition-all",
                  s <= (hovered || rating)
                    ? "fill-yellow-400 text-yellow-400 scale-110"
                    : "text-muted-foreground"
                )}
              />
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          placeholder="Leave a comment (optional)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full rounded-2xl border border-border bg-secondary px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
        />

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Skip
          </Button>
          <Button variant="gradient" className="flex-1" loading={loading} onClick={handleSubmit}>
            Submit Review
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
