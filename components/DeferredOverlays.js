"use client";

import dynamic from "next/dynamic";
import { useBucket } from "@/context/BucketContext";

const NotificationToast = dynamic(() => import("@/components/NotificationToast"), { ssr: false });
const BucketSidebar = dynamic(() => import("@/components/BucketSidebar"), { ssr: false });

export default function DeferredOverlays() {
  const { hydrated } = useBucket();
  if (!hydrated) return null;
  return <><NotificationToast /><BucketSidebar /></>;
}
