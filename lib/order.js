export const ITEM_NOTE_LIMIT = 200;
export const BAG_QUANTITY_LIMIT = 99;
export const BAG_LINE_LIMIT = 50;
export const BAG_STORAGE_VERSION = 3;
export const BAG_STORAGE_KEY = "sweetilo_bag_v3";

let fallbackLineSequence = 0;

function createLineId(usedIds = new Set()) {
  let id;
  do {
    id = globalThis.crypto?.randomUUID?.() || `line-${Date.now().toString(36)}-${(fallbackLineSequence++).toString(36)}`;
  } while (usedIds.has(id));
  return id;
}

export function cleanItemNote(value) {
  if (typeof value !== "string" || value.length > ITEM_NOTE_LIMIT) return null;
  return value.replace(/[\u0000-\u001F\u007F]/g, " ");
}

export function normalizeItemNote(value) {
  return value.replace(/\s+/g, " ").trim();
}

// Restore choices only; product details always come from the current catalog.
// Repair duplicate or malformed line IDs without losing otherwise valid notes.
export function readSavedBag(raw, products) {
  try {
    const saved = JSON.parse(raw);
    if (saved?.version !== BAG_STORAGE_VERSION || !Array.isArray(saved.items)) return [];
    const productsById = new Map(products.map((product) => [product.id, product]));
    const usedIds = new Set();
    return saved.items.slice(0, BAG_LINE_LIMIT).flatMap((item) => {
      const product = productsById.get(item?.productId);
      if (!product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > BAG_QUANTITY_LIMIT) return [];
      const notes = cleanItemNote(item.notes);
      if (notes === null) return [];
      const validId = typeof item.lineId === "string" && /^[\w-]{1,100}$/.test(item.lineId) && !usedIds.has(item.lineId);
      const id = validId ? item.lineId : createLineId(usedIds);
      usedIds.add(id);
      return [{ id, product, quantity: item.quantity, notes }];
    });
  } catch {
    return [];
  }
}

export function serializeBag(items) {
  return JSON.stringify({
    version: BAG_STORAGE_VERSION,
    items: items.map(({ id, product, quantity, notes }) => ({ lineId: id, productId: product.id, quantity, notes })),
  });
}

// A pure synchronous operation lets callers report success truthfully, including
// rapid consecutive additions before React has rendered the updated bag.
export function addBagLine(items, candidate, quantity, notes, products) {
  const product = products.find((entry) => entry.id === candidate?.id);
  if (!product || !Number.isInteger(quantity) || quantity < 1) {
    return { success: false, message: "Please select a current menu item and a valid quantity." };
  }
  const cleanedNotes = cleanItemNote(notes);
  if (cleanedNotes === null) {
    return { success: false, message: `Please keep item notes within ${ITEM_NOTE_LIMIT} characters.` };
  }
  const normalizedNotes = normalizeItemNote(cleanedNotes);
  const existing = items.find((item) => item.product.id === product.id && normalizeItemNote(item.notes) === normalizedNotes);
  if (quantity > BAG_QUANTITY_LIMIT || (existing?.quantity || 0) + quantity > BAG_QUANTITY_LIMIT) {
    return { success: false, message: `Each selection can contain up to ${BAG_QUANTITY_LIMIT} items. Please contact us on WhatsApp for larger quantities.` };
  }
  if (existing) {
    return {
      success: true,
      items: items.map((item) => item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item),
    };
  }
  if (items.length >= BAG_LINE_LIMIT) {
    return { success: false, message: `Your bag can hold ${BAG_LINE_LIMIT} separate selections. Please remove one or discuss a larger order on WhatsApp.` };
  }
  const id = createLineId(new Set(items.map((item) => item.id)));
  return { success: true, items: [...items, { id, product, quantity, notes: normalizedNotes }] };
}

// Form helpers use local calendar dates, rather than UTC ISO timestamps.
export function localDateAfter(days = 0, now = new Date()) {
  const date = new Date(now.getTime());
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// Keep date-picker limits current if the page stays open over local midnight.
export function subscribeToCalendarChange(listener) {
  const timer = setInterval(listener, 60_000);
  window.addEventListener("focus", listener);
  return () => {
    clearInterval(timer);
    window.removeEventListener("focus", listener);
  };
}

export function validDateOnOrAfter(value, minimum) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day && value >= minimum;
}

export function displayDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12).toLocaleDateString("en-PK", {
    day: "numeric", month: "long", year: "numeric",
  });
}

export function cleanText(value, limit = 500) {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, limit)
    : "";
}

export function validPhone(value) {
  if (typeof value !== "string") return false;
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d\s()-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
}

export function buildOrderMessage(items, details) {
  const lines = items.flatMap(({ product, quantity, notes }) => [
    `• ${quantity} × ${product.name}`,
    ...(notes ? [`  Item note: ${cleanText(notes, ITEM_NOTE_LIMIT)}`] : []),
  ]);
  return [
    "Hello Sweetilo! I'd like to request a homemade order.",
    "", "MY BAG", ...lines,
    "", `Name: ${details.fullName}`, `Phone: ${details.phone}`,
    `Preferred date: ${displayDate(details.date)}`,
    `Preference: ${details.fulfilment === "delivery" ? "Delivery" : "Pickup"}`,
    ...(details.fulfilment === "delivery" ? [`Address: ${details.address}`] : []),
    ...(details.notes ? ["", `Notes / portion sizes: ${details.notes}`] : []),
    "", "Please confirm portion sizes, availability, the total price, any delivery fee, and payment details. Thank you!",
  ].join("\n");
}

export function buildCakeMessage(details) {
  return [
    "Hello Sweetilo! I'd love to discuss a custom homemade cake.",
    "", `Name: ${details.fullName}`, `Phone: ${details.phone}`,
    `Preferred date: ${displayDate(details.date)}`,
    `Approximate servings: ${details.servings}`,
    ...(details.occasion ? [`Occasion: ${details.occasion}`] : []),
    ...(details.flavor ? [`Preferred flavor: ${details.flavor}`] : []),
    `Design idea: ${details.design}`,
    ...(details.cakeMessage ? [`Message on cake: ${details.cakeMessage}`] : []),
    `Preference: ${details.fulfilment === "delivery" ? "Delivery" : "Pickup"}`,
    ...(details.fulfilment === "delivery" ? [`Address: ${details.address}`] : []),
    ...(details.notes ? [`Allergies / other notes: ${details.notes}`] : []),
    "", "I can share any reference photos here. Please confirm the design, availability, price, any delivery fee, and payment details. Thank you!",
  ].join("\n");
}
