"use client";

import { motion } from "framer-motion";
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface ToastProps {
  id: string;
  type?: "success" | "error" | "info" | "warning";
  title: string;
  description?: string;
  onClose: (id: string) => void;
}

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const colors = {
  success: "text-green-400 bg-green-400/10 border-green-500/30",
  error: "text-red-400 bg-red-400/10 border-red-500/30",
  info: "text-blue-400 bg-blue-400/10 border-blue-500/30",
  warning: "text-yellow-400 bg-yellow-400/10 border-yellow-500/30",
};

export function Toast({ id, type = "info", title, description, onClose }: ToastProps) {
  const Icon = icons[type];

  useEffect(() => {
    const t = setTimeout(() => onClose(id), 4000);
    return () => clearTimeout(t);
  }, [id, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      className={cn(
        "flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur-md w-80",
        colors[type]
      )}
    >
      <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{title}</p>
        {description && <p className="text-xs opacity-80 mt-0.5">{description}</p>}
      </div>
      <button onClick={() => onClose(id)} className="opacity-60 hover:opacity-100 transition-opacity">
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}
