"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PRODUCTS } from "@/data/data";
import {
  addBagLine, BAG_QUANTITY_LIMIT, BAG_STORAGE_KEY, cleanItemNote, ITEM_NOTE_LIMIT,
  readSavedBag, serializeBag,
} from "@/lib/order";

const BucketContext = createContext(null);
const subscribeHydration = () => () => {};
const clientHydration = () => true;
const serverHydration = () => false;

export function BucketProvider({ children }) {
  const hydrated = useSyncExternalStore(subscribeHydration, clientHydration, serverHydration);
  const [bucket, setBucket] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      return readSavedBag(localStorage.getItem(BAG_STORAGE_KEY), PRODUCTS);
    } catch {
      return [];
    }
  });
  const bucketRef = useRef(bucket);
  const [isBucketOpen, setIsBucketOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const notificationTimer = useRef(null);

  // Update the ref immediately as well as React state so multiple user actions
  // in one event cycle cannot overwrite one another or bypass quantity limits.
  const commitBucket = useCallback((next) => {
    bucketRef.current = next;
    setBucket(next);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(BAG_STORAGE_KEY, serializeBag(bucket));
    } catch {
      // The current session remains usable if storage is blocked or full.
    }
  }, [bucket, hydrated]);

  useEffect(() => () => clearTimeout(notificationTimer.current), []);

  const dismissNotification = useCallback(() => {
    clearTimeout(notificationTimer.current);
    setNotification(null);
  }, []);

  const showNotification = useCallback((message, type = "success") => {
    clearTimeout(notificationTimer.current);
    setNotification({ message, type, id: Date.now() });
    notificationTimer.current = setTimeout(() => setNotification(null), type === "error" ? 6500 : 4500);
  }, []);

  const addToBucket = useCallback((candidate, quantity = 1, notes = "") => {
    const result = addBagLine(bucketRef.current, candidate, quantity, notes, PRODUCTS);
    if (!result.success) {
      showNotification(result.message, "error");
      return { success: false };
    }
    commitBucket(result.items);
    const product = PRODUCTS.find((entry) => entry.id === candidate.id);
    showNotification(`${product.name} added to your bag`);
    return { success: true };
  }, [commitBucket, showNotification]);

  const removeFromBucket = useCallback((lineId) => {
    const current = bucketRef.current;
    if (!current.some((item) => item.id === lineId)) return { success: false };
    commitBucket(current.filter((item) => item.id !== lineId));
    return { success: true };
  }, [commitBucket]);

  const updateQuantity = useCallback((lineId, quantity) => {
    const current = bucketRef.current;
    if (!Number.isInteger(quantity) || !current.some((item) => item.id === lineId)) return { success: false };
    if (quantity < 1) return removeFromBucket(lineId);
    if (quantity > BAG_QUANTITY_LIMIT) {
      showNotification(`Each selection can contain up to ${BAG_QUANTITY_LIMIT} items. Please contact us on WhatsApp for larger quantities.`, "error");
      return { success: false };
    }
    commitBucket(current.map((item) => item.id === lineId ? { ...item, quantity } : item));
    return { success: true };
  }, [commitBucket, removeFromBucket, showNotification]);

  const updateNotes = useCallback((lineId, notes) => {
    const current = bucketRef.current;
    const cleaned = cleanItemNote(notes);
    if (cleaned === null) {
      showNotification(`Please keep item notes within ${ITEM_NOTE_LIMIT} characters.`, "error");
      return { success: false };
    }
    if (!current.some((item) => item.id === lineId)) return { success: false };
    // Keep independently edited lines separate, even if their notes now match.
    commitBucket(current.map((item) => item.id === lineId ? { ...item, notes: cleaned } : item));
    return { success: true };
  }, [commitBucket, showNotification]);

  const clearBucket = useCallback(() => commitBucket([]), [commitBucket]);
  const toggleBucket = useCallback(() => setIsBucketOpen((open) => !open), []);
  const visibleBucket = hydrated ? bucket : [];
  const totalItems = visibleBucket.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BucketContext.Provider value={{
      bucket: visibleBucket, hydrated, addToBucket, removeFromBucket, updateQuantity, updateNotes,
      clearBucket, totalItems, isBucketOpen, setIsBucketOpen, toggleBucket,
      notification, dismissNotification,
    }}>
      {children}
    </BucketContext.Provider>
  );
}

export function useBucket() {
  const context = useContext(BucketContext);
  if (!context) throw new Error("useBucket must be used within a BucketProvider");
  return context;
}
