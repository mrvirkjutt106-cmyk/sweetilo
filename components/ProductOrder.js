"use client";
import { useState } from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import { ITEM_NOTE_LIMIT } from "@/lib/order";

export default function ProductOrder({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [added, setAdded] = useState(false);
  const { addToBucket, setIsBucketOpen } = useBucket();
  function submit(event) {
    event.preventDefault();
    const result = addToBucket(product, quantity, notes);
    setAdded(Boolean(result?.success));
  }
  return (
    <form onSubmit={submit} className="mt-7 border-t border-plum/15 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-base font-semibold text-plum">Price on request</p><p className="mt-1 text-sm text-ink-soft">Portions and pricing confirmed personally.</p></div>
        <div className="flex items-center rounded-full border border-plum/20 bg-white">
          <button type="button" onClick={() => { setQuantity(Math.max(1, quantity - 1)); setAdded(false); }} disabled={quantity === 1} className="icon-button disabled:opacity-30" aria-label="Decrease quantity"><Minus size={17} /></button>
          <output aria-label="Quantity" aria-live="polite" className="min-w-7 text-center text-sm font-semibold">{quantity}</output>
          <button type="button" onClick={() => { setQuantity(Math.min(99, quantity + 1)); setAdded(false); }} disabled={quantity === 99} className="icon-button disabled:opacity-30" aria-label="Increase quantity"><Plus size={17} /></button>
        </div>
      </div>
      <label htmlFor="product-note" className="label mt-6">A little note <span className="font-normal text-ink-soft">(optional)</span></label>
      <textarea id="product-note" value={notes} onChange={(event) => { setNotes(event.target.value); setAdded(false); }} rows={2} maxLength={ITEM_NOTE_LIMIT} placeholder="Portion size, occasion, or anything we should know…" className="field resize-y" aria-describedby="product-note-limit" />
      <p id="product-note-limit" className="mt-2 text-xs text-ink-soft">Up to {ITEM_NOTE_LIMIT} characters. Different notes are kept as separate selections.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary flex-1"><ShoppingBag size={18} strokeWidth={1.5} />Add to my bag</button>
        {added && <button type="button" className="btn btn-outline" onClick={() => setIsBucketOpen(true)}><Check size={17} /> View bag</button>}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-ink-soft">Adding to your bag starts an order request. Your order is confirmed with Sweetilo on WhatsApp.</p>
    </form>
  );
}
