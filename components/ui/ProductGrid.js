import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/ui/Reveal";

export default function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-2 gap-x-2.5 gap-y-8 sm:gap-x-7 md:grid-cols-3 md:gap-y-14 xl:grid-cols-4">
      {products.map((product, i) => (
        <Reveal key={product.id} delay={(i % 4) * 70} className="h-full">
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  );
}
