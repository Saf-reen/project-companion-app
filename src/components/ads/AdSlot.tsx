import { Link } from "@tanstack/react-router";
import { AD_SLOTS } from "@/config/config";
import { cn } from "@/lib/utils";

/**
 * A static advertising placement. Shows a configured advertiser image/link
 * (see AD_SLOTS in config.ts) once onboarded, or an "Advertise here" prompt
 * otherwise. No ad server, no scripts, no tracking — just a static image
 * and link swapped in by editing config.
 */
export function AdSlot({ slot, className }: { slot: string; className?: string }) {
  const ad = AD_SLOTS[slot];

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
