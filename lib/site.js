// Public contact details, shared by every page.
// Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local to change the number.
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923008457933";

// Always build the message with encodeURIComponent so text cannot alter the URL.
export function whatsappLink(
  message = "Hi Sweetilo! I'd like to order some fresh treats."
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const FALLBACK_IMAGE = "/hero-lavender-cake.jpg";

export const formatPrice = (value) => `₨${value.toLocaleString("en-PK")}`;
