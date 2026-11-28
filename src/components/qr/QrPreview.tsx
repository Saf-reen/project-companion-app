import {
  AlertTriangle,
  CheckCircle2,
  Clipboard,
  Download,
  FileCode,
  Loader2,
  QrCode,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  copyImageToClipboard,
  downloadDataUrl,
  downloadSvg,
  renderPngDataUrl,
  renderSvg,
  verifyScan,
} from "@/services/qrService";
import type { QrOptions } from "@/types";

export function QrImage({
  payload,
  options,
  className,
}: {
  payload: string;
  options: QrOptions;
  className?: string;
}) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    renderPngDataUrl(payload, options)
      .then((u) => alive && setSrc(u))
      .catch(() => alive && setSrc(null));
    return () => {
      alive = false;
    };
  }, [payload, options]);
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
}: {
  payload: string;
  options: QrOptions;
  name: string;
}) {
  const png = async () => {
    try {
      downloadDataUrl(await renderPngDataUrl(payload, options), `${name}.png`);
    } catch {
      toast.error("Could not export PNG.");
    }
  };
  const svg = async () => {
    try {
      downloadSvg(await renderSvg(payload, options), `${name}.svg`);
    } catch {
      toast.error("Could not export SVG.");
    }
  };
  const copy = async () => {
    try {
      await copyImageToClipboard(await renderPngDataUrl(payload, options));
      toast.success("QR code image copied");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not copy the image.");
    }
  };
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={png}>
        <Download /> Download PNG
      </Button>
      <Button variant="outline" onClick={svg}>
        <FileCode /> Download SVG
      </Button>
      <Button variant="outline" onClick={copy}>
        <Clipboard /> Copy image
      </Button>
    </div>
  );
}

/** Decodes the rendered QR back and reports whether it actually scans. */
export function QrScanBadge({ payload, options }: { payload: string; options: QrOptions }) {
  const [status, setStatus] = useState<"checking" | "ok" | "fail">("checking");

  useEffect(() => {
    let alive = true;
    setStatus("checking");
    renderPngDataUrl(payload, options)
      .then((dataUrl) => verifyScan(dataUrl, payload))
      .then((ok) => alive && setStatus(ok ? "ok" : "fail"))
      .catch(() => alive && setStatus("fail"));
    return () => {
      alive = false;
    };
  }, [payload, options]);

  if (status === "checking")
    return (
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Loader2 className="h-3.5 w-3.5 animate-spin" /> Verifying it scans…
      </p>
    );
  if (status === "ok")
    return (
      <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5" /> Verified scannable
      </p>
    );
  return (
    <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
      <AlertTriangle className="h-3.5 w-3.5" /> Couldn't verify this scans — try adjusting colors,
      size or margin.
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
