import QRCode from "qrcode";
import jsQR from "jsqr";
import type { PayloadResult, QrFields, QrOptions, QrType } from "@/types";

const BLOCKED_SCHEME = /^(javascript|data|vbscript|file|mailto|tel|sms|ftp):/i;

export function normalizeUrl(input: string): PayloadResult {
  const raw = input.trim();
  if (!raw) return { ok: false, error: "Please enter a URL." };
  if (/\s/.test(raw)) return { ok: false, error: "URLs cannot contain spaces." };
  if (BLOCKED_SCHEME.test(raw))
    return { ok: false, error: "Only http and https links are supported." };
  let candidate = raw;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) candidate = `https://${raw}`;
  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    return { ok: false, error: "That doesn't look like a valid URL." };
  }
  if (url.protocol !== "http:" && url.protocol !== "https:")
    return { ok: false, error: "Only http and https links are supported." };
  const host = url.hostname;
  if (host !== "localhost" && !/^[^.]+(\.[^.]+)+$/.test(host))
    return { ok: false, error: "Please enter a full domain, like example.com." };
  if (!/^[a-z0-9.-]+$/i.test(host) && !host.startsWith("xn--"))
    return { ok: false, error: "The domain contains invalid characters." };
  return { ok: true, payload: url.toString(), label: url.toString() };
}

