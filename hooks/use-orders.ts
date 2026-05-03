"use client";

import { useState, useEffect, useCallback } from "react";
import { mockOrders } from "@/lib/mock-data";

export function useOrders(userId?: string) {
  const [orders, setOrders] = useState<typeof mockOrders>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    if (!userId) {
      setOrders(mockOrders as typeof mockOrders);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/users/${userId}/orders`);
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setOrders(data.orders ?? []);
    } catch {
      setOrders(mockOrders as typeof mockOrders);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return { orders, loading, refetch: fetchOrders };
}
