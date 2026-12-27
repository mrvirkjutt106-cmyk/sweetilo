import PageHero from "@/components/ui/PageHero";
import MenuBrowser from "@/components/MenuBrowser";

export const metadata = { title: "Our Menu — Sweetilo" };

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Four collections"
        title={<>The Full <em>Menu</em></>}
        image={{
          src: "/cutouts/menu-group.webp",
          alt: "Ganache cake, chunk cookies, a tres leches cup and a bottle of pistachio milk",
          width: 932,
          height: 820,
          imageClass: "bottom-[6%] left-1/2 h-[80%] w-auto max-w-none -translate-x-1/2 lg:bottom-[1%] lg:h-[95%]",
        }}
      >
        Cakes, cookies, dessert cups and glass bottle milks, made with French butter, Belgian
        chocolate and pure dairy.
      </PageHero>
      <MenuBrowser grouped />
    </>
  );
}
