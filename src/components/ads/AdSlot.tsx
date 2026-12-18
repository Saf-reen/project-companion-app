import { Link } from "@tanstack/react-router";
import { AD_SLOTS, ADSENSE_SLOTS } from "@/config/config";
import { cn } from "@/lib/utils";
import { AdSenseUnit } from "./AdSenseUnit";

/**
 * An advertising placement. Shows a direct-sold advertiser image/link (see
 * AD_SLOTS in config.ts) if one is configured, otherwise a real Google
 * AdSense ad unit if one is configured for this slot (see ADSENSE_SLOTS),
 * otherwise an "Advertise here" prompt.
 */
export function AdSlot({ slot, className }: { slot: string; className?: string }) {
  const ad = AD_SLOTS[slot];
  const adsenseSlot = ADSENSE_SLOTS[slot];

  if (ad?.imageUrl) {
    return (
      <a
        href={ad.href ?? "#"}
        target="_blank"
        rel="noopener noreferrer sponsored"
        data-ad-slot={slot}
        className={cn("block overflow-hidden rounded-lg border", className)}
      >
        <img
          src={ad.imageUrl}
          alt={ad.advertiser ?? "Advertisement"}
          className="h-full w-full object-cover"
        />
      </a>
    );
  }

  if (adsenseSlot) {
    return <AdSenseUnit adSlot={adsenseSlot} className={className} />;
  }

  return (
    <aside
      aria-label="Advertising space"
      data-ad-slot={slot}
      className={cn(
        "flex min-h-24 flex-col items-center justify-center gap-1 rounded-lg border border-dashed bg-muted/60 p-4 text-center",
        className,
      )}
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        Advertisement
      </span>
      <Link to="/advertise" className="text-xs font-medium text-primary hover:underline">
        Your ad could be here — advertise with us
      </Link>
    </aside>
  );
}
