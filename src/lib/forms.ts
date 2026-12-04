import { FORM_ACCESS_KEY, FORM_ENDPOINT } from "@/config/config";

/**
 * Sends a Contact/Advertise form. With a form service configured
 * (VITE_FORM_ENDPOINT) the message is posted there; otherwise it falls back to
 * opening the visitor's email app using the prepared mailto: link.
 */
export async function submitForm(
  fields: Record<string, string>,
  mailtoFallback: string,
): Promise<"sent" | "mailto"> {
  if (!FORM_ENDPOINT) {
    window.location.href = mailtoFallback;
    return "mailto";
  }
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(FORM_ACCESS_KEY ? { access_key: FORM_ACCESS_KEY, ...fields } : fields),
  });
  if (!res.ok) throw new Error(`Form service responded with ${res.status}`);
  return "sent";
}
