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
          src: "/cutouts/cups.webp",
          alt: "Saffron tres leches in a glass jar, topped with cream and pistachio",
          width: 509,
          height: 748,
          imageClass: "bottom-[4%] left-1/2 h-[88%] w-auto -translate-x-1/2",
        }}
      >
        Cakes, cookies, dessert cups and glass bottle milks, made with French butter, Belgian
        chocolate and pure dairy.
      </PageHero>
      <MenuBrowser grouped />
    </>
  );
}
