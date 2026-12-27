import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ProductGrid from "@/components/ui/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import { CATEGORIES, PRODUCTS } from "@/data/data";

const IMAGE_CLASS = {
  cakes: "bottom-[2%] left-1/2 h-[90%] w-auto -translate-x-1/2",
  cookies: "left-1/2 top-[20%] h-auto w-[78%] -translate-x-1/2",
  cups: "bottom-[4%] left-1/2 h-[88%] w-auto -translate-x-1/2",
  drinks: "bottom-[2%] left-1/2 h-[92%] w-auto -translate-x-1/2",
};

// Build the four collection pages ahead of time so they open instantly
export function generateStaticParams() {
  return CATEGORIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  return { title: `${category ? category.name : "Collection not found"} — Sweetilo` };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return (
      <section className="shell flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="title">
          Collection <em>not found</em>
        </h1>
        <p className="mt-4 text-ink-soft">We don&apos;t bake that one yet. The full menu has everything we do.</p>
        <Link href="/menu" className="btn btn-primary mt-8">
          See the menu
        </Link>
      </section>
    );
  }

  const [first, ...rest] = category.name.split(" ");
  const products = PRODUCTS.filter((p) => p.category === category.id);
  const others = CATEGORIES.filter((c) => c.id !== category.id);

  return (
    <>
      <PageHero
        eyebrow="The collection"
        title={<>{first} <em>{rest.join(" ")}</em></>}
        image={{ ...category.cutout, alt: category.name, imageClass: IMAGE_CLASS[category.id] }}
        actions={<Link href="/menu" className="text-link">See the full menu</Link>}
      >
        {category.tagline}. Same-day dispatch across Lahore.
      </PageHero>

      <section className="shell pb-20 pt-8">
        <ProductGrid products={products} />
      </section>

      <section className="shell pb-16 lg:pb-24">
        <SectionHeading lead="More" lines={["Collections"]} className="mb-8" />
        <div className="grid gap-5 md:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other.id}
              href={`/category/${other.slug}`}
              className="group flex items-center gap-5 rounded-fold bg-lilac-pale p-6 pl-9 transition-colors duration-500 hover:bg-lilac-light"
            >
              <span className="flex h-24 w-24 shrink-0 items-center justify-center">
                <Image
                  src={other.cutout.src}
                  alt=""
                  width={other.cutout.width}
                  height={other.cutout.height}
                  sizes="96px"
                  className="max-h-full w-auto object-contain transition-transform duration-700 ease-fold group-hover:scale-105"
                />
              </span>
              <span className="flex-1 text-xl leading-tight tracking-[-0.02em]">{other.name}</span>
              <ArrowRight className="h-5 w-5 shrink-0 text-plum" strokeWidth={1.5} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
