"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const loadToast = () => import("@/components/NotificationToast");
const loadBucket = () => import("@/components/BucketSidebar");

const NotificationToast = dynamic(loadToast, { ssr: false });
const BucketSidebar = dynamic(loadBucket, { ssr: false });

// Neither is visible until someone uses the bucket, so their code waits until
// the page has loaded, or until the first tap if that comes sooner.
export default function DeferredOverlays() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);
    const onLoad = () => setTimeout(start, 600);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);

  if (!ready) return null;
  return (
    <>
      <NotificationToast />
      <BucketSidebar />
    </>
  );
}
