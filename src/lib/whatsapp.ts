export const WHATSAPP_NUMBER = "917982990214";
export const WHATSAPP_DISPLAY = "+91 79829 90214";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export interface WhatsAppEnquiryFields {
  name?: string;
  phone?: string;
  email?: string;
  interestedIn?: string;
  subject?: string;
  message?: string;
  extraFields?: Array<{ label: string; value?: string }>;
  source?: string;
}

export function buildWhatsAppEnquiryMessage(fields: WhatsAppEnquiryFields): string {
  const lines: string[] = [
    "NEW WEBSITE ENQUIRY",
    "",
    "Hello! You have received a new enquiry.",
    "",
  ];

  const appendField = (label: string, value?: string) => {
    const clean = (value || "").trim();
    if (clean) {
      lines.push(`${label}: ${clean}`);
    }
  };

  appendField("Name", fields.name);
  appendField("Phone", fields.phone);
  appendField("Email", fields.email);
  appendField("Interested In", fields.interestedIn);
  appendField("Subject", fields.subject);
  appendField("Message", fields.message);

  if (fields.extraFields?.length) {
    for (const item of fields.extraFields) {
      appendField(item.label, item.value);
    }
  }

  lines.push("");
  lines.push(`Source: ${fields.source?.trim() || "Demo Website"}`);
  lines.push("");
  lines.push("Please follow up with this customer.");

  return lines.join("\n");
}

export function buildWhatsAppEnquiryUrl(fields: WhatsAppEnquiryFields): string {
  const text = buildWhatsAppEnquiryMessage(fields);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppDirectUrl(message?: string): string {
  const clean = (message || "").trim();
  if (!clean) return WHATSAPP_BASE_URL;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(clean)}`;
}

export function openExternalUrl(url: string): void {
  if (typeof document === "undefined") return;
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function openWhatsAppUrl(url: string): void {
  openExternalUrl(url);
}
