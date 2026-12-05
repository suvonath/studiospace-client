"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";

interface WishlistItem {
  studioId: string;
}

export function useWishlist() {
  const { user } = useAuth();
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setSavedIds([]);
      return;
    }

    setLoading(true);
    try {
      const res = await api<{ success: boolean; data?: WishlistItem[] }>(
        "/api/wishlist",
      );
      const ids = Array.isArray(res.data)
        ? res.data.map((item) => String(item.studioId)).filter(Boolean)
        : [];
      setSavedIds(ids);
    } catch {
      setSavedIds([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void fetchWishlist();
  }, [fetchWishlist]);

  const handleWishlistChange = useCallback((studioId: string, saved: boolean) => {
    setSavedIds((prev) => {
      if (saved) {
        return prev.includes(studioId) ? prev : [...prev, studioId];
      }
      return prev.filter((id) => id !== studioId);
    });
  }, []);

  return {
    savedIds,
    loading,
    refreshWishlist: fetchWishlist,
    handleWishlistChange,
  };
}