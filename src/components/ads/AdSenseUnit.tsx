import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT } from "@/config/config";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * A real Google AdSense display ad unit. Renders the AdSense <ins> tag and
 * asks the already-loaded AdSense script (see index.html) to fill it.
 * Needs an ad unit created in the AdSense dashboard for its data-ad-slot id
 * (see ADSENSE_SLOTS in config.ts) — until that unit exists and the site is
 * approved, AdSense simply leaves the slot blank.
 */
export function AdSenseUnit({
  adSlot,
  className,
}: {
  adSlot: string;
  className?: string | undefined;
}) {
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not loaded yet (e.g. blocked by an ad blocker) — ignore.
    }
  }, []);

  return (
    <div className={cn("overflow-hidden", className)}>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
