"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import { FALLBACK_IMAGE } from "@/lib/site";


export default function BucketSidebar() {
  const {
    bucket,
    isBucketOpen,
    setIsBucketOpen,
    removeFromBucket,
    updateQuantity,
    totalItems,
  } = useBucket();

  // Hold the page still behind the drawer, and let Escape close it
  useEffect(() => {
    if (!isBucketOpen) return;
    window.lenis?.stop();
    const onKey = (e) => e.key === "Escape" && setIsBucketOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [isBucketOpen, setIsBucketOpen]);

  return (
    <AnimatePresence>
      {isBucketOpen && (
        <div className="fixed inset-0 z-[70] overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBucketOpen(false)}
            className="absolute inset-0 bg-ink/50 transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-screen max-w-md bg-white shadow-paper flex flex-col "
            >
              {/* Header */}
              <div className="p-6 border-b border-plum/15 flex items-center justify-between bg-lilac-mist">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-plum text-white flex items-center justify-center ">
                    <ShoppingBag className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-medium text-ink">
                      Bakery Bucket
                    </h2>
                    <p className="text-sm text-ink-soft font-medium">
                      {totalItems} {totalItems === 1 ? "creation" : "creations"} selected
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsBucketOpen(false)}
                  className="p-2 rounded-full text-ink-soft hover:text-plum hover:bg-white/80 transition-colors"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Express Delivery Badge */}
              <div className="bg-lilac-mist border-b border-plum/15 px-6 py-2.5 flex items-center gap-2 text-sm text-plum font-medium">
                <Truck className="w-4 h-4 text-plum flex-shrink-0" />
                <span>Express Chilled Delivery Across Lahore • Fresh Daily</span>
              </div>

              {/* Items List */}
              <div data-lenis-prevent className="flex-1 overflow-y-auto p-6 space-y-4">
                {bucket.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-20 h-20 rounded-full bg-lilac-pale border border-plum/15 flex items-center justify-center mb-4 text-plum ">
                      <ShoppingBag className="w-9 h-9" />
                    </div>
                    <h3 className="text-lg font-medium text-ink mb-1">
                      Your bucket is empty
                    </h3>
                    <p className="text-sm text-ink-soft max-w-xs mb-6">
                      Add our Belgian Noir Ganache, Tres Leches tubs, or molten NYC cookies to your bucket.
                    </p>
                    <button
                      onClick={() => setIsBucketOpen(false)}
                      className="btn btn-primary"
                    >
                      Browse Delights
                    </button>
                  </div>
                ) : (
                  bucket.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 p-3.5 rounded-2xl border border-plum/15 bg-lilac-mist hover:bg-white hover:border-plum/15 transition-all "
                    >
                      <div className="relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-lilac-mist ">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-sm font-medium text-ink leading-tight">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => removeFromBucket(item.product.id)}
                              className="text-ink-soft hover:text-rose-700 transition-colors p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-sm text-ink-soft mt-0.5">
                            {item.product.weight || item.product.categoryName} • Fresh Baked
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity selector */}
                          <div className="flex items-center border border-plum/15 rounded-2xl bg-white px-1.5 py-0.5 ">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                              aria-label="Decrease quantity" className="w-8 h-8 flex items-center justify-center text-ink-soft hover:text-plum"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-medium text-ink">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
                              aria-label="Increase quantity" className="w-8 h-8 flex items-center justify-center text-ink-soft hover:text-plum"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-medium text-plum flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-plum" />
                            Handcrafted
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Checkout CTA */}
              {bucket.length > 0 && (
                <div className="p-6 border-t border-plum/15 bg-lilac-mist space-y-4">
                  <div className="space-y-1.5 text-sm text-ink-soft">
                    <div className="flex justify-between">
                      <span>Total Selected</span>
                      <strong className="text-ink font-medium">
                        {totalItems} {totalItems === 1 ? "Item" : "Items"}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Packaging</span>
                      <span className="text-plum font-medium">
                        Bespoke Insulated Box
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dispatch</span>
                      <span className="text-plum font-medium">
                        Priority Same-Day
                      </span>
                    </div>
                  </div>

                  {/* Checkout CTA */}
                  <Link
                    href="/checkout"
                    onClick={() => setIsBucketOpen(false)}
                    className="btn btn-primary w-full"
                  >
                    <span>Proceed to Order Details</span>
                    <ArrowRight className="w-4 h-4 text-lilac" />
                  </Link>

                  <div className="flex items-center justify-center gap-1.5 text-sm text-ink-soft font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-plum" />
                    <span>COTHM Certified Quality Guarantee</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
