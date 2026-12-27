"use client";

import React, { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Phone,
  User,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Heart,
  Award,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Scale,
  FileText,
  Image as ImageIcon,
  Trash2,
  MessageSquare,
  ChevronDown,
} from "lucide-react";
import confetti from "canvas-confetti";
import PageHero from "@/components/ui/PageHero";
import { whatsappLink } from "@/lib/site";

// ─────────────────────────────────────────────────────────────────────────────
// SECURITY: Input sanitization
// Strip control characters and enforce length limits on all user text.
// ─────────────────────────────────────────────────────────────────────────────
const INPUT_LIMITS = {
  fullName:          100,
  phone:             30,
  address:           300,
  themeDescription:  1000,
  customFlavorNotes: 300,
  customGuestCount:  50,
};

function sanitizeInput(value, maxLen = 200) {
  if (typeof value !== "string") return "";
  return value.replace(/[\x00-\x1F\x7F]/g, "").slice(0, maxLen);
}

// Whitelisted enum values — reject any value not in these sets
const ALLOWED_CITIES       = ["Lahore"];
const ALLOWED_PRODUCT_TYPES = [
  "", "cake", "cupcakes", "dessert-cups", "cookies", "drinks-desserts", "dessert-table", "other",
];
const ALLOWED_TIME_SLOTS  = ["", "morning", "afternoon", "evening", "night", "specific"];
const ALLOWED_SERVING_OPTS = ["", "4-6", "8-12", "15-20", "25-35", "40+", "custom"];

// ─────────────────────────────────────────────────────────────────────────────
// SECURITY: File upload validation
// Client-supplied MIME types (file.type) are trivially spoofable — a user can
// rename any file to .jpg and the browser will still report 'image/jpeg'.
// We verify the ACTUAL file contents by reading the first 12 bytes and
// checking magic bytes (file signatures) against known image formats.
// Files failing either the extension, size, or magic-byte check are rejected.
// ─────────────────────────────────────────────────────────────────────────────
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB (reduced from 10 MB)
const MAX_FILE_COUNT      = 5;               // Maximum uploaded files

// Allowed MIME types (for the accept attribute and first-pass check)
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);

/**
 * Verify image file magic bytes (file signature) by reading the first 12 bytes.
 * Returns a Promise<boolean> — true if the file header matches a known image type.
 *
 * Magic byte references:
 *   JPEG: FF D8 FF
 *   PNG:  89 50 4E 47 0D 0A 1A 0A
 *   WebP: 52 49 46 46 .. .. .. .. 57 45 42 50 (RIFF....WEBP)
 */
async function verifyImageMagicBytes(file) {
  try {
    const headerBytes = await file.slice(0, 12).arrayBuffer();
    const bytes = new Uint8Array(headerBytes);

    // JPEG: starts with FF D8 FF
    if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return true;

    // PNG: starts with 89 50 4E 47 0D 0A 1A 0A
    if (
      bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47 &&
      bytes[4] === 0x0D && bytes[5] === 0x0A && bytes[6] === 0x1A && bytes[7] === 0x0A
    ) return true;

    // WebP: RIFF (52 49 46 46) at offset 0, WEBP (57 45 42 50) at offset 8
    if (
      bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
    ) return true;

    return false;
  } catch {
    return false; // reading failed — reject the file
  }
}


// Popular signature flavor choices for quick selection
const SIGNATURE_FLAVORS = [
  "Belgian Dark Chocolate Fudge",
  "Pistachio Rose Cloud",
  "Salted Caramel Dream",
  "Lotus Biscoff Crunch",
  "Madagascar Vanilla Bean Caviar",
  "Red Velvet Cream Cheese",
  "Alphonso Mango & White Chocolate",
  "Hazelnut Ferrero Praline",
  "Fresh Strawberry Chantilly",
  "Saffron Cardamom Tres Leches",
];

// Product types dropdown options
const PRODUCT_TYPES = [
  { value: "", label: "Select a Product Type..." },
  { value: "cake", label: "Custom Cake (Buttercream, Fondant, or Tiered)" },
  { value: "cupcakes", label: "Bespoke Cupcakes Box (6, 12, or 24 Pack)" },
  { value: "dessert-cups", label: "Dessert Cups Assortment (Micro-batch cups)" },
  { value: "cookies", label: "Artisan Cookies Platter / Custom Shapes" },
  { value: "drinks-desserts", label: "Flavored Milks & Dessert Pairing Station" },
  { value: "dessert-table", label: "Full Dessert Table / Grazing Setup" },
  { value: "other", label: "Other Bespoke Sweet Creation" },
];

