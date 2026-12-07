import { Camera, Check, Clipboard, ExternalLink, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { decodeImageData, decodeImageSource } from "@/services/qrService";

/** Only offer "Open link" for a result that is itself a plain http(s) URL. */
const LOOKS_LIKE_URL = /^https?:\/\//i;

/**
 * Reads a QR code from an uploaded image or the camera, entirely in the
 * browser — jsQR decodes locally and the image/video frame never leaves
 * the device, same as the generator side.
 */
export function QrReader() {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopCamera = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setScanning(false);
  };

  useEffect(() => stopCamera, []);

  const tick = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const text = decodeImageData(data, width, height);
        if (text) {
          setResult(text);
          stopCamera();
          return;
        }
      }
    }
    rafRef.current = requestAnimationFrame(tick);
  };

  const startCamera = async () => {
    setError(null);
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setScanning(true);
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setError(
        "Couldn't access the camera — check your browser's camera permission, or upload an image instead.",
      );
    }
  };

  const onFile = async (file: File) => {
    setError(null);
    setResult(null);
    const url = URL.createObjectURL(file);
    try {
      const text = await decodeImageSource(url);
      if (text) setResult(text);
      else setError("Couldn't find a QR code in that image. Try a clearer or closer photo.");
    } catch {
      setError("Couldn't read that image file.");
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Couldn't copy — your browser may be blocking clipboard access.");
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
      {!scanning && !result && (
        <div className="grid gap-3 sm:grid-cols-2">
          <Button type="button" onClick={startCamera}>
            <Camera /> Scan with camera
          </Button>
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent">
            <Upload className="h-4 w-4" /> Upload an image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void onFile(f);
                e.target.value = "";
              }}
            />
          </label>
        </div>
      )}

      {scanning && (
        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl border bg-black">
            <video ref={videoRef} muted playsInline className="w-full" />
          </div>
          <canvas ref={canvasRef} className="hidden" />
          <p className="text-xs text-muted-foreground">Point the camera at a QR code.</p>
          <Button type="button" variant="outline" onClick={stopCamera}>
            <X /> Stop camera
          </Button>
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      {result && (
        <div className="space-y-3 rounded-xl border bg-muted/40 p-4">
          <p className="text-xs font-semibold text-muted-foreground">Decoded content</p>
          <p className="break-all text-sm">{result}</p>
          <div className="flex flex-wrap gap-2">
            {LOOKS_LIKE_URL.test(result) && (
              <Button asChild size="sm">
                <a href={result} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" /> Open link
                </a>
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={copy}>
              {copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />} Copy
            </Button>
            <Button size="sm" variant="ghost" onClick={reset}>
              Scan another
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
