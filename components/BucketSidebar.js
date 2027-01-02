"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, Plus, Minus, ShoppingBag, Trash2, MessageCircle } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import ProductImage from "@/components/ui/ProductImage";
import { BAG_QUANTITY_LIMIT, ITEM_NOTE_LIMIT } from "@/lib/order";

export default function BucketSidebar() {
  const { bucket, isBucketOpen, setIsBucketOpen, removeFromBucket, updateQuantity, updateNotes, totalItems } = useBucket();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isBucketOpen || !dialog) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    // Native modal dialogs keep keyboard focus inside and make the page inert.
    dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [isBucketOpen]);

  const close = () => setIsBucketOpen(false);
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="bag-title"
      aria-describedby="bag-description"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClose={() => { if (!dialogRef.current?.open) close(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
      }}
      className="fixed inset-y-0 right-0 m-0 ml-auto h-[100dvh] max-h-none w-full max-w-[30rem] overflow-hidden border-0 bg-cream p-0 text-ink shadow-2xl backdrop:bg-ink/45"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-plum/10 px-6 py-6 sm:px-8">
          <div>
            <p className="eyebrow mb-2 text-plum">A little happiness to go</p>
            <h2 id="bag-title" className="font-serif text-3xl">Your bakery bag <span className="font-sans text-base text-ink-soft">({totalItems})</span></h2>
            <p id="bag-description" className="mt-2 text-sm text-ink-soft">Your favourites, made with a personal touch.</p>
          </div>
          <button ref={closeRef} type="button" onClick={close} aria-label="Close bag" className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-lilac-pale"><X size={21} aria-hidden="true" /></button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
          {bucket.length === 0 ? (
            <div className="flex min-h-full flex-col items-center justify-center py-12 text-center">
              <span className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-lilac-pale text-plum"><ShoppingBag size={32} strokeWidth={1.3} aria-hidden="true" /></span>
              <h3 className="font-serif text-3xl">Something lovely awaits.</h3>
              <p className="mb-7 mt-3 max-w-xs leading-relaxed text-ink-soft">Choose a homemade favourite from our menu to start your order.</p>
              <Link href="/menu" onClick={close} className="btn btn-primary">Explore the menu</Link>
            </div>
          ) : (
            <ul className="space-y-6">
              {bucket.map(({ id, product, quantity, notes }) => (
                <li key={id} className="border-b border-plum/10 pb-6 last:border-0">
                  <div className="flex gap-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-lilac-pale"><ProductImage src={product.image} alt={product.name} sizes="96px" /></div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <h3 className="font-medium leading-snug">{product.name}</h3>
                          <p className="mt-1 text-sm text-ink-soft">Price confirmed on WhatsApp</p>
                        </div>
                        <button type="button" onClick={() => removeFromBucket(id)} aria-label={`Remove ${product.name}`} className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-white hover:text-plum"><Trash2 size={16} aria-hidden="true" /></button>
                      </div>
                      <div className="mt-3 inline-flex items-center rounded-full border border-plum/15 bg-white">
                        <button type="button" onClick={() => updateQuantity(id, quantity - 1)} aria-label={`Decrease ${product.name} quantity`} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac-mist"><Minus size={15} aria-hidden="true" /></button>
                        <output className="min-w-7 text-center text-sm font-medium" aria-label={`${product.name} quantity`} aria-live="polite">{quantity}</output>
                        <button type="button" onClick={() => updateQuantity(id, quantity + 1)} disabled={quantity >= BAG_QUANTITY_LIMIT} aria-label={`Increase ${product.name} quantity`} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac-mist disabled:cursor-not-allowed disabled:opacity-40"><Plus size={15} aria-hidden="true" /></button>
                      </div>
                    </div>
                  </div>
                  <label htmlFor={`bag-note-${id}`} className="mb-2 mt-4 block text-sm text-ink-soft">Any preferences? <span className="text-ink-soft">(optional)</span></label>
                  <input id={`bag-note-${id}`} value={notes} onChange={(event) => updateNotes(id, event.target.value)} maxLength={ITEM_NOTE_LIMIT} placeholder="Size, portion or a little note…" className="field !min-h-11 !py-2.5" />
                </li>
              ))}
            </ul>
          )}
        </div>

        {bucket.length > 0 && (
          <footer className="space-y-4 border-t border-plum/10 bg-white px-6 py-6 sm:px-8">
            <div className="flex items-center justify-between text-sm"><span className="text-ink-soft">Selected for your order</span><strong className="font-medium">{totalItems} {totalItems === 1 ? "item" : "items"}</strong></div>
            <Link href="/checkout" onClick={close} className="btn btn-primary w-full">Add your order details</Link>
            <p className="flex gap-2 text-sm leading-relaxed text-ink-soft"><MessageCircle size={17} className="mt-0.5 shrink-0 text-plum" aria-hidden="true" />We’ll confirm sizes, prices and availability with you on WhatsApp.</p>
          </footer>
        )}
      </div>
    </dialog>
  );
}