// Delivery time slots
const TIME_SLOTS = [
  { value: "", label: "Select preferred delivery window..." },
  { value: "morning", label: "Morning Window (10:00 AM – 01:00 PM)" },
  { value: "afternoon", label: "Afternoon Window (01:00 PM – 05:00 PM)" },
  { value: "evening", label: "Evening / Golden Hour (05:00 PM – 08:00 PM)" },
  { value: "night", label: "Night Window (08:00 PM – 10:30 PM)" },
  { value: "specific", label: "Exact Specific Time (Specify in notes)" },
];

// Serving size guide
const SERVING_OPTIONS = [
  { value: "", label: "Select estimated guest count..." },
  { value: "4-6", label: "4 – 6 Guests (Approx. 1.5 - 2 lbs)" },
  { value: "8-12", label: "8 – 12 Guests (Approx. 2.5 - 3 lbs)" },
  { value: "15-20", label: "15 – 20 Guests (Approx. 4 - 5 lbs)" },
  { value: "25-35", label: "25 – 35 Guests (2-Tier Centerpiece)" },
  { value: "40+", label: "40+ Guests (3+ Tiers or Dessert Buffet)" },
  { value: "custom", label: "Custom Serving Size (Enter below)" },
];

export default function CustomOrderPage() {
  // Calculate minimum delivery date: 3 days in advance from today
  const minDeliveryDate = useMemo(() => {
    const target = new Date();
    target.setDate(target.getDate() + 3);
    return target.toISOString().split("T")[0];
  }, []);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "Lahore",
    deliveryDate: "",
    deliveryTime: "",
    productType: "",
    themeDescription: "",
    flavorPreferences: [],
    customFlavorNotes: "",
    servingSize: "",
    customGuestCount: "",
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const fileInputRef = useRef(null);

  // Handle standard text / select change
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // ── SECURITY: Whitelist-validate enum fields; sanitize free-text fields ──
    let safeValue = value;
    if (name === "city") {
      safeValue = ALLOWED_CITIES.includes(value) ? value : "Lahore";
    } else if (name === "productType") {
      safeValue = ALLOWED_PRODUCT_TYPES.includes(value) ? value : "";
    } else if (name === "deliveryTime") {
      safeValue = ALLOWED_TIME_SLOTS.includes(value) ? value : "";
    } else if (name === "servingSize") {
      safeValue = ALLOWED_SERVING_OPTS.includes(value) ? value : "";
    } else {
      // Free-text field — sanitize and enforce length limit
      safeValue = sanitizeInput(value, INPUT_LIMITS[name] ?? 200);
    }

    setFormData((prev) => ({ ...prev, [name]: safeValue }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Toggle flavor pill
  const toggleFlavor = (flavor) => {
    setFormData((prev) => {
      const exists = prev.flavorPreferences.includes(flavor);
      const updated = exists
        ? prev.flavorPreferences.filter((f) => f !== flavor)
        : [...prev.flavorPreferences, flavor];
      return { ...prev, flavorPreferences: updated };
    });
  };

  // Handle file selection and preview generation
  // SECURITY: We validate file count, size, MIME type, and magic bytes.
  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    // Reset the input so the same file can be re-added after removal
    e.target.value = "";

    const remaining = MAX_FILE_COUNT - uploadedFiles.length;
    if (remaining <= 0) {
      setFormErrors((prev) => ({
        ...prev,
        files: `Maximum ${MAX_FILE_COUNT} reference images allowed.`,
      }));
      return;
    }

    const validEntries = [];
    const rejectedNames = [];

    for (const file of files.slice(0, remaining)) {
      // 1. File size check
      if (file.size > MAX_FILE_SIZE_BYTES) {
        rejectedNames.push(`${file.name} (exceeds 5 MB)`);
        continue;
      }

      // 2. MIME type whitelist check (first pass — client-reported, spoofable)
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        rejectedNames.push(`${file.name} (unsupported type)`);
        continue;
      }

      // 3. Magic byte verification (reads actual file header bytes)
      // This catches files with a renamed extension (e.g., malware.png).
      const isValidImage = await verifyImageMagicBytes(file);
      if (!isValidImage) {
        rejectedNames.push(`${file.name} (invalid image content)`);
        continue;
      }

      validEntries.push({
        // SECURITY: Use crypto.randomUUID for preview IDs to avoid collisions
        id:         typeof crypto !== "undefined" && crypto.randomUUID
                      ? crypto.randomUUID()
                      : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        file,
        // Sanitize the file name displayed in the UI
        name:       sanitizeInput(file.name, 100),
        size:       (file.size / 1024 / 1024).toFixed(2), // MB
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (rejectedNames.length > 0) {
      setFormErrors((prev) => ({
        ...prev,
        files: `Rejected: ${rejectedNames.join(", ")}. Only PNG, JPG, WEBP under 5 MB are allowed.`,
      }));
    } else {
      setFormErrors((prev) => ({ ...prev, files: null }));
    }

    if (validEntries.length > 0) {
      setUploadedFiles((prev) => [...prev, ...validEntries]);
    }
  };

  // Remove uploaded file
  const removeFile = (idToRemove) => {
    setUploadedFiles((prev) => {
      const filtered = prev.filter((item) => item.id !== idToRemove);
      return filtered;
    });
  };

  // Form validation
  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Please enter your full name.";
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required (WhatsApp preferred).";
    }
    if (!formData.address.trim()) errors.address = "Please provide your delivery address.";
    if (!formData.deliveryDate) {
      errors.deliveryDate = "Please choose a desired delivery date.";
    } else if (formData.deliveryDate < minDeliveryDate) {
      errors.deliveryDate = "Notice requirement: Date must be at least 3 days in advance.";
    }
    if (!formData.deliveryTime) errors.deliveryTime = "Please select a delivery time window.";
    if (!formData.productType) errors.productType = "Please select the type of product.";
    if (!formData.themeDescription.trim()) {
      errors.themeDescription = "Please describe your desired theme, design, or occasion.";
    }
    if (
      formData.flavorPreferences.length === 0 &&
      !formData.customFlavorNotes.trim()
    ) {
      errors.flavor = "Please pick at least one flavor or describe your preference.";
    }
    if (!formData.servingSize && !formData.customGuestCount) {
      errors.servingSize = "Please specify the serving size or number of guests.";
    }
    if (!termsAgreed) {
      errors.terms = "Please read and accept the Sweetilo Order Policies.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle Submit Quote Request
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      // Scroll smoothly to the first error
      window.scrollTo({ top: 380, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);

    // Simulate quote processing
    setTimeout(() => {
      setIsSubmitting(false);

      // SECURITY: Use crypto.randomUUID for unpredictable, non-enumerable quote IDs
      const rawUUID =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const quoteId = `SWQ-${rawUUID.replace(/-/g, "").slice(0, 8).toUpperCase()}`;

      const quoteReceipt = {
        quoteId,
        submittedAt: new Date().toLocaleDateString("en-PK", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        // SECURITY: Always store the sanitized copy, not raw formData
        data: {
          fullName:          sanitizeInput(formData.fullName,          INPUT_LIMITS.fullName),
          phone:             sanitizeInput(formData.phone,             INPUT_LIMITS.phone),
          address:           sanitizeInput(formData.address,           INPUT_LIMITS.address),
          city:              ALLOWED_CITIES.includes(formData.city) ? formData.city : "Lahore",
          deliveryDate:      sanitizeInput(formData.deliveryDate,      10),  // YYYY-MM-DD
          deliveryTime:      ALLOWED_TIME_SLOTS.includes(formData.deliveryTime) ? formData.deliveryTime : "",
          productType:       ALLOWED_PRODUCT_TYPES.includes(formData.productType) ? formData.productType : "",
          themeDescription:  sanitizeInput(formData.themeDescription,  INPUT_LIMITS.themeDescription),
          flavorPreferences: Array.isArray(formData.flavorPreferences)
                               ? formData.flavorPreferences.filter(
                                   (f) => typeof f === "string" && SIGNATURE_FLAVORS.includes(f)
                                 )
                               : [],
          customFlavorNotes: sanitizeInput(formData.customFlavorNotes, INPUT_LIMITS.customFlavorNotes),
          servingSize:       ALLOWED_SERVING_OPTS.includes(formData.servingSize) ? formData.servingSize : "",
          customGuestCount:  sanitizeInput(formData.customGuestCount,  INPUT_LIMITS.customGuestCount),
        },
        filesCount: uploadedFiles.length,
      };

      setSubmissionResult(quoteReceipt);

      // Confetti celebration
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#500870", "#74409A", "#C9ABDD", "#F5EFF9"],
        });
      } catch { /* ignore confetti errors */ }

      window.scrollTo({ top: 100, behavior: "smooth" });
    }, 1400);
  };

  return (
    <div className="min-h-screen">
      {!submissionResult && (
        <PageHero
          eyebrow="Made to order"
          title={<>Your Custom <em>Dream Cake</em></>}
          image={{
            src: "/cutouts/wedding-cake.webp",
            alt: "White tiered cake with fresh roses and gold leaf",
            width: 349,
            height: 614,
            imageClass: "bottom-[1%] left-1/2 h-[93%] w-auto -translate-x-1/2",
          }}
          actions={
            <Link href="/#cake-studio" className="text-link">
              Or price a cake now
            </Link>
          }
        >
          Birthday cakes, wedding centrepieces and dessert boxes, baked from scratch. Tell us the
          details and we&apos;ll reply on WhatsApp with an estimate.
        </PageHero>
      )}
      <div className="shell pb-20 pt-10">
        {/* ----------------- SUBMISSION SUCCESS RECEIPT STATE ----------------- */}
        <AnimatePresence>
          {submissionResult ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-card border border-plum/15 p-5 sm:p-14 shadow-paper max-w-3xl mx-auto text-center relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-lilac-pale rounded-full blur-3xl pointer-events-none" />

              <div className="w-20 h-20 rounded-full bg-lilac-pale text-plum flex items-center justify-center mx-auto mb-5 border border-plum/15">
                <CheckCircle2 className="w-10 h-10 text-plum" />
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-lilac-pale text-plum border border-plum/15 text-sm font-medium mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Quote Request Received
              </div>

              <h1 className="text-3xl sm:text-4xl font-medium text-ink tracking-tight">
                Thank You, {submissionResult.data.fullName.split(" ")[0]}!
              </h1>

              <p className="text-ink-soft text-sm max-w-lg mx-auto mt-3 leading-relaxed">
                Your custom creation details have been dispatched to our COTHM Certified Head Baker. We will calculate an estimated quote and contact your WhatsApp shortly.
              </p>

              {/* Quote Reference Card */}
              <div className="bg-lilac-mist rounded-card p-4 sm:p-8 border border-plum/15 text-left mt-8 max-w-xl mx-auto space-y-4">
                <div className="flex items-center justify-between border-b border-plum/15 pb-3">
                  <div>
                    <span className="text-sm font-medium text-ink-soft ">
                      Quote Reference
                    </span>
                    <p className="font-mono text-lg font-medium text-plum">
                      {submissionResult.quoteId}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-ink-soft ">
                      Status
                    </span>
                    <span className="block text-sm font-medium text-plum bg-lilac-pale px-2.5 py-0.5 rounded-full mt-0.5">
                      Reviewing Details
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-ink-soft font-medium">Product Type:</span>
                    <p className="font-medium text-ink capitalize mt-0.5">
                      {submissionResult.data.productType}
                    </p>
                  </div>
                  <div>
                    <span className="text-ink-soft font-medium">Delivery Date:</span>
                    <p className="font-medium text-ink mt-0.5">
                      {submissionResult.data.deliveryDate} ({submissionResult.data.deliveryTime})
                    </p>
                  </div>
                  <div>
                    <span className="text-ink-soft font-medium">Serving Size:</span>
                    <p className="font-medium text-ink mt-0.5">
                      {submissionResult.data.servingSize || submissionResult.data.customGuestCount}
                    </p>
                  </div>
                  <div>
                    <span className="text-ink-soft font-medium">WhatsApp Contact:</span>
                    <p className="font-medium text-ink mt-0.5">
                      {submissionResult.data.phone}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-ink-soft font-medium">Theme & Notes:</span>
                    <p className="font-medium text-ink mt-0.5 italic">
                      &ldquo;{submissionResult.data.themeDescription}&rdquo;
                    </p>
                  </div>
                  {submissionResult.filesCount > 0 && (
                    <div className="sm:col-span-2">
                      <span className="text-ink-soft font-medium">Reference Images Attached:</span>
                      <p className="font-medium text-ink mt-0.5">
                        {submissionResult.filesCount} image(s) uploaded for baker review
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3.5 mt-8">
                <a
                  href={whatsappLink(`Hi Sweetilo! I just submitted a Custom Order Quote with ID ${submissionResult.quoteId}. Can we connect about the details?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full sm:w-auto"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp with Baker</span>
                </a>

                <button
                  onClick={() => {
                    setSubmissionResult(null);
                    setFormData({
                      fullName: "",
                      phone: "",
                      address: "",
                      city: "Lahore",
                      deliveryDate: "",
                      deliveryTime: "",
                      productType: "",
                      themeDescription: "",
                      flavorPreferences: [],
                      customFlavorNotes: "",
                      servingSize: "",
                      customGuestCount: "",
                    });
                    setUploadedFiles([]);
                    setTermsAgreed(false);
                  }}
                  className="btn btn-outline w-full sm:w-auto"
                >
                  <span>Submit Another Custom Request</span>
                </button>

                <Link
                  href="/"
                  className="btn btn-outline w-full sm:w-auto"
                >
                  <span>Return to Homepage</span>
                </Link>
              </div>
            </motion.div>
          ) : (
            /* ----------------- CUSTOM ORDER FORM VIEW ----------------- */
            <div>
              {/* Main Content: Form & Policies */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Form Container */}
                <div className="lg:col-span-8 bg-white rounded-card border border-plum/15 p-4 sm:p-10 shadow-paper">
                  <div className="border-b border-plum/15 pb-5 mb-8">
                    <div className="flex items-center justify-between max-sm:justify-center">
                      <div>
                        <h2 className="text-2xl font-medium text-ink">
                          Bespoke Order Specifications
                        </h2>
                        <p className="text-sm text-ink-soft mt-1">
                          Please provide accurate details so our bakers can prepare an exact estimate.
                        </p>
                      </div>
                      <span className="hidden sm:inline-block text-sm font-medium text-plum bg-lilac-pale px-3 py-1 rounded-full border border-plum/15">
                        * Required Fields
                      </span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* 1. Contact Information Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div>
                        <label className="label">
                          Full Name <span className="text-rose-700">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-ink-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="e.g., Sarah Fatima"
                            className={`field pl-11 ${formErrors.fullName ? "field-error" : ""}`}
                          />
                        </div>
                        {formErrors.fullName && (
                          <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Phone Number (WhatsApp preferred) */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="label">
                            Phone Number <span className="text-rose-700">*</span>
                          </label>
                          <span className="text-sm text-plum font-medium bg-lilac-pale px-2 py-0.5 rounded-full border border-plum/20">
                            WhatsApp Preferred
                          </span>
                        </div>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-ink-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+92 300 1234567"
                            className={`field pl-11 ${formErrors.phone ? "field-error" : ""}`}
                          />
                        </div>
                        {formErrors.phone && (
                          <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 2. Delivery Address & City Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* City Selector */}
                      <div className="sm:col-span-1">
                        <label className="label">
                          City Hub <span className="text-rose-700">*</span>
                        </label>
                        <div className="relative">
                          <MapPin className="w-4 h-4 text-ink-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="field pl-11 pr-11 appearance-none cursor-pointer"
                          >
                            <option value="Lahore">Lahore (All Areas)</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-ink-soft absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      {/* Delivery Address */}
                      <div className="sm:col-span-2">
                        <label className="label">
                          Delivery Address <span className="text-rose-700">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            placeholder="House #, Street, Phase/Sector, Landmark..."
                            className={`field ${formErrors.address ? "field-error" : ""}`}
                          />
                        </div>
                        {formErrors.address && (
                          <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.address}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 3. Desired Delivery Date & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Desired Delivery Date with Calendar Picker */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="label">
                            Desired Delivery Date <span className="text-rose-700">*</span>
                          </label>
                          <span className="text-sm text-plum font-medium">
                            Min. 3 Days Notice
                          </span>
                        </div>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-ink-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="date"
                            name="deliveryDate"
                            min={minDeliveryDate}
                            value={formData.deliveryDate}
                            onChange={handleInputChange}
                            className={`field pl-11 ${formErrors.deliveryDate ? "field-error" : ""}`}
                          />
                        </div>
                        {formErrors.deliveryDate ? (
                          <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.deliveryDate}
                          </p>
                        ) : (
                          <p className="text-sm text-ink-soft mt-1">
                            Earliest available slot: {minDeliveryDate}
                          </p>
                        )}
                      </div>

                      {/* Desired Delivery Time */}
                      <div>
                        <label className="label">
                          Desired Delivery Time <span className="text-rose-700">*</span>
                        </label>
                        <div className="relative">
                          <Clock className="w-4 h-4 text-ink-soft absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            name="deliveryTime"
                            value={formData.deliveryTime}
                            onChange={handleInputChange}
                            className={`field pl-11 pr-11 appearance-none cursor-pointer ${formErrors.deliveryTime ? "field-error" : ""}`}
                          >
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot.value} value={slot.value}>
                                {slot.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-ink-soft absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {formErrors.deliveryTime && (
                          <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.deliveryTime}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 4. Type of Product Dropdown */}
                    <div>
                      <label className="label">
                        Type of Product <span className="text-rose-700">*</span>
                      </label>
                      <div className="relative">
                        <select
                          name="productType"
                          value={formData.productType}
                          onChange={handleInputChange}
                          className={`field appearance-none cursor-pointer ${formErrors.productType ? "field-error" : ""}`}
                        >
                          {PRODUCT_TYPES.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-ink-soft absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      {formErrors.productType && (
                        <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {formErrors.productType}
                        </p>
                      )}
                    </div>

                    {/* 5. Serving Size / Number of Guests */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">
                          Serving Size / Guests <span className="text-rose-700">*</span>
                        </label>
                        <div className="relative">
                          <select
                            name="servingSize"
                            value={formData.servingSize}
                            onChange={handleInputChange}
                            className={`field appearance-none cursor-pointer ${formErrors.servingSize ? "field-error" : ""}`}
                          >
                            {SERVING_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-ink-soft absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        {formErrors.servingSize && (
                          <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.servingSize}
                          </p>
                        )}
                      </div>

                      {/* Custom number if preferred */}
                      <div>
                        <label className="label">
                          Exact Headcount or Weight (Optional)
                        </label>
                        <input
                          type="text"
                          name="customGuestCount"
                          value={formData.customGuestCount}
                          onChange={handleInputChange}
                          placeholder="e.g. 18 Guests or 3.5 lbs cake"
                          className="field"
                        />
                      </div>
                    </div>

                    {/* 6. Flavor Preferences */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="label">
                          Flavor Preferences <span className="text-rose-700">*</span>
                        </label>
                        <span className="text-sm text-ink-soft">
                          Pick one or more
                        </span>
                      </div>

                      {/* Clickable Flavor Badges */}
                      <div className="flex flex-wrap gap-2 mb-3 max-sm:justify-center">
                        {SIGNATURE_FLAVORS.map((flavor) => {
                          const isSelected = formData.flavorPreferences.includes(flavor);
                          return (
                            <button
                              type="button"
                              key={flavor}
                              onClick={() => toggleFlavor(flavor)}
                              className={`text-sm px-3 py-1.5 min-h-[40px] sm:min-h-0 rounded-full transition-all flex items-center gap-1.5 border ${
 isSelected
 ? "bg-plum text-white border-plum font-medium "
                                  : "bg-white text-ink border-plum/15 hover:border-plum hover:bg-lilac-pale"
                              }`}
                            >
                              <span>{flavor}</span>
                              {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-lilac" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Custom Flavor / Dietary Notes */}
                      <input
                        type="text"
                        name="customFlavorNotes"
                        value={formData.customFlavorNotes}
                        onChange={handleInputChange}
                        placeholder="Special flavor combination or dietary requests (e.g. Eggless, Low Sugar, Nut-Free)..."
                        className="field"
                      />
                      {formErrors.flavor && (
                        <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {formErrors.flavor}
                        </p>
                      )}
                    </div>

                    {/* 7. Theme / Design Description (Text Area) */}
                    <div>
                      <label className="label">
                        Theme / Design Description <span className="text-rose-700">*</span>
                      </label>
                      <textarea
                        name="themeDescription"
                        rows={4}
                        value={formData.themeDescription}
                        onChange={handleInputChange}
                        placeholder="Describe your design vision: occasion (birthday, wedding, anniversary), color scheme, personalized message on cake/box, aesthetic style (e.g. vintage piping, modern floral, gold leaf accents), or cake topper requests..."
                        className={`field ${formErrors.themeDescription ? "field-error" : ""}`}
                      />
                      {formErrors.themeDescription && (
                        <p className="text-rose-700 text-sm font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {formErrors.themeDescription}
                        </p>
                      )}
                    </div>

                    {/* 8. File Upload (For Reference Images) */}
                    <div>
                      <label className="label">
                        File Upload (Reference Images / Design Inspiration)
                      </label>

                      {/* Dropzone container */}
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-plum/15 hover:border-plum bg-lilac-mist hover:bg-lilac-pale rounded-2xl p-6 text-center cursor-pointer transition-all group"
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept="image/png, image/jpeg, image/jpg, image/webp"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <div className="w-12 h-12 rounded-full bg-white text-plum flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                          <UploadCloud className="w-6 h-6 text-plum" />
                        </div>
                        <p className="text-sm font-medium text-ink">
                          Click or drag photos here to upload
                        </p>
                        <p className="text-sm text-ink-soft mt-1">
                          Upload Pinterest inspiration, color palettes, sketch, or greeting font ideas (PNG, JPG, WEBP up to 5MB)
                        </p>
                      </div>

                      {/* Uploaded Preview list */}
                      {uploadedFiles.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                          {uploadedFiles.map((fileObj) => (
                            <div
                              key={fileObj.id}
                              className="relative group rounded-2xl overflow-hidden border border-plum/15 bg-white aspect-square"
                            >
                              <img
                                src={fileObj.previewUrl}
                                alt={fileObj.name}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                                <span className="text-sm text-white truncate font-medium">
                                  {fileObj.name} ({fileObj.size}MB)
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeFile(fileObj.id);
                                  }}
                                  className="self-end p-1.5 rounded-full bg-rose-600 text-white hover:bg-rose-700 transition-colors"
                                  title="Remove image"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* ----------------- TERMS & CONDITIONS / ORDER POLICIES SECTION ----------------- */}
                    <div className="pt-6 border-t border-plum/15">
                      <div className="rounded-card bg-lilac-mist border-2 border-plum/15 p-4 sm:p-8 space-y-6 max-sm:text-center">
                        <div className="flex items-center gap-3 max-sm:flex-col">
                          <div className="w-10 h-10 rounded-2xl bg-plum text-white flex items-center justify-center shrink-0 ">
                            <FileText className="w-5 h-5 text-lilac" />
                          </div>
                          <div>
                            <h3 className="text-lg sm:text-xl font-medium text-ink">
                              Order Policies & Important Notes
                            </h3>
                            <p className="text-sm text-ink-soft">
                              Please review our bespoke baking guidelines prior to submitting your quote request.
                            </p>
                          </div>
                        </div>

                        {/* Three Structured Policy Cards */}
                        <div className="grid grid-cols-1 gap-4">
                          {/* 1. Advance Notice */}
                          <div className="bg-white rounded-2xl p-3 sm:p-5 border border-plum/15 flex items-start gap-3.5 max-sm:flex-col max-sm:items-center max-sm:gap-2">
                            <div className="w-8 h-8 rounded-2xl bg-lilac-pale text-plum flex items-center justify-center shrink-0 mt-0.5">
                              <Clock className="w-4 h-4 text-plum" />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-sm font-medium text-ink flex flex-wrap items-center gap-2 max-sm:justify-center">
                                <span>Advance Notice</span>
                                <span className="text-sm font-medium text-plum bg-lilac-pale px-2 py-0.5 rounded-full">
                                  Policy 01
                                </span>
                              </h4>
                              <p className="text-sm text-ink font-medium leading-relaxed">
                                All custom orders must be placed a maximum of 3 days prior to the desired delivery date.
                              </p>
                              <p className="text-sm text-ink-soft leading-normal">
                                This allows our certified pastry artists adequate time to prep micro-batches, curate specialty imported ingredients, and execute intricate sugar craft.
                              </p>
                            </div>
                          </div>

                          {/* 2. Payment Requirement */}
                          <div className="bg-white rounded-2xl p-3 sm:p-5 border border-plum/15 flex items-start gap-3.5 max-sm:flex-col max-sm:items-center max-sm:gap-2">
                            <div className="w-8 h-8 rounded-2xl bg-lilac-pale text-plum flex items-center justify-center shrink-0 mt-0.5">
                              <ShieldCheck className="w-4 h-4 text-plum" />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-sm font-medium text-ink flex flex-wrap items-center gap-2 max-sm:justify-center">
                                <span>Payment Requirement</span>
                                <span className="text-sm font-medium text-plum bg-lilac-pale px-2 py-0.5 rounded-full">
                                  Policy 02
                                </span>
                              </h4>
                              <p className="text-sm text-ink font-medium leading-relaxed">
                                Custom orders are only confirmed upon full payment in advance.
                              </p>
                              <p className="text-sm text-ink-soft leading-normal">
                                Since each creation is completely customized to your bespoke theme, our bakehouse reserves baking schedule and slots exclusively following payment receipt.
                              </p>
                            </div>
                          </div>

                          {/* 3. Estimated Pricing Policy */}
                          <div className="bg-white rounded-2xl p-3 sm:p-5 border border-plum/15 flex items-start gap-3.5 max-sm:flex-col max-sm:items-center max-sm:gap-2">
                            <div className="w-8 h-8 rounded-2xl bg-lilac-pale text-plum flex items-center justify-center shrink-0 mt-0.5">
                              <Scale className="w-4 h-4 text-plum" />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-sm font-medium text-ink flex flex-wrap items-center gap-2 max-sm:justify-center">
                                <span>Estimated Pricing Policy</span>
                                <span className="text-sm font-medium text-plum bg-lilac-pale px-2 py-0.5 rounded-full">
                                  Policy 03
                                </span>
                              </h4>
                              <p className="text-sm text-ink font-medium leading-relaxed">
                                The initial payment for a custom order is based on an estimated price. This price may change depending on specific design circumstances or ingredient requirements. If the final cost exceeds the estimate, the customer is required to pay the remaining balance. If the final cost is less than the estimate, Sweetilo is bound to refund the difference to the customer.
                              </p>
                              <p className="text-sm text-ink-soft leading-normal">
                                Guaranteed 100% fair and transparent accounting. Zero hidden fees or unjustified surcharges.
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Mandatory Acknowledgement Checkbox */}
                        <div className="pt-2">
                          <label className="flex items-start gap-3 cursor-pointer group text-left">
                            <input
                              type="checkbox"
                              checked={termsAgreed}
                              onChange={(e) => {
                                setTermsAgreed(e.target.checked);
                                if (formErrors.terms) {
                                  setFormErrors((prev) => ({ ...prev, terms: null }));
                                }
                              }}
                              className="mt-1 h-4 w-4 rounded-2xl border-plum/15 text-plum focus:ring-plum cursor-pointer"
                            />
                            <span className="text-sm text-ink font-medium group-hover:text-plum transition-colors leading-relaxed">
                              I have read, understood, and accept the <strong>Sweetilo Order Policies</strong> (3-Day Advance Notice, Full Advance Prepayment, and Estimated Pricing Adjustment/Refund Guarantee).
                            </span>
                          </label>
                          {formErrors.terms && (
                            <p className="text-rose-700 text-sm font-medium mt-2 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {formErrors.terms}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* ----------------- SUBMISSION ACTION BUTTON ----------------- */}
                    <div className="pt-4">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 px-8 rounded-full bg-plum hover:bg-plum-deep text-white text-sm sm:text-base font-medium shadow-paper hover:shadow-paper transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <RefreshCw className="w-5 h-5 animate-spin" />
                            <span>Processing Custom Quote Request...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-5 h-5 text-lilac" />
                            <span>Request Custom Quote</span>
                            <ArrowRight className="w-5 h-5 text-lilac" />
                          </>
                        )}
                      </motion.button>
                      <p className="text-center text-sm text-ink-soft mt-2.5">
                        Our head baker usually replies on WhatsApp within 2 to 4 business hours.
                      </p>
                    </div>
                  </form>
                </div>

                {/* Right: Bespoke Studio Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Baker Consultation Card */}
                  <div className="bg-white rounded-card p-4 sm:p-7 border border-plum/15 shadow-paper relative overflow-hidden">
                    <div className="w-12 h-12 rounded-2xl bg-lilac-pale text-plum flex items-center justify-center mb-4 max-sm:mx-auto">
                      <Award className="w-6 h-6 text-plum" />
                    </div>

                    <h3 className="text-xl font-medium text-ink mb-1">
                      COTHM Certified Craft
                    </h3>
                    <p className="text-sm text-ink-soft mb-4 leading-relaxed">
                      Every custom centerpiece is individually overseen by our certified pastry chef with uncompromising passion.
                    </p>

                    <div className="space-y-3 text-sm text-ink pt-2 border-t border-plum/15">
                      <div className="flex items-center gap-2 max-sm:justify-center">
                        <CheckCircle2 className="w-4 h-4 text-plum shrink-0" />
                        <span>100% French Grass-fed Butter</span>
                      </div>
                      <div className="flex items-center gap-2 max-sm:justify-center">
                        <CheckCircle2 className="w-4 h-4 text-plum shrink-0" />
                        <span>Pure Belgian Couverture Chocolate</span>
                      </div>
                      <div className="flex items-center gap-2 max-sm:justify-center">
                        <CheckCircle2 className="w-4 h-4 text-plum shrink-0" />
                        <span>Zero Artificial Preservatives or Fillers</span>
                      </div>
                      <div className="flex items-center gap-2 max-sm:justify-center">
                        <CheckCircle2 className="w-4 h-4 text-plum shrink-0" />
                        <span>Climate-Controlled Shockproof Delivery</span>
                      </div>
                    </div>
                  </div>

                  {/* 3-Step Process Guide */}
                  <div className="bg-plum rounded-card p-4 sm:p-7 text-white shadow-paper space-y-4">
                    <span className="text-sm font-medium text-lilac">
                      The Sweetilo Journey
                    </span>
                    <h3 className="text-xl font-medium leading-tight">
                      How Custom Ordering Works
                    </h3>

                    <div className="space-y-4 pt-2 text-sm">
                      <div className="flex items-start gap-3 max-sm:flex-col max-sm:items-center max-sm:gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/20 text-lilac font-medium flex items-center justify-center shrink-0 text-sm">
                          1
                        </div>
                        <div>
                          <strong className="block text-white font-medium">1. Submit Details</strong>
                          <span className="text-lilac-pale text-sm">
                            Share your date, serving size, flavor profile, and inspiration images.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 max-sm:flex-col max-sm:items-center max-sm:gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/20 text-lilac font-medium flex items-center justify-center shrink-0 text-sm">
                          2
                        </div>
                        <div>
                          <strong className="block text-white font-medium">2. WhatsApp Consultation</strong>
                          <span className="text-lilac-pale text-sm">
                            We review details, finalize colors/flavor nuances, and share estimated quote.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 max-sm:flex-col max-sm:items-center max-sm:gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/20 text-lilac font-medium flex items-center justify-center shrink-0 text-sm">
                          3
                        </div>
                        <div>
                          <strong className="block text-white font-medium">3. Fresh Cloud9 Dispatch</strong>
                          <span className="text-lilac-pale text-sm">
                            Baked micro-batch and delivered on your requested date in pristine condition.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Immediate WhatsApp Contact */}
                  <div className="bg-white rounded-card p-6 border border-plum/15 text-center space-y-3">
                    <div className="w-10 h-10 rounded-full bg-lilac-pale text-plum flex items-center justify-center mx-auto">
                      <MessageSquare className="w-5 h-5 text-plum" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-ink ">
                        Have Urgent Questions?
                      </h4>
                      <p className="text-sm text-ink-soft mt-0.5">
                        Direct concierge line open 10:00 AM – 1:00 AM daily
                      </p>
                    </div>
                    <a
                      href={whatsappLink("Hi Sweetilo! I have an urgent question regarding a custom order.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline w-full"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>+92 300 845-SWEET</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
