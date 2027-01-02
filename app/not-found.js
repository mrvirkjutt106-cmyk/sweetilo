import Link from "next/link";
import { Heart } from "lucide-react";
export default function NotFound() {
  return <section className="shell flex min-h-[65vh] flex-col items-center justify-center py-16 text-center"><Heart size={34} strokeWidth={1.25} className="text-plum" aria-hidden="true" /><p className="eyebrow mt-6">A little detour</p><h1 className="title mt-4">Let&apos;s get you back to the good things.</h1><p className="mt-5 max-w-md text-ink-soft">This page isn&apos;t on our menu. Our homemade favourites are just a click away.</p><Link href="/menu" className="btn btn-primary mt-8">Explore our menu</Link></section>;
}
