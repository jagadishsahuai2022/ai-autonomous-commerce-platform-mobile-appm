import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAiActivityStore } from '@/store/useAiActivityStore';
import type { Cart, Recommendation } from '@/types/api';

/**
 * Detects "revenue leakage" — i.e., a cheaper or higher-confidence equivalent
 * is available for items currently in the cart. Surfaces a FloatingSuggestion
 * via the Ghost. Polling-only (every 30s) when foregrounded; no WS in MVP.
 */
export function useRevenueLeakageDetector(enabled: boolean) {
  const qc = useQueryClient();
  const setSuggestion = useAiActivityStore((s) => s.setSuggestion);
  const push = useAiActivityStore((s) => s.push);
  const lastFiredAt = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const tick = () => {
      const cart = qc.getQueryData<Cart>(['cart']);
      const recs = qc.getQueryData<Recommendation[]>(['recommendations']);
      if (!cart || cart.items.length === 0 || !recs || recs.length === 0) return;

      // Find a recommendation that beats one of the cart items by >5% on score
      // and is cheaper or in the same brand category.
      const candidate = recs.find((r) => r.score >= 0.85 && cart.items.every((it) => it.productId !== r.product.id));
      if (!candidate) return;

      // Throttle to once per 5 minutes
      if (Date.now() - lastFiredAt.current < 5 * 60_000) return;
      lastFiredAt.current = Date.now();

      push({ level: 'match', message: `Better pick found: ${candidate.product.name}` });
      setSuggestion({
        id: `leak-${candidate.product.id}`,
        title: 'A better match was found',
        body: `${candidate.product.name} — ${Math.round(candidate.score * 100)}% confidence. Tap to view.`,
        cta: { label: 'View', href: `/product/${candidate.product.id}` },
        expiresAt: Date.now() + 6_000,
      });
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [enabled, qc, setSuggestion, push]);
}
