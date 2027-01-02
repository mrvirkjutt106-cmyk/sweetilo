"use client";

import { Check, CircleAlert, X } from "lucide-react";
import { useBucket } from "@/context/BucketContext";

export default function NotificationToast() {
  const { notification, dismissNotification, setIsBucketOpen } = useBucket();
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-6 z-[80] sm:inset-x-auto sm:bottom-6 sm:left-1/2 sm:w-max sm:max-w-xl sm:-translate-x-1/2">
      <div role="status" aria-live="polite" aria-atomic="true">
        {notification && (
          <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-plum/15 bg-white p-3 pl-4 text-ink shadow-xl">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lilac-mist text-plum">{notification.type === "error" ? <CircleAlert size={17} aria-hidden="true" /> : <Check size={17} aria-hidden="true" />}</span>
            <p className="flex-1 text-sm font-medium">{notification.message}</p>
            <button type="button" onClick={() => { dismissNotification(); setIsBucketOpen(true); }} className="min-h-11 shrink-0 px-2 text-sm font-semibold text-plum underline underline-offset-4">View bag</button>
            <button type="button" onClick={dismissNotification} aria-label="Dismiss notification" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-cream"><X size={18} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </div>
  );
}
