"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { formatPrice, whatsappLink } from "@/lib/site";

const GLAZE_PRESETS = [
  { id: "royal-purple", name: "Royal Sweetilo Ganache", hex: "#500870", desc: "COTHM Signature Belgian Couverture infused with lavender bloom" },
  { id: "cloud-lavender", name: "Cloud9 Lavender Dream", hex: "#9333ea", desc: "Velvety French buttercream with natural violet syrup" },
  { id: "noir-chocolate", name: "Belgian Noir Truffle", hex: "#22102e", desc: "70% Dark Callebaut ganache with silk mirror gloss" },
  { id: "rose-raspberry", name: "Rose Quartz Berry", hex: "#db2777", desc: "Tart raspberry coulis reduction with edible rose petal notes" },
  { id: "gold-honeycomb", name: "Honeycomb Amber Gold", hex: "#d97706", desc: "Raw wild honeycomb caramel and Madagascar vanilla" },
];

const TIERS = [
  { id: "1", label: "1 Tier (1.5 lbs)", desc: "Serves 6–8 people", basePrice: 3200 },
  { id: "2", label: "2 Tiers (3 lbs)", desc: "Celebration • Serves 12–16", basePrice: 5800 },
  { id: "3", label: "3 Tiers (5 lbs)", desc: "Grand Gala • Serves 24+", basePrice: 8900 },
];

export default function CakeStudio() {
  const [selectedGlaze, setSelectedGlaze] = useState(GLAZE_PRESETS[0]);
  const [tierCount, setTierCount] = useState("2");
  const [hasGoldPearls, setHasGoldPearls] = useState(true);
  const [hasBerries, setHasBerries] = useState(true);

  // Calculate dynamic price
  const totalPrice = useMemo(() => {
    const tier = TIERS.find((t) => t.id === tierCount) || TIERS[1];
    let price = tier.basePrice;
    if (hasGoldPearls) price += 350;
    if (hasBerries) price += 450;
    return price;
  }, [tierCount, hasGoldPearls, hasBerries]);

  // Construct WhatsApp order link
  const whatsappUrl = useMemo(() => {
    const tier = TIERS.find((t) => t.id === tierCount) || TIERS[1];
    const toppings = [
      hasGoldPearls ? "24k Gold Pearls" : null,
      hasBerries ? "Fresh Berries" : null,
      "Buttercream Rosettes",
    ].filter(Boolean).join(", ");

    const message = `Hi Sweetilo! 🎂 I designed a custom cake on your website:
• Tier: ${tier.label}
• Glaze: ${selectedGlaze.name}
• Toppings: ${toppings}
• Estimated Total: ${formatPrice(totalPrice)}

Could you confirm availability for delivery?`;

    return whatsappLink(message);
  }, [selectedGlaze, tierCount, hasGoldPearls, hasBerries, totalPrice]);

  const tier = TIERS.find((t) => t.id === tierCount);

  const optionClass = (selected) =>
    `rounded-2xl border px-3 py-3 text-center transition-colors duration-300 ${
      selected ? "border-lilac-pale bg-lilac-pale text-plum" : "border-cream/35 text-cream hover:border-cream"
    }`;

  return (
    <section id="cake-studio" className="bg-plum text-cream">
      <div className="shell grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="order-2 lg:order-1">
          <div
            className="relative mx-auto aspect-square w-full max-w-[540px] overflow-hidden bg-gradient-to-b from-lilac to-lilac-pale"
            style={{ borderRadius: "46% 3.5rem 46% 1.75rem / 18% 3.5rem 16% 1.75rem" }}
          >
            <Image
              src="/cutouts/ganache.webp"
              alt="Chocolate ganache drip cake topped with piped rosettes on a wooden stand"
              fill
              sizes="(min-width: 1024px) 540px, 90vw"
              className="object-contain p-[9%] drop-shadow-[0_24px_28px_rgba(40,6,56,0.35)]"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow text-lilac-light">Order</p>
          <h2 className="title mt-2">
            Design <em>Your</em> Cake
          </h2>
          <p className="mt-4 max-w-md max-sm:mx-auto text-base leading-relaxed text-lilac-pale sm:text-[17px]">
            Choose a glaze, a size and the finishing touches, then send it straight to our baker on
            WhatsApp.
          </p>

          <fieldset className="mt-8">
            <legend className="text-[15px] max-sm:mx-auto">Glaze</legend>
            <div className="mt-3 flex flex-wrap gap-3 max-sm:justify-center">
              {GLAZE_PRESETS.map((g) => {
                const selected = selectedGlaze.id === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGlaze(g)}
                    aria-label={g.name}
                    aria-pressed={selected}
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-[border-color,transform] duration-300 ${
                      selected ? "scale-110 border-cream" : "border-cream/40 hover:border-cream"
                    }`}
                    style={{ backgroundColor: g.hex }}
                  >
                    {selected && <Check className="h-5 w-5 text-white" strokeWidth={2} />}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-lilac-pale">
              <span className="font-medium text-cream">{selectedGlaze.name}.</span> {selectedGlaze.desc}
            </p>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-[15px] max-sm:mx-auto">Cake size</legend>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {TIERS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTierCount(option.id)}
                  aria-pressed={tierCount === option.id}
                  className={optionClass(tierCount === option.id)}
                >
                  <span className="block text-sm font-medium sm:text-[15px]">{option.label.split(" (")[0]}</span>
                  <span className="mt-0.5 block text-sm">{formatPrice(option.basePrice)}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-lilac-pale">{`${tier.label} • ${tier.desc}`}</p>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-[15px] max-sm:mx-auto">Finishing touches</legend>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                aria-pressed={hasGoldPearls}
                onClick={() => setHasGoldPearls(!hasGoldPearls)}
                className={optionClass(hasGoldPearls)}
              >
                <span className="block text-sm font-medium sm:text-[15px]">24k gold pearls</span>
                <span className="text-sm">+ ₨350</span>
              </button>
              <button
                type="button"
                aria-pressed={hasBerries}
                onClick={() => setHasBerries(!hasBerries)}
                className={optionClass(hasBerries)}
              >
                <span className="block text-sm font-medium sm:text-[15px]">Fresh berries</span>
                <span className="text-sm">+ ₨450</span>
              </button>
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5 max-sm:justify-center border-t border-cream/25 pt-7">
            <p>
              <span className="block text-sm text-lilac-pale">Estimated total</span>
              <span className="text-3xl tracking-[-0.02em]">{formatPrice(totalPrice)}</span>
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Order this cake <ArrowRight className="arrow h-5 w-5" strokeWidth={1.5} />
            </a>
            <Link href="/custom-order" className="text-link">
              Something else in mind?
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
