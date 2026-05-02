import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 30s before a query is considered stale; refetches happen on window focus
      // for things that change often (cart, orders).
      staleTime: 30_000,
      // Don't aggressively refetch on every mount; tune per-hook when needed.
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        // Don't retry 4xx — those are usually validation/auth errors that
        // won't get better by trying again.
        const status = (error as { response?: { status?: number } })?.response?.status;
        if (status && status >= 400 && status < 500) return false;
        return failureCount < 2;
      },
    },
    mutations: {
      retry: false,
    },
  },
});

/**
 * Centralized query keys. Keep these in one place so we don't typo-mismatch
 * cache reads/writes across files.
 */
export const queryKeys = {
  me: ["auth", "me"] as const,

  products: (params?: Record<string, unknown>) =>
    ["products", params ?? {}] as const,
  product: (slug: string) => ["product", slug] as const,
  categories: ["categories"] as const,

  cart: ["cart"] as const,

  orders: ["orders"] as const,
  order: (orderNumber: string) => ["order", orderNumber] as const,

  addresses: ["addresses"] as const,
  wishlist: ["wishlist"] as const,

  adminStats: ["admin", "stats"] as const,
} as const;
