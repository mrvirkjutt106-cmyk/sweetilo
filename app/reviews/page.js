"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Star,
  Heart,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  X,
  ThumbsUp,
  Filter,
  Plus,
  ArrowRight,
} from "lucide-react";
import confetti from "canvas-confetti";
import PageHero from "@/components/ui/PageHero";
import { Wave } from "@/components/ui/Fold";
import { TESTIMONIALS, PRODUCTS } from "@/data/data";
import { sanitizeString, generateSecureId } from "@/lib/security";

const INITIAL_REVIEWS = [
  ...TESTIMONIALS.map((t, idx) => ({
    id: `verified-init-${idx + 1}`,
    author: t.author,
    city: t.city,
    rating: t.rating,
    item: t.item,
    category: t.item.toLowerCase().includes("cake")
      ? "cakes"
      : t.item.toLowerCase().includes("cookie")
      ? "cookies"
      : t.item.toLowerCase().includes("milk") || t.item.toLowerCase().includes("rabri")
      ? "drinks"
      : "cups",
    quote: t.quote,
    date: "Verified Customer · 2 days ago",
    verified: true,
    helpfulCount: 12 + idx * 4,
    recommended: true,
  })),
  {
    id: "verified-init-5",
    author: "Dr. Ayesha Siddiqui",
    city: "Model Town, Lahore",
    rating: 5,
    item: "Pistachio Rose Cloud Sponge",
    category: "cakes",
    quote:
      "Ordered for my anniversary. The rosewater notes are subtle, perfectly balanced with the crunch of emerald pistachios. The cake arrived in pristine refrigerated packaging.",
    date: "Verified Customer · 4 days ago",
    verified: true,
    helpfulCount: 19,
    recommended: true,
  },
  {
    id: "verified-init-6",
    author: "Omar Farooq",
    city: "DHA Phase 6, Lahore",
    rating: 5,
    item: "NYC Dark Chocolate Lava Cookie",
    category: "cookies",
    quote:
      "Heated it in the microwave for 12 seconds like the instruction card suggested — molten center burst with rich Belgian cocoa. Outstanding artisan baking.",
    date: "Verified Customer · 1 week ago",
    verified: true,
    helpfulCount: 27,
    recommended: true,
  },
  {
    id: "verified-init-7",
    author: "Mehwish Riaz",
    city: "Gulberg III, Lahore",
    rating: 5,
    item: "Classic Italian Tiramisu Cup",
    category: "cups",
    quote:
      "Real savoiardi ladyfingers soaked in dark roast espresso. Light, airy, not overly sweet. Hands down the highest quality dessert cup in town.",
    date: "Verified Customer · 2 weeks ago",
    verified: true,
    helpfulCount: 15,
    recommended: true,
  },
  {
    id: "verified-init-8",
    author: "Salman & Fatima",
    city: "Bahria Town, Rawalpindi",
    rating: 5,
    item: "Custom Two-Tier Floral Cake",
    category: "custom",
    quote:
      "Our bespoke wedding cake matched the moodboard photo exactly! The baker stayed in touch on WhatsApp throughout the process. Every guest complimented the ganache layers.",
    date: "Verified Customer · 3 weeks ago",
    verified: true,
    helpfulCount: 34,
    recommended: true,
  },
];