/** Escape \ ; , : " per the Wi-Fi QR (MECARD-like) format. */
export function escapeWifi(value: string) {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

export function buildPayload(type: QrType, f: QrFields): PayloadResult {
  switch (type) {
    case "url":
      return normalizeUrl(f.url);
    case "text": {
      if (!f.text.trim()) return { ok: false, error: "Please enter some text." };
      if (f.text.length > 2000)
        return { ok: false, error: "Text is too long (max 2000 characters)." };
      return { ok: true, payload: f.text, label: f.text.slice(0, 60) };
    }
    case "wifi": {
      if (!f.ssid.trim()) return { ok: false, error: "Please enter the network name (SSID)." };
      if (f.security !== "nopass" && !f.password)
        return { ok: false, error: "Please enter the Wi-Fi password, or choose 'No password'." };
      if (f.security === "WPA" && f.password.length < 8)
        return { ok: false, error: "WPA passwords must be at least 8 characters." };
      let p = `WIFI:T:${f.security};S:${escapeWifi(f.ssid)};`;
      if (f.security !== "nopass") p += `P:${escapeWifi(f.password)};`;
      if (f.hidden) p += "H:true;";
      p += ";";
      return { ok: true, payload: p, label: `Wi-Fi: ${f.ssid}` };
    }
    case "whatsapp": {
      const digits = f.phone.replace(/[\s()+.-]/g, "");
      if (!digits) return { ok: false, error: "Please enter a phone number with country code." };
      if (!/^\d{8,15}$/.test(digits))
        return {
          ok: false,
          error: "Use 8–15 digits including country code, e.g. +1 555 123 4567.",
        };
      const msg = f.message.trim();
      const payload = `https://wa.me/${digits}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;
      return { ok: true, payload, label: `WhatsApp: +${digits}` };
    }
  }
}

function qrOpts(o: QrOptions) {
  return {
    width: o.size,
    margin: o.margin,
    errorCorrectionLevel: o.errorCorrection,
    color: { dark: o.foreground, light: o.background },
  };
}

export function renderPngDataUrl(payload: string, o: QrOptions) {
  return QRCode.toDataURL(payload, qrOpts(o));
}
export function renderSvg(payload: string, o: QrOptions) {
  return QRCode.toString(payload, { ...qrOpts(o), type: "svg" });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const img = new Image();
  const loaded = new Promise<HTMLImageElement>((resolve, reject) => {
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load that image."));
  });
  img.src = src;
  return loaded;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

/**
 * Renders the QR code with a logo over its center, on a rounded tile in the
 * background color so the logo's own edges don't read as stray modules.
 * Callers should force a high error-correction level (see QrGenerator)
 * before calling this, and re-verify the result with verifyScan — covering
 * the center only scans reliably with enough redundancy, and that depends
 * on how much the payload already uses.
 */
export async function renderPngWithLogo(
  payload: string,
  o: QrOptions,
  logoDataUrl: string,
): Promise<string> {
  const canvas = document.createElement("canvas");
  await QRCode.toCanvas(canvas, payload, qrOpts(o));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not render the QR code.");

  const logo = await loadImage(logoDataUrl);
  const box = canvas.width * 0.24;
  const x = (canvas.width - box) / 2;
  const y = (canvas.height - box) / 2;
  const pad = box * 0.1;

  ctx.fillStyle = o.background;
  roundRectPath(ctx, x, y, box, box, box * 0.15);
  ctx.fill();

  const logoSize = box - pad * 2;
  const scale = Math.min(logoSize / logo.width, logoSize / logo.height);
  const w = logo.width * scale;
  const h = logo.height * scale;
  ctx.drawImage(logo, x + (box - w) / 2, y + (box - h) / 2, w, h);

  return canvas.toDataURL("image/png");
}

/** Renders the PNG, with a logo overlay when one is provided. */
export function renderPng(payload: string, o: QrOptions, logoDataUrl?: string | null) {
  return logoDataUrl ? renderPngWithLogo(payload, o, logoDataUrl) : renderPngDataUrl(payload, o);
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function isIOS(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

/**
 * Saves a generated file to the device. Every iOS browser (they're all
 * WebKit under the hood) ignores the `download` attribute for data: and
 * blob: URLs — tapping the link just opens the file instead of saving it.
 * There, route through the native share sheet instead, which offers "Save
 * Image" / "Save to Files". Elsewhere the plain <a download> click works
 * fine and stays snappier, so leave it alone.
 */
export async function saveFile(dataUrl: string, filename: string, mime: string) {
  if (isIOS() && typeof navigator.share === "function") {
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], filename, { type: mime });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
        return;
      }
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") return;
    }
  }
  downloadDataUrl(dataUrl, filename);
}

export async function downloadSvg(svg: string, filename: string) {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  await saveFile(url, filename, "image/svg+xml");
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Opens a print-only window with just the QR image. Opens the window
 * synchronously (before the image is rendered) so the browser still
 * recognizes it as a direct result of the click — rendering the PNG is
 * async, and awaiting first would make Safari treat a later window.open as
 * a popup and block it.
 */
export function printImage(renderDataUrl: () => Promise<string>) {
  const win = window.open("", "_blank", "width=480,height=640");
  if (!win) throw new Error("Please allow pop-ups to print the QR code.");
  win.document.write(
    "<!DOCTYPE html><html><head><title>Print QR code</title><style>" +
      "html,body{margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;}" +
      "img{max-width:90vw;max-height:90vh;}" +
      "</style></head><body><p style='font:14px sans-serif;color:#666'>Preparing…</p></body></html>",
  );
  win.document.close();
  renderDataUrl()
    .then((dataUrl) => {
      const img = win.document.createElement("img");
      img.alt = "QR code";
      img.onload = () => {
        win.focus();
        win.print();
      };
      img.src = dataUrl;
      win.document.body.replaceChildren(img);
    })
    .catch(() => {
      win.document.body.textContent = "Could not generate the QR code to print.";
    });
}

/**
 * Opens a print-ready A4 "Scan to join our Wi-Fi" sign: the network name, the
 * code, and a line for the password if the network has one. Same
 * synchronous-window-open approach as printImage, for the same reason.
 */
export function printWifiSign(
  renderDataUrl: () => Promise<string>,
  ssid: string,
  password?: string,
) {
  const win = window.open("", "_blank", "width=480,height=640");
  if (!win) throw new Error("Please allow pop-ups to print the sign.");
  win.document.write(
    "<!DOCTYPE html><html><head><title>Wi-Fi sign</title><style>" +
      "@page{size:A4;margin:2cm;}" +
      "html,body{margin:0;height:100%;}" +
      "body{display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;}" +
      ".sign{display:flex;flex-direction:column;align-items:center;gap:28px;text-align:center;}" +
      "h1{font-size:42px;margin:0;}" +
      "img{width:320px;height:320px;}" +
      ".ssid{font-size:28px;font-weight:600;margin:0;}" +
      ".pw{font-size:18px;color:#555;margin:0;}" +
      "</style></head><body><div class=\"sign\"><p style='font:14px sans-serif;color:#666'>Preparing…</p></div></body></html>",
  );
  win.document.close();
  renderDataUrl()
    .then((dataUrl) => {
      const sign = win.document.querySelector(".sign");
      if (!sign) return;
      const img = win.document.createElement("img");
      img.alt = "Wi-Fi QR code";
      img.onload = () => {
        win.focus();
        win.print();
      };
      img.src = dataUrl;

      const heading = win.document.createElement("h1");
      heading.textContent = "Scan to join our Wi-Fi";
      const ssidLine = win.document.createElement("p");
      ssidLine.className = "ssid";
      ssidLine.textContent = ssid;
      sign.replaceChildren(heading, img, ssidLine);

      if (password) {
        const pwLine = win.document.createElement("p");
        pwLine.className = "pw";
        pwLine.textContent = `Password: ${password}`;
        sign.appendChild(pwLine);
      }
    })
    .catch(() => {
      const sign = win.document.querySelector(".sign");
      if (sign) sign.textContent = "Could not generate the sign to print.";
    });
}

function luminance(hex: string) {
  const m = hex.replace("#", "");
  const full =
    m.length === 3
      ? m
          .split("")
          .map((c) => c + c)
          .join("")
      : m;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrastRatio(a: string, b: string) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}
export interface PrintReadiness {
  ready: boolean;
  issues: string[];
}

/**
 * Checks the things that make a printed code hard to scan: low contrast,
 * inverted colors, too thin a quiet zone, or a pixel size too small to
 * reproduce cleanly at print resolution.
 */
export function printReadiness(o: QrOptions): PrintReadiness {
  const issues: string[] = [];
  if (o.size < 300)
    issues.push(
      "Size is on the small side — use at least 300px (512px+ is safer) before printing.",
    );
  if (contrastRatio(o.foreground, o.background) < 3)
    issues.push("Low contrast — this code may not scan reliably.");
  if (luminance(o.foreground) > luminance(o.background))
    issues.push("Inverted colors (light on dark) are not supported by every scanner.");
  if (o.margin < 2) issues.push("A margin of at least 2 keeps a quiet zone for reliable scanning.");
  return { ready: issues.length === 0, issues };
}

/** Scanners expect a dark module on a lighter background with decent contrast. */
export function scanWarning(o: QrOptions): string | null {
  return printReadiness(o).issues[0] ?? null;
}

/** Decodes a flat RGBA buffer (e.g. a canvas frame) for a QR code, if any. */
export function decodeImageData(
  data: Uint8ClampedArray,
  width: number,
  height: number,
): string | null {
  return jsQR(data, width, height)?.data ?? null;
}

/** Decodes any image — a data:/blob: URL or a remote one — for a QR code, if any. */
export async function decodeImageSource(src: string): Promise<string | null> {
  const img = await loadImage(src);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0);
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return decodeImageData(data, width, height);
}

/**
 * Decodes a rendered QR image back and checks it actually scans to the
 * expected payload — catches cases where the code technically encoded
 * without error but wouldn't scan in practice (e.g. a bad color/size combo,
 * or a logo covering too much of the code).
 */
export async function verifyScan(dataUrl: string, expectedPayload: string): Promise<boolean> {
  try {
    return (await decodeImageSource(dataUrl)) === expectedPayload;
  } catch {
    return false;
  }
}

/** Copies the rendered PNG to the clipboard as an image, for pasting elsewhere. */
export async function copyImageToClipboard(dataUrl: string) {
  if (!navigator.clipboard || typeof ClipboardItem === "undefined")
    throw new Error("Copying images isn't supported in this browser.");
  const blob = await (await fetch(dataUrl)).blob();
  await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
}

export function makeId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
}
