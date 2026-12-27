"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import { formatPrice } from "@/lib/site";
import { PRODUCTS } from "@/data/data";

const ITEMS = ["cake-01", "cookie-01", "cup-01", "drink-01"].map((id) =>
  PRODUCTS.find((p) => p.id === id)
);

// Each sheet keeps its own tint wherever it sits in the fan
const TINTS = [
  "from-[#C09CD8] to-[#E0CDED]",
  "from-[#D6BEE6] to-[#EFE4F6]",
  "from-[#A97FC6] to-[#D3B9E4]",
  "from-[#EADDF3] to-[#FAF3EF]",
];

// Position of the front sheet and the three tucked behind it (percent of the fan)
const SLOTS = [
  { left: 0, width: 41, top: 0, pad: "12%" },
  { left: 34, width: 29, top: 6, pad: "34%" },
  { left: 55.5, width: 25, top: 12, pad: "36%" },
  { left: 74, width: 26, top: 18, pad: "36%" },
];

const IMAGE_FIT = {
  cakes: "w-[82%]",
  cookies: "w-[88%]",
  cups: "w-[56%]",
  drinks: "w-[31%]",
};

function AddButton({ product, tabIndex }) {
  const { addToBucket } = useBucket();
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      tabIndex={tabIndex}
      onClick={() => {
        addToBucket(product, 1);
        setAdded(true);
        setTimeout(() => setAdded(false), 1400);
      }}
      className="btn btn-primary !min-h-[46px] !px-5 lg:!px-6"
    >
      {added ? "Added" : "Add to Bucket"}
      {added ? <Check className="h-4 w-4" strokeWidth={1.5} /> : <Plus className="h-4 w-4" strokeWidth={1.5} />}
    </button>
  );
}

const Count = ({ n }) => (
  <p className="text-[15px] text-ink">
    0{n} <span className="font-light">/ 0{ITEMS.length}</span>
  </p>
);

export default function SignatureCollection() {
  const [active, setActive] = useState(0);
  const step = (d) => setActive((a) => (a + d + ITEMS.length) % ITEMS.length);

  return (
    <>
      {/* Fan of folded sheets: tablet and up */}
      <div className="relative hidden h-[640px] md:block lg:h-[700px]" role="group" aria-label="Signature collection">
        {ITEMS.map((product, i) => {
          const slotIndex = (i - active + ITEMS.length) % ITEMS.length;
          const slot = SLOTS[slotIndex];
          const front = slotIndex === 0;
          return (
            <article
              key={product.id}
              className="group absolute bottom-0 transition-all duration-1000 ease-fold"
              style={{ left: `${slot.left}%`, width: `${slot.width}%`, top: `${slot.top}%`, zIndex: 10 - slotIndex }}
            >
              <div
                className={`relative h-full overflow-hidden bg-gradient-to-b shadow-[14px_10px_36px_-16px_rgba(40,6,56,0.55)] ${TINTS[i]}`}
                style={{ borderRadius: "46% 3.5rem 46% 1.5rem / 17% 3.5rem 15% 1.5rem" }}
              >
                <div
                  className="relative z-10 pr-5 pt-[96px] transition-[padding] duration-1000 ease-fold"
                  style={{ paddingLeft: slot.pad }}
                >
                  <Count n={i + 1} />
                  <h3
                    className={`mt-4 leading-[1.08] tracking-[-0.02em] transition-[font-size] duration-700 ease-fold ${
                      front ? "text-[2.1rem] lg:text-[2.6rem]" : "text-xl lg:text-[1.6rem]"
                    }`}
                  >
                    {product.name}
                  </h3>
                  <div
                    inert={!front}
                    className={`transition-opacity duration-500 ${front ? "opacity-100 delay-300" : "pointer-events-none absolute opacity-0"}`}
                  >
                    <p className="mt-3 hidden max-w-[19rem] text-[15px] leading-relaxed text-ink/80 lg:line-clamp-2">
                      {product.description}
                    </p>
                    <div className="mt-5 flex items-center gap-4 lg:gap-5">
                      <AddButton product={product} />
                      <span className="text-xl">{formatPrice(product.price)}</span>
                    </div>
                  </div>
                </div>
                <Image
                  src={product.cutout.src}
                  alt={product.name}
                  width={product.cutout.width}
                  height={product.cutout.height}
                  sizes="480px"
                  className={`absolute bottom-5 right-[6%] h-auto max-h-[46%] object-contain object-bottom drop-shadow-[0_18px_16px_rgba(40,6,56,0.35)] transition-transform duration-1000 ease-fold group-hover:scale-[1.03] ${
                    front ? IMAGE_FIT[product.category] : "w-[62%]"
                  }`}
                />
              </div>
              {!front && (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show ${product.name}`}
                  className="absolute inset-0 rounded-[3rem]"
                />
              )}
            </article>
          );
        })}

        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous treat"
          className="absolute -left-4 top-[52%] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-cream text-plum shadow-paper transition-colors duration-300 hover:bg-lilac-pale"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next treat"
          className="absolute -right-4 top-[52%] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-plum text-cream shadow-paper transition-colors duration-300 hover:bg-plum-deep"
        >
          <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Swipe row: phones */}
      <div className="hide-scrollbar -mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[15vw] pb-6 md:hidden">
        {ITEMS.map((product, i) => (
          <article
            key={product.id}
            className={`relative h-[460px] w-[70vw] max-w-[300px] shrink-0 snap-center overflow-hidden bg-gradient-to-b ${TINTS[i]}`}
            style={{ borderRadius: "46% 2.5rem 46% 1.25rem / 16% 2.5rem 14% 1.25rem" }}
          >
            <div className="px-5 pt-14">
              <Count n={i + 1} />
              <h3 className="mt-3 text-[1.9rem] leading-[1.08] tracking-[-0.02em]">{product.name}</h3>
              <div className="mt-5 flex items-center justify-center gap-4">
                <AddButton product={product} />
                <span className="text-lg">{formatPrice(product.price)}</span>
              </div>
            </div>
            <Image
              src={product.cutout.src}
              alt={product.name}
              width={product.cutout.width}
              height={product.cutout.height}
              sizes="60vw"
              className="absolute inset-x-0 bottom-4 mx-auto h-auto max-h-[46%] w-[80%] object-contain object-bottom drop-shadow-[0_18px_16px_rgba(40,6,56,0.35)]"
            />
          </article>
        ))}
      </div>
    </>
  );
}
