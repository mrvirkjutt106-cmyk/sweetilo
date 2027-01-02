"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CakeSlice, CalendarDays, Heart, MessageCircle, Check, ImageIcon } from "lucide-react";
import ProductImage from "@/components/ui/ProductImage";
import { PRODUCTS } from "@/data/data";
import { whatsappLink } from "@/lib/site";
import { buildCakeMessage, cleanText, localDateAfter, subscribeToCalendarChange, validDateOnOrAfter, validPhone } from "@/lib/order";

const cake = PRODUCTS.find((product) => product.category === "cakes");
const getMinimumDate = () => localDateAfter(3);
const getServerMinimumDate = () => "";

const initialDetails = {
  fullName: "", phone: "", date: "", servings: "", occasion: "", flavor: "",
  design: "", cakeMessage: "", fulfilment: "delivery", address: "", notes: "",
};

function Field({ name, label, error, hint, multiline = false, ...props }) {
  const Tag = multiline ? "textarea" : "input";
  const id = `cake-${name}`;
  return (
    <div>
      <label htmlFor={id} className="label">{label}{props.required && <span aria-hidden="true" className="text-plum"> *</span>}</label>
      <Tag {...props} id={id} name={name} aria-invalid={error ? "true" : undefined} aria-describedby={[hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined} className={`field ${error ? "!border-rose-600" : ""}`} />
      {hint && <p id={`${id}-hint`} className="mt-2 text-sm leading-relaxed text-ink-soft">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-rose-700">{error}</p>}
    </div>
  );
}

export default function CustomOrderPage() {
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
    const safe = {
      fullName: cleanText(details.fullName, 100), phone: cleanText(details.phone, 30), date: details.date,
      servings: Number(details.servings), occasion: cleanText(details.occasion, 100), flavor: cleanText(details.flavor, 150),
      design: cleanText(details.design, 700), cakeMessage: cleanText(details.cakeMessage, 150),
      fulfilment: details.fulfilment === "pickup" ? "pickup" : "delivery",
      address: cleanText(details.address, 300), notes: cleanText(details.notes, 400),
    };
    const nextErrors = {};
    if (safe.fullName.length < 2) nextErrors.fullName = "Please enter your name.";
    if (!validPhone(safe.phone)) nextErrors.phone = "Please enter a valid phone number, including your area or country code.";
    if (!validDateOnOrAfter(safe.date, localDateAfter(3))) nextErrors.date = "Please allow at least 3 days for a custom cake.";
    if (!Number.isInteger(safe.servings) || safe.servings < 1 || safe.servings > 500) nextErrors.servings = "Please enter an approximate number of servings between 1 and 500.";
    if (safe.design.length < 5) nextErrors.design = "Tell us a little about the cake you have in mind.";
    if (safe.fulfilment === "delivery" && safe.address.length < 8) nextErrors.address = "Please add your street address and area so we can check delivery.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(`cake-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }
    const url = whatsappLink(buildCakeMessage(safe));
    setPrepared(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section className="border-b border-plum/10 bg-lilac-mist">
        <div className="shell grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Link href="/menu" className="text-sm font-medium text-plum underline underline-offset-4">Back to the menu</Link>
            <p className="eyebrow mb-4 mt-8 text-plum">Your moment. Your cake.</p>
            <h1 className="title">Something made just for you.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">A birthday wish, a little milestone, or a just-because celebration. Tell us your idea and let’s make it personal.</p>
            <div className="mt-7 flex items-start gap-3 text-sm leading-relaxed text-plum"><CalendarDays size={20} className="mt-0.5 shrink-0" aria-hidden="true" /><p>Please allow at least <strong className="font-semibold">3 days’ notice</strong> for custom cakes. Design, price and availability are confirmed together on WhatsApp.</p></div>
          </div>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-[2rem] bg-cream"><ProductImage src={cake.image} alt="A handcrafted celebration cake" sizes="(max-width: 1024px) 90vw, 480px" /></div>
        </div>
      </section>

      <section className="shell py-12 sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
          <form noValidate onSubmit={submit} className="space-y-6">
            <div className="mb-2"><h2 className="font-serif text-3xl">Tell us what you’re dreaming of.</h2><p className="mt-3 text-sm text-ink-soft">Fields marked * are required. Nothing is booked until we confirm it with you.</p></div>
            <section aria-labelledby="cake-contact-heading" className="rounded-2xl border border-plum/10 bg-white p-6 sm:p-8">
              <h3 id="cake-contact-heading" className="mb-6 font-serif text-2xl">Let’s get acquainted.</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="fullName" label="Your name" required autoComplete="name" maxLength={100} value={details.fullName} onChange={onChange} error={errors.fullName} placeholder="Your full name" />
                <Field name="phone" label="Phone number" type="tel" required inputMode="tel" autoComplete="tel" maxLength={30} value={details.phone} onChange={onChange} error={errors.phone} placeholder="03XX XXXXXXX" />
                <Field name="date" label="Celebration date" type="date" required min={minimumDate || undefined} value={details.date} onChange={onChange} error={errors.date} hint="At least 3 days from today." />
                <Field name="servings" label="Approximate servings" type="number" required min="1" max="500" step="1" inputMode="numeric" value={details.servings} onChange={onChange} error={errors.servings} placeholder="How many people?" />
              </div>
            </section>

            <section aria-labelledby="cake-idea-heading" className="rounded-2xl border border-plum/10 bg-white p-6 sm:p-8">
              <h3 id="cake-idea-heading" className="mb-6 font-serif text-2xl">Your cake, your way.</h3>
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field name="occasion" label="The occasion (optional)" maxLength={100} value={details.occasion} onChange={onChange} placeholder="Birthday, anniversary, just because…" />
                  <Field name="flavor" label="Preferred flavor (optional)" maxLength={150} value={details.flavor} onChange={onChange} placeholder="Tell us the flavor you have in mind" />
                </div>
                <Field name="design" label="Describe your cake idea" multiline rows={4} required maxLength={700} value={details.design} onChange={onChange} error={errors.design} placeholder="The colours, style, theme or little details you love…" />
                <Field name="cakeMessage" label="Message on the cake (optional)" maxLength={150} value={details.cakeMessage} onChange={onChange} placeholder="The words you’d like us to include" />
                <p className="flex items-start gap-3 rounded-xl bg-cream p-4 text-sm leading-relaxed text-ink-soft"><ImageIcon size={19} className="mt-0.5 shrink-0 text-plum" aria-hidden="true" />Have a photo for inspiration? You can attach it directly in WhatsApp when we continue the conversation.</p>
              </div>
            </section>

            <section aria-labelledby="cake-collection-heading" className="rounded-2xl border border-plum/10 bg-white p-6 sm:p-8">
              <h3 id="cake-collection-heading" className="mb-6 font-serif text-2xl">The finishing details.</h3>
              <fieldset>
                <legend className="label">Your preference</legend>
                <div className="grid gap-3 min-[380px]:grid-cols-2">
                  {[{ value: "delivery", label: "Delivery request" }, { value: "pickup", label: "Pickup request" }].map(({ value, label }) => (
                    <label key={value} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-medium ${details.fulfilment === value ? "border-plum bg-lilac-mist text-plum" : "border-plum/15 text-ink-soft"}`}>
                      <input type="radio" name="fulfilment" value={value} checked={details.fulfilment === value} onChange={onChange} className="h-4 w-4 shrink-0 accent-plum" />{label}
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">We’ll confirm delivery availability and fees, or pickup arrangements, with you.</p>
              </fieldset>
              <div className="mt-6 space-y-5">
                {details.fulfilment === "delivery" && <Field name="address" label="Delivery address and area" multiline rows={3} required autoComplete="street-address" maxLength={300} value={details.address} onChange={onChange} error={errors.address} placeholder="House or apartment, street, area and city" />}
                <Field name="notes" label="Allergies or anything else? (optional)" multiline rows={3} maxLength={400} value={details.notes} onChange={onChange} placeholder="Please share any allergies, dietary requirements or other preferences." hint="We’ll discuss any dietary requirements before confirming what we can make." />
              </div>
            </section>

            <div className="rounded-2xl border border-plum/10 bg-white p-6 sm:p-8">
              {Object.values(errors).some(Boolean) && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">Please check the highlighted details before continuing.</p>}
              <button type="submit" className="btn btn-primary w-full sm:w-auto"><MessageCircle size={19} aria-hidden="true" />Continue on WhatsApp</button>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">Your cake request opens in WhatsApp, ready for you to send. We’ll agree the design, final price and payment details with you before confirming your order.</p>
              {prepared && <div role="status" className="mt-5 rounded-xl border border-plum/15 bg-lilac-mist p-4 text-sm leading-relaxed"><p className="mb-2 flex items-center gap-2 font-medium text-plum"><Check size={17} aria-hidden="true" />Your cake idea is ready to share.</p><p>Press Send in WhatsApp and add any inspiration photos there. If a new tab didn’t open, <a href={prepared} target="_blank" rel="noopener noreferrer" className="font-medium text-plum underline underline-offset-4">open WhatsApp here.</a></p></div>}
            </div>
          </form>

          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-[2rem] bg-plum p-8 text-cream sm:p-10">
              <Heart size={32} strokeWidth={1.2} className="mb-6 text-lilac" aria-hidden="true" />
              <h2 className="font-serif text-3xl leading-tight">A homemade cake. A very personal touch.</h2>
              <p className="mt-5 leading-relaxed text-lilac-pale">From your first idea to the last little detail, you’ll talk directly with the people making your cake.</p>
              <ul className="mt-8 space-y-6">
                {[{ icon: MessageCircle, title: "Share your idea", text: "Tell us about your occasion and the cake you have in mind." }, { icon: CakeSlice, title: "Make it yours", text: "We’ll discuss the design, size, flavor and a quote with you." }, { icon: Heart, title: "Look forward to it", text: "Once the details and payment are agreed, we confirm your order." }].map(({ icon: Icon, title, text }) => <li key={title} className="flex items-start gap-4"><Icon size={21} className="mt-1 shrink-0 text-lilac" strokeWidth={1.4} aria-hidden="true" /><div><h3 className="font-medium text-white">{title}</h3><p className="mt-1 text-sm leading-relaxed text-lilac-pale">{text}</p></div></li>)}
              </ul>
            </div>
            <p className="px-3 text-sm leading-relaxed text-ink-soft">Just looking for something delicious? <Link href="/menu" className="font-medium text-plum underline underline-offset-4">Explore our homemade menu.</Link></p>
          </aside>
        </div>
      </section>
    </>
  );
}