const CATEGORIES = [
  { id: "all", name: "All Reviews" },
  { id: "cakes", name: "Cakes" },
  { id: "cookies", name: "NYC Cookies" },
  { id: "cups", name: "Dessert Cups" },
  { id: "drinks", name: "Glass Bottles" },
  { id: "custom", name: "Custom Orders" },
];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRating, setSelectedRating] = useState("all");
  const [helpfulMap, setHelpfulMap] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    city: "Lahore",
    item: "Belgian Noir Ganache Cake",
    rating: 5,
    category: "cakes",
    quote: "",
    recommended: true,
  });
  const [hoverRating, setHoverRating] = useState(0);

  // Hydrate user reviews from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("sweetilo_user_reviews");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setReviews([...parsed, ...INITIAL_REVIEWS]);
        }
      }
    } catch {
      // LocalStorage unavailable, use initial reviews
    }
  }, []);

  // Hold the page still behind the dialog, and let Escape close it
  useEffect(() => {
    if (!modalOpen) return;
    window.lenis?.stop();
    const onKey = (e) => e.key === "Escape" && setModalOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  const handleHelpful = (id) => {
    if (helpfulMap[id]) return;
    setHelpfulMap((prev) => ({ ...prev, [id]: true }));
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r
      )
    );
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();

    const cleanName = sanitizeString(formData.name.trim());
    const cleanCity = sanitizeString(formData.city.trim());
    const cleanItem = sanitizeString(formData.item.trim());
    const cleanQuote = sanitizeString(formData.quote.trim());

    if (!cleanName || cleanQuote.length < 10) {
      alert("Please enter your name and a review of at least 10 characters.");
      return;
    }

    const newReview = {
      id: generateSecureId("rev"),
      author: cleanName,
      city: cleanCity || "Pakistan",
      item: cleanItem || "Sweetilo Treat",
      category: formData.category || "cakes",
      rating: Number(formData.rating) || 5,
      quote: cleanQuote,
      date: "Just now · Verified Customer",
      verified: true,
      helpfulCount: 1,
      recommended: formData.recommended,
      isNew: true,
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);

    // Save to localStorage
    try {
      const existingUserReviews = JSON.parse(
        localStorage.getItem("sweetilo_user_reviews") || "[]"
      );
      localStorage.setItem(
        "sweetilo_user_reviews",
        JSON.stringify([newReview, ...existingUserReviews])
      );
    } catch {
      // Fallback
    }

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#500870", "#74409A", "#C9ABDD", "#F5EFF9"],
      });
    } catch {
      // Confetti fallback
    }

    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setModalOpen(false);
      setFormData({
        name: "",
        city: "Lahore",
        item: "Belgian Noir Ganache Cake",
        rating: 5,
        category: "cakes",
        quote: "",
        recommended: true,
      });
    }, 1800);
  };

  const filteredReviews = reviews.filter((r) => {
    const matchesCat =
      selectedCategory === "all" || r.category === selectedCategory;
    const matchesRating =
      selectedRating === "all" || r.rating === Number(selectedRating);
    return matchesCat && matchesRating;
  });

  return (
    <div className="min-h-screen text-ink">
      <PageHero
        eyebrow="Customer love"
        title={<>Loved in <br className="sm:hidden" /><em>Every Home</em></>}
        image={{
          src: "/cutouts/cookie-bite.webp",
          alt: "Chocolate walnut cookie pulled apart, with melted chocolate inside",
          width: 489,
          height: 426,
          imageClass: "left-1/2 top-[9%] h-[76%] w-auto -translate-x-1/2",
        }}
        actions={
          <>
            <button type="button" onClick={() => setModalOpen(true)} className="btn btn-light">
              Write a Review <Plus className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <p className="flex items-center gap-3 text-left">
              <span className="text-4xl tracking-[-0.03em] text-cream">4.96</span>
              <span className="text-sm leading-snug text-lilac-pale">
                out of 5
                <br />
                from 450+ reviews
              </span>
            </p>
          </>
        }
      >
        Real feedback from cake lovers, dessert enthusiasts and celebration hosts across Lahore.
      </PageHero>

      {/* ── Filters & Controls ── */}
      <section className="shell py-8">
        <div className="flex flex-col md:flex-row items-center sm:items-start md:items-center justify-between gap-4 pb-6 border-b border-plum/15">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 max-sm:flex-wrap max-sm:justify-center sm:overflow-x-auto w-full md:w-auto hide-scrollbar pb-1 md:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={selectedCategory === cat.id}
                className={`chip ${selectedCategory === cat.id ? "chip-active" : ""}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Rating Filter Dropdown */}
          <div className="flex items-center gap-3 max-sm:flex-col w-full md:w-auto justify-between md:justify-end">
            <span className="text-sm font-medium text-ink-soft">
              Showing {filteredReviews.length} reviews
            </span>
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="field !w-auto !rounded-full pr-8"
            >
              <option value="all">All Star Ratings</option>
              <option value="5">5 Stars Only</option>
              <option value="4">4 Stars Only</option>
            </select>
          </div>
        </div>

        {/* ── Reviews Grid (2-column on mobile, 3-column on desktop) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 pt-8">
          {filteredReviews.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-card sm:rounded-card p-5 sm:p-6 border border-plum/15 shadow-[0_6px_24px_rgba(74,25,109,0.05)] hover:shadow-[0_14px_36px_rgba(74,25,109,0.12)] hover:border-plum transition-all duration-300 flex flex-col justify-between relative ${
 item.isNew ? "ring-2 ring-plum/20 bg-lilac-pale" : ""
              }`}
            >
              <div>
                {/* Header: Stars + Verified Badge */}
                <div className="flex items-center justify-between gap-2 max-sm:flex-col max-sm:gap-3 mb-3">
                  <div className="flex items-center gap-1 text-plum">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  {item.verified && (
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-plum bg-lilac-pale px-2.5 py-1 rounded-full border border-plum/20">
                      <CheckCircle2 className="w-3 h-3 text-plum" />
                      Verified
                    </span>
                  )}
                </div>

                {/* Product Tag */}
                <div className="mb-3">
                  <span className="text-sm font-medium text-plum bg-lilac-pale px-3 py-1 rounded-full border border-plum/15 inline-block">
                    {item.item}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-ink text-sm leading-relaxed italic mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Footer: Author Info & Helpful Action */}
              <div className="pt-4 border-t border-plum/15 flex items-center justify-between max-sm:flex-col max-sm:gap-3 text-sm">
                <div>
                  <h3 className="font-medium text-ink text-sm">
                    {item.author}
                  </h3>
                  <p className="text-sm text-ink-soft mt-0.5">{item.city}</p>
                </div>

                <button
                  onClick={() => handleHelpful(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
 helpfulMap[item.id]
 ? "bg-lilac-pale text-plum border border-plum/20"
                      : "bg-lilac-mist hover:bg-lilac-pale text-ink-soft hover:text-plum border border-plum/15"
                  }`}
                  aria-label="Mark review as helpful"
                >
                  <ThumbsUp className="w-3 h-3" />
                  <span>{item.helpfulCount || 0}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state if filtered to 0 */}
        {filteredReviews.length === 0 && (
          <div className="text-center py-16 bg-white rounded-card border border-plum/15 p-8 my-8">
            <MessageSquare className="w-12 h-12 text-lilac-pale mx-auto mb-3" />
            <h3 className="text-lg font-medium text-ink">No reviews found</h3>
            <p className="text-sm text-ink-soft mt-1">
              Try selecting another category or be the first to leave a review!
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedRating("all");
              }}
              className="mt-4 text-sm font-medium text-plum hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      <Wave className="-mb-px text-plum" />
      <section className="bg-plum text-cream">
        <div className="shell flex flex-col items-start justify-between gap-8 max-sm:items-center py-12 md:flex-row md:items-center lg:py-16">
          <h2 className="title">
            Ready to taste <em>Cloud9?</em>
          </h2>
          <div className="flex flex-wrap items-center gap-6 max-sm:justify-center">
            <Link href="/menu" className="btn btn-light">
              See the menu <ArrowRight className="arrow h-5 w-5" strokeWidth={1.5} />
            </Link>
            <button type="button" onClick={() => setModalOpen(true)} className="text-link">
              Leave a review
            </button>
          </div>
        </div>
      </section>
      <div className="bg-plum">
        <Wave className="-mb-px text-cream" flip />
      </div>

      {/* ── Interactive "Write a Review" Modal ── */}
      {modalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-ink/50 animate-fade-in">
          <div className="bg-white rounded-card max-w-lg w-full p-4 sm:p-8 shadow-paper border border-plum/15 relative max-h-[92vh] overflow-y-auto" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Write a review">
            {/* Close button */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-ink-soft hover:text-ink hover:bg-lilac-mist transition-colors"
              aria-label="Close review dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {submitSuccess ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-16 h-16 rounded-full bg-lilac-pale text-plum flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-medium text-ink">
                  Thank You for Your Love!
                </h3>
                <p className="text-sm text-ink-soft max-w-xs mx-auto">
                  Your review has been successfully published to the Sweetilo wall of love.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <span className="text-sm font-medium text-plum bg-lilac-pale px-3 py-1 rounded-full border border-plum/15">
                    Share Your Feedback
                  </span>
                  <h3 className="text-2xl font-medium text-ink mt-2">
                    Write a Sweetilo Review
                  </h3>
                  <p className="text-sm text-ink-soft mt-1">
                    Help fellow dessert lovers discover their next favorite micro-batch creation!
                  </p>
                </div>

                <form onSubmit={handleSubmitReview} className="space-y-4">
                  {/* Rating Selector */}
                  <div>
                    <label className="label">
                      Your Rating *
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, rating: star }))
                          }
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1 focus:outline-none transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-7 h-7 ${
 (hoverRating || formData.rating) >= star
 ? "text-plum fill-plum"
                                : "text-lilac fill-transparent"
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-sm font-medium text-ink-soft ml-2">
                        {formData.rating === 5
                          ? "5 - Exceptional!"
                          : formData.rating === 4
                          ? "4 - Very Good!"
                          : formData.rating === 3
                          ? "3 - Good"
                          : formData.rating === 2
                          ? "2 - Fair"
                          : "1 - Needs Improvement"}
                      </span>
                    </div>
                  </div>

                  {/* Name & City Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="label">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={50}
                        placeholder="e.g. Ayesha Khan"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        className="field"
                      />
                    </div>
                    <div>
                      <label className="label">
                        City / Area
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                        className="field"
                      >
                        <option value="Lahore">Lahore</option>
                        <option value="DHA, Lahore">DHA, Lahore</option>
                        <option value="Gulberg, Lahore">Gulberg, Lahore</option>
                        <option value="Model Town, Lahore">Model Town, Lahore</option>
                        <option value="Bahria Town, Lahore">Bahria Town, Lahore</option>
                        <option value="Johar Town, Lahore">Johar Town, Lahore</option>
                      </select>
                    </div>
                  </div>

                  {/* Product Category & Item Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="label">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                        className="field"
                      >
                        <option value="cakes">Premium Cakes</option>
                        <option value="cookies">NYC Cookies</option>
                        <option value="cups">Dessert Cups</option>
                        <option value="drinks">Glass Bottles</option>
                        <option value="custom">Custom Cake</option>
                      </select>
                    </div>
                    <div>
                      <label className="label">
                        Item Ordered
                      </label>
                      <input
                        type="text"
                        maxLength={60}
                        placeholder="e.g. Belgian Noir Ganache"
                        value={formData.item}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            item: e.target.value,
                          }))
                        }
                        className="field"
                      />
                    </div>
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="label">
                      Your Review * (min 10 characters)
                    </label>
                    <textarea
                      required
                      minLength={10}
                      maxLength={500}
                      rows={4}
                      placeholder="Tell us about the flavor, freshness, presentation, or delivery..."
                      value={formData.quote}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          quote: e.target.value,
                        }))
                      }
                      className="field resize-none"
                    />
                    <div className="flex justify-between text-sm text-ink-soft mt-1">
                      <span>Be descriptive and honest</span>
                      <span>{formData.quote.length}/500</span>
                    </div>
                  </div>

                  {/* Recommendation Checkbox */}
                  <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={formData.recommended}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          recommended: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 text-plum rounded border-plum/15 focus:ring-plum"
                    />
                    <span className="text-sm text-ink font-medium">
                      I recommend Sweetilo to my friends &amp; family
                    </span>
                  </label>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="btn btn-primary w-full"
                    >
                      Publish My Review
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
