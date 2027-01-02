import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { CATEGORIES, PRODUCTS } from "@/data/data";
import ProductOrder from "@/components/ProductOrder";

export function generateStaticParams() { return CATEGORIES.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = CATEGORIES.find((item) => item.slug === slug);
  return { title: category ? `Homemade ${category.name}` : "Menu", description: category?.tagline };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  if (["cookies", "cups", "drinks"].includes(slug)) redirect("/menu");
  const category = CATEGORIES.find((item) => item.slug === slug);
  if (!category) notFound();
  const product = PRODUCTS.find((item) => item.category === category.id);

  return (
    <>
      <section className="shell pb-14 pt-7 md:pb-20 md:pt-10">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-3 text-sm text-ink-soft"><Link href="/menu" className="py-2 hover:text-plum">Our menu</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-plum">{category.name}</span></nav>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div className="photo-frame aspect-square rounded-[28px]">
            <Image src={product.image} alt={product.name} fill priority sizes="(min-width: 768px) 48vw, 95vw" className="object-cover" />
          </div>
          <div>
            <p className="eyebrow">{category.kind === "sweet" ? "A little homemade sweetness" : "Homemade savoury goodness"}</p>
            <h1 className="title mt-3">{product.name}</h1>
            <p className="mt-4 font-serif text-2xl text-plum-mid">{category.tagline}</p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">{product.description}</p>
            <ProductOrder key={product.id} product={product} />
            {category.id === "cakes" && <Link href="/custom-order" className="text-link mt-5">Have a special design in mind? Plan a custom cake.</Link>}
          </div>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-ink-soft">Image is illustrative. Please share any allergies or dietary requirements before ordering.</p>
      </section>
      <section className="border-t border-plum/10 bg-lilac-mist py-12 md:py-16">
        <div className="shell">
          <p className="eyebrow">A little more to love</p><h2 className="mt-3 font-serif text-4xl tracking-[-0.03em]">Something else for the table?</h2>
          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {CATEGORIES.filter((item) => item.id !== category.id).map((item) => <Link key={item.id} href={`/category/${item.slug}`} className="group"><div className="photo-frame aspect-[4/3] rounded-2xl"><Image src={item.image} alt={item.name} fill sizes="(min-width: 1024px) 25vw, 45vw" className="menu-photo object-cover" /></div><h3 className="mt-3 font-serif text-2xl group-hover:text-plum">{item.name}</h3></Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
