"use client";

import { useState, useEffect, useCallback } from "react";
import { mockRequests } from "@/lib/mock-data";

interface Request {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  isBidding: boolean;
  status: string;
  location?: string | null;
  createdAt: Date | string;
  createdBy: { id: string; name: string; rating: number };
  bids: Array<{ id: string; price: number; eta: string; provider: { name: string; rating: number }; message?: string | null }>;
}

export function useRequests(category?: string) {
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (category) params.set("category", category);

      const res = await fetch(`/api/requests?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setRequests(data.requests ?? []);
    } catch {
      // Fall back to mock data during development
      setRequests(
        mockRequests.filter((r) => !category || r.category === category) as Request[]
      );
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const addRequest = useCallback((req: Request) => {
    setRequests((prev) => [req, ...prev]);
  }, []);

  return { requests, loading, error, refetch: fetchRequests, addRequest };
}
