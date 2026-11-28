import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AD_SLOTS } from "@/config/config";

/**
 * A dismissible popup ad, shown once per browser session after a short
 * delay. Static image+link from AD_SLOTS — no ad server, no scripts, no
 * tracking. Renders nothing when the slot has no ad configured, so
 * visitors never see an empty popup.
 */
export function PopupAd({ slot, delayMs = 4000 }: { slot: string; delayMs?: number }) {
  const ad = AD_SLOTS[slot];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ad?.imageUrl) return;
    const dismissedKey = `ad-popup-dismissed:${slot}`;
    if (sessionStorage.getItem(dismissedKey)) return;

    const timer = setTimeout(() => setVisible(true), delayMs);
    return () => clearTimeout(timer);
  }, [ad?.imageUrl, slot, delayMs]);

  if (!ad?.imageUrl || !visible) return null;

  const dismiss = () => {
    sessionStorage.setItem(`ad-popup-dismissed:${slot}`, "1");
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Advertisement"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-sm overflow-hidden rounded-xl border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={dismiss}
          aria-label="Close advertisement"
          className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full bg-background/90 text-foreground shadow hover:bg-background"
        >
          <X className="h-4 w-4" />
        </button>
        <span className="absolute left-2 top-2 z-10 rounded bg-background/90 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Advertisement
        </span>
        <a
          href={ad.href ?? "#"}
          target="_blank"
          rel="noopener noreferrer sponsored"
          data-ad-slot={slot}
          onClick={dismiss}
        >
          <img
            src={ad.imageUrl}
            alt={ad.advertiser ?? "Advertisement"}
            className="h-full w-full object-cover"
          />
        </a>
      </div>
    </div>
  );
}
