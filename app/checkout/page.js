"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ShoppingBag, MessageCircle, MapPin, Heart, Check } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import ProductImage from "@/components/ui/ProductImage";
import { whatsappLink } from "@/lib/site";
import { buildOrderMessage, cleanText, localDateAfter, subscribeToCalendarChange, validDateOnOrAfter, validPhone } from "@/lib/order";

const initialDetails = { fullName: "", phone: "", date: "", fulfilment: "delivery", address: "", notes: "" };
const getMinimumDate = () => localDateAfter();
const getServerMinimumDate = () => "";

function Field({ name, label, error, hint, multiline = false, ...props }) {
  const Tag = multiline ? "textarea" : "input";
  const id = `order-${name}`;
  return (
    <div>
      <label htmlFor={id} className="label">{label}{props.required && <span aria-hidden="true" className="text-plum"> *</span>}</label>
      <Tag {...props} id={id} name={name} aria-invalid={error ? "true" : undefined} aria-describedby={[hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined} className={`field ${error ? "!border-rose-600" : ""}`} />
      {hint && <p id={`${id}-hint`} className="mt-2 text-sm leading-relaxed text-ink-soft">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-rose-700">{error}</p>}
    </div>
  );
}

export default function CheckoutPage() {
  const { bucket, hydrated, totalItems, setIsBucketOpen } = useBucket();
  const [details, setDetails] = useState(initialDetails);
  const [errors, setErrors] = useState({});
  const minimumDate = useSyncExternalStore(subscribeToCalendarChange, getMinimumDate, getServerMinimumDate);
  const [prepared, setPrepared] = useState(null);

  const onChange = (event) => {
    const { name, value } = event.target;
    setDetails((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined, ...(name === "fulfilment" && value === "pickup" ? { address: undefined } : {}) }));
    setPrepared(null);
  };

  const submit = (event) => {
    event.preventDefault();
    if (!bucket.length) return;
    const safe = {
      fullName: cleanText(details.fullName, 100), phone: cleanText(details.phone, 30),
      date: details.date, fulfilment: details.fulfilment === "pickup" ? "pickup" : "delivery",
      address: cleanText(details.address, 300), notes: cleanText(details.notes, 500),
    };
    const nextErrors = {};
    if (safe.fullName.length < 2) nextErrors.fullName = "Please enter your name.";
    if (!validPhone(safe.phone)) nextErrors.phone = "Please enter a valid phone number, including your area or country code.";
    if (!validDateOnOrAfter(safe.date, localDateAfter())) nextErrors.date = "Please choose today or a future date. Availability will be confirmed.";
    if (safe.fulfilment === "delivery" && safe.address.length < 8) nextErrors.address = "Please add your street address and area so we can check delivery.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(`order-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }
    const url = whatsappLink(buildOrderMessage(bucket, safe));
    setPrepared({ url, signature: JSON.stringify({ bucket, details }) });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!hydrated) return <section className="shell py-24"><p role="status" className="text-ink-soft">Getting your bag ready…</p></section>;

  if (!bucket.length) return (
    <section className="shell flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <span className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-lilac-pale text-plum"><ShoppingBag size={32} strokeWidth={1.3} aria-hidden="true" /></span>
      <p className="eyebrow mb-3 text-plum">Your homemade favourites</p>
      <h1 className="title">Let’s fill your bakery bag.</h1>
      <p className="mb-8 mt-5 max-w-md leading-relaxed text-ink-soft">Cakes, chicken bread, nuggets, fries or brownies. Pick something you love, and we’ll take it from there.</p>
      <Link href="/menu" className="btn btn-primary">Explore the menu</Link>
    </section>
  );

  const showPrepared = prepared?.signature === JSON.stringify({ bucket, details });
  return (
    <div className="shell py-10 sm:py-16">
      <Link href="/menu" className="text-sm font-medium text-plum underline underline-offset-4">Back to the menu</Link>
      <header className="mb-10 mt-8 max-w-2xl">
        <p className="eyebrow mb-3 text-plum">From our home to yours</p>
        <h1 className="title">Make it your order.</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">A few details help us get everything just right. We’ll talk through the final details with you on WhatsApp.</p>
      </header>

      <form noValidate onSubmit={submit} className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-12">
        <div className="space-y-6">
          <section aria-labelledby="contact-heading" className="rounded-2xl border border-plum/10 bg-white p-6 sm:p-8">
            <h2 id="contact-heading" className="mb-2 font-serif text-2xl">Who are we baking for?</h2>
            <p className="mb-6 text-sm text-ink-soft">Fields marked * are required.</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="fullName" label="Your name" required autoComplete="name" maxLength={100} value={details.fullName} onChange={onChange} error={errors.fullName} placeholder="Your full name" />
              <Field name="phone" label="Phone number" type="tel" required autoComplete="tel" inputMode="tel" maxLength={30} value={details.phone} onChange={onChange} error={errors.phone} placeholder="03XX XXXXXXX" />
            </div>
          </section>

          <section aria-labelledby="when-heading" className="rounded-2xl border border-plum/10 bg-white p-6 sm:p-8">
            <h2 id="when-heading" className="mb-6 font-serif text-2xl">When and where?</h2>
            <Field name="date" label="Preferred date" type="date" required min={minimumDate || undefined} value={details.date} onChange={onChange} error={errors.date} hint="This is your preferred date. We’ll confirm availability and timing on WhatsApp." />
            <fieldset className="mt-6">
              <legend className="label">How would you like your order?</legend>
              <div className="grid gap-3 min-[380px]:grid-cols-2">
                {[{ value: "delivery", label: "Delivery request", icon: MapPin }, { value: "pickup", label: "Pickup request", icon: ShoppingBag }].map(({ value, label, icon: Icon }) => (
                  <label key={value} className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium transition-colors ${details.fulfilment === value ? "border-plum bg-lilac-mist text-plum" : "border-plum/15 text-ink-soft hover:border-plum/40"}`}>
                    <input type="radio" name="fulfilment" value={value} checked={details.fulfilment === value} onChange={onChange} className="h-4 w-4 shrink-0 accent-plum" />
                    <Icon size={17} className="hidden shrink-0 sm:block" aria-hidden="true" />{label}
                  </label>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">Delivery availability and fees, or pickup arrangements, will be confirmed with you.</p>
            </fieldset>
            {details.fulfilment === "delivery" && <div className="mt-6"><Field name="address" label="Delivery address and area" multiline rows={3} required autoComplete="street-address" maxLength={300} value={details.address} onChange={onChange} error={errors.address} placeholder="House or apartment, street, area and city" /></div>}
          </section>

          <section aria-labelledby="notes-heading" className="rounded-2xl border border-plum/10 bg-white p-6 sm:p-8">
            <h2 id="notes-heading" className="mb-5 font-serif text-2xl">The little details.</h2>
            <Field name="notes" label="Portion sizes, allergies or a special note" multiline rows={4} maxLength={500} value={details.notes} onChange={onChange} placeholder="Tell us the sizes you need, a cake message, or anything else we should know." hint="Please mention any allergies before confirming your order. We’ll discuss what we can accommodate." />
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">Planning a detailed cake design? <Link href="/custom-order" className="font-medium text-plum underline underline-offset-4">Use our custom cake request.</Link></p>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-2xl border border-plum/10 bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-plum/10 px-6 py-5 sm:px-8">
              <h2 className="font-serif text-2xl">Your lovely selection</h2>
              <button type="button" onClick={() => setIsBucketOpen(true)} className="min-h-11 text-sm font-medium text-plum underline underline-offset-4">Edit bag</button>
            </div>
            <div className="px-6 py-6 sm:px-8">
              <ul className="space-y-5">
                {bucket.map(({ id, product, quantity, notes }) => (
                  <li key={id} className="flex items-start gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-cream"><ProductImage src={product.image} alt={product.name} sizes="64px" /></div>
                    <div className="min-w-0 flex-1 py-1"><h3 className="font-medium">{product.name}</h3><p className="mt-1 text-sm text-ink-soft">Quantity: {quantity}</p>{notes && <p className="mt-2 break-words text-sm leading-relaxed text-ink-soft">{notes}</p>}</div>
                  </li>
                ))}
              </ul>
              <div className="mb-6 mt-6 space-y-3 border-t border-plum/10 pt-5 text-sm">
                <div className="flex justify-between"><span className="text-ink-soft">Items selected</span><span className="font-medium">{totalItems}</span></div>
                <div className="flex justify-between gap-4"><span className="text-ink-soft">Your total</span><span className="text-right font-medium text-plum">Confirmed on WhatsApp</span></div>
              </div>
              {Object.values(errors).some(Boolean) && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">Please check the highlighted details before continuing.</p>}
              <button type="submit" className="btn btn-primary w-full"><MessageCircle size={19} aria-hidden="true" />Continue on WhatsApp</button>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">WhatsApp opens with your request ready to send. Your order is confirmed only after we agree the details, total and payment with you.</p>
              {showPrepared && <div role="status" className="mt-5 rounded-xl border border-plum/15 bg-lilac-mist p-4 text-sm leading-relaxed"><p className="mb-2 flex items-center gap-2 font-medium text-plum"><Check size={17} aria-hidden="true" />Your request is ready to send.</p><p>Press Send in WhatsApp to share it with us. If a new tab didn’t open, <a href={prepared.url} target="_blank" rel="noopener noreferrer" className="font-medium text-plum underline underline-offset-4">open WhatsApp here.</a></p></div>}
            </div>
            <p className="flex items-center justify-center gap-2 bg-cream px-5 py-4 text-sm text-plum"><Heart size={16} strokeWidth={1.5} aria-hidden="true" />Made at home. Shared with love.</p>
          </div>
        </aside>
      </form>
    </div>
  );
}
