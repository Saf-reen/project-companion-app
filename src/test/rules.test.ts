import { describe, expect, it } from "vitest";
import { buildPayload, normalizeUrl } from "@/services/qrService";
import type { QrFields } from "@/types";

const base: QrFields = {
  url: "",
  text: "",
  ssid: "",
  password: "",
  security: "WPA",
  hidden: false,
  phone: "",
  message: "",
};

describe("payloads", () => {
  it("normalizes bare domains to https", () => {
    expect(normalizeUrl("example.com")).toMatchObject({
      ok: true,
      payload: "https://example.com/",
    });
  });
  it("rejects unsupported schemes", () => {
    expect(normalizeUrl("javascript:alert(1)").ok).toBe(false);
  });
  it("escapes Wi-Fi special characters", () => {
    const r = buildPayload("wifi", { ...base, ssid: "My;Net", password: 'pa:ss,w"d\\x' });
    expect(r).toMatchObject({
      ok: true,
      payload: 'WIFI:T:WPA;S:My\\;Net;P:pa\\:ss\\,w\\"d\\\\x;;',
    });
  });
  it("builds WhatsApp links with encoded message", () => {
    const r = buildPayload("whatsapp", { ...base, phone: "+1 555 123 4567", message: "Hi & bye" });
    expect(r).toMatchObject({ ok: true, payload: "https://wa.me/15551234567?text=Hi%20%26%20bye" });
  });
});
