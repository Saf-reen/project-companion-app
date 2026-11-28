import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AD_SLOTS } from "@/config/config";

/**
 * A slim ad bar pinned to the bottom of the viewport, dismissible for the
 * session. Static image+link from AD_SLOTS — no ad server, no scripts, no
 * tracking. Renders nothing when the slot has no ad configured.
 */
export function StickyAdBar({ slot }: { slot: string }) {
  const ad = AD_SLOTS[slot];
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (!ad?.imageUrl) return;
    setDismissed(Boolean(sessionStorage.getItem(`ad-sticky-dismissed:${slot}`)));
  }, [ad?.imageUrl, slot]);

  if (!ad?.imageUrl || dismissed) return null;

  const dismiss = () => {
    sessionStorage.setItem(`ad-sticky-dismissed:${slot}`, "1");
    setDismissed(true);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2">
        <span className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground sm:inline">
          Ad
        </span>
        <a
          href={ad.href ?? "#"}
          target="_blank"
          rel="noopener noreferrer sponsored"
          data-ad-slot={slot}
          className="flex min-w-0 flex-1 items-center gap-3"
        >
          <img
            src={ad.imageUrl}
            alt={ad.advertiser ?? "Advertisement"}
            className="h-10 w-auto shrink-0 rounded object-contain"
          />
        </a>
        <button
          onClick={dismiss}
          aria-label="Close advertisement"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
