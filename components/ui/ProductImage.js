"use client";

import { useState } from "react";
import Image from "next/image";
import { FALLBACK_IMAGE } from "@/lib/site";

// Product photo that fills its (positioned) frame, resized to the size it is shown at.
export default function ProductImage({ src, alt, sizes, className = "" }) {
  const [failedSrc, setFailedSrc] = useState(null);

  return (
    <Image
      src={src && src !== failedSrc ? src : FALLBACK_IMAGE}
      alt={alt}
      fill
      sizes={sizes}
      onError={() => setFailedSrc(src)}
      className={`object-cover ${className}`}
    />
  );
}
