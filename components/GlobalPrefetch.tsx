
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function GlobalPrefetch() {
  const router = useRouter();

  useEffect(() => {
    const prefetched = new Set<string>();

    // HOME PAGE — PRIORITY PREFETCH
    const prefetchHome = () => {
      if (prefetched.has("/")) return;

      prefetched.add("/");
      router.prefetch("/");
    };

    // PREFETCH ROUTES
    const prefetch = (link: HTMLAnchorElement) => {
      const href = link.getAttribute("href");

      if (!href) return;
      if (!href.startsWith("/")) return;
      if (href.startsWith("/api/")) return;
      if (href.startsWith("/#")) return;
      if (href.includes("#")) return;
      if (prefetched.has(href)) return;

      prefetched.add(href);

      router.prefetch(href);
    };

    // HOME PAGE PREFETCH IMMEDIATELY
    prefetchHome();

    // DESKTOP HOVER
    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as
        | HTMLAnchorElement
        | null;

      if (link) prefetch(link);
    };

    // MOBILE TOUCH
    const handleTouchStart = (event: TouchEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as
        | HTMLAnchorElement
        | null;

      if (link) prefetch(link);
    };

    // KEYBOARD ACCESSIBILITY
    const handleFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as
        | HTMLAnchorElement
        | null;

      if (link) prefetch(link);
    };

    document.addEventListener(
      "pointerover",
      handlePointerOver
    );

    document.addEventListener(
      "touchstart",
      handleTouchStart,
      { passive: true }
    );

    document.addEventListener(
      "focusin",
      handleFocus
    );

    return () => {
      document.removeEventListener(
        "pointerover",
        handlePointerOver
      );

      document.removeEventListener(
        "touchstart",
        handleTouchStart
      );

      document.removeEventListener(
        "focusin",
        handleFocus
      );
    };
  }, [router]);

  return null;
}
