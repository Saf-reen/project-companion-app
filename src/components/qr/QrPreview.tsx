import {
  AlertTriangle,
  CheckCircle2,
  Clipboard,
  Download,
  FileCode,
  Loader2,
  Printer,
  QrCode,
  Wifi,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  copyImageToClipboard,
  downloadSvg,
  printImage,
  printReadiness,
  printWifiSign,
  renderPng,
  renderSvg,
  saveFile,
  verifyScan,
} from "@/services/qrService";
import type { QrOptions } from "@/types";

export function QrImage({
  payload,
  options,
  logo,
  className,
}: {
  payload: string;
  options: QrOptions;
  logo?: string | null;
  className?: string;
}) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    renderPng(payload, options, logo)
      .then((u) => alive && setSrc(u))
      .catch(() => alive && setSrc(null));
    return () => {
      alive = false;
    };
  }, [payload, options, logo]);
  return src ? (
    <img src={src} alt="Generated QR code" className={className} />
  ) : (
    <div className={`animate-pulse bg-muted ${className ?? ""}`} />
  );
}

export function QrDownloads({
  payload,
  options,
  name,
  logo,
  wifiSign,
}: {
  payload: string;
  options: QrOptions;
  name: string;
  logo?: string | null;
  /** Network name (and optional password) to offer a printable "Scan to join our Wi-Fi" sign for. */
  wifiSign?: { ssid: string; password?: string };
}) {
  const png = async () => {
    try {
      await saveFile(await renderPng(payload, options, logo), `${name}.png`, "image/png");
    } catch {
      toast.error("Could not export PNG.");
    }
  };
  const svg = async () => {
    try {
      await downloadSvg(await renderSvg(payload, options), `${name}.svg`);
    } catch {
      toast.error("Could not export SVG.");
    }
  };
  const copy = async () => {
    try {
      await copyImageToClipboard(await renderPng(payload, options, logo));
      toast.success("QR code image copied");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not copy the image.");
    }
  };
  const print = () => {
    try {
      printImage(() => renderPng(payload, options, logo));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not open the print window.");
    }
  };
  const printSign = () => {
    if (!wifiSign) return;
    try {
      printWifiSign(() => renderPng(payload, options, logo), wifiSign.ssid, wifiSign.password);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not open the print window.");
    }
  };
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap gap-2">
        <Button onClick={png}>
          <Download /> Download PNG
        </Button>
        <Button variant="outline" onClick={svg}>
          <FileCode /> Download SVG
        </Button>
        <Button variant="outline" onClick={print}>
          <Printer /> Print
        </Button>
        {wifiSign && (
          <Button variant="outline" onClick={printSign}>
            <Wifi /> Print Wi-Fi sign
          </Button>
        )}
        <Button variant="outline" onClick={copy}>
          <Clipboard /> Copy image
        </Button>
      </div>
      {logo && (
        <p className="text-xs text-muted-foreground">
          The SVG download doesn't include the logo — use PNG or Print for that.
        </p>
      )}
    </div>
  );
}

/** Decodes the rendered QR back and reports whether it actually scans. */
export function QrScanBadge({
  payload,
  options,
  logo,
}: {
  payload: string;
  options: QrOptions;
  logo?: string | null;
}) {
  const [status, setStatus] = useState<"checking" | "ok" | "fail">("checking");

  useEffect(() => {
    let alive = true;
    setStatus("checking");
    renderPng(payload, options, logo)
      .then((dataUrl) => verifyScan(dataUrl, payload))
      .then((ok) => alive && setStatus(ok ? "ok" : "fail"))
      .catch(() => alive && setStatus("fail"));
    return () => {
      alive = false;
    };
  }, [payload, options, logo]);

  if (status === "checking")
    return (
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Loader2 className="h-3.5 w-3.5 animate-spin" /> Verifying it scans…
      </p>
    );
  if (status === "ok")
    return (
      <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5" /> Verified scannable{logo ? " with logo" : ""}
      </p>
    );
  return (
    <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
      <AlertTriangle className="h-3.5 w-3.5" />
      {logo
        ? " Doesn't scan with the logo added — try a smaller/simpler logo or shortening the content."
        : " Couldn't verify this scans — try adjusting colors, size or margin."}
    </p>
  );
}

/** Reports whether the current style settings are safe to print at. */
export function QrPrintBadge({ options }: { options: QrOptions }) {
  const { ready, issues } = printReadiness(options);
  if (ready)
    return (
      <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5" /> Ready to print
      </p>
    );
  return (
    <p className="flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
      <AlertTriangle className="h-3.5 w-3.5" /> {issues[0]}
    </p>
  );
}

export function QrEmpty() {
  return (
    <div className="grid aspect-square w-full place-items-center rounded-xl border-2 border-dashed bg-muted/40 text-center text-muted-foreground">
      <div className="space-y-2 p-6">
        <QrCode className="mx-auto h-12 w-12 opacity-40" />
        <p className="text-sm">Fill in the details and press Generate to create your QR code.</p>
      </div>
    </div>
  );
}
