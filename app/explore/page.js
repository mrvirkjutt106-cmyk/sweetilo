import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import MenuBrowser from "@/components/MenuBrowser";

export const metadata = { title: "Explore — Sweetilo" };

export default function ExplorePage() {
  return (
    <>
      <PageHero
        eyebrow="Find your favourite"
        title={<>Explore Every <em>Treat</em></>}
        image={{
          src: "/cutouts/milk-and-cookies.webp",
          alt: "Bottle of pistachio milk with molten chocolate chunk cookies",
          width: 597,
          height: 860,
          imageClass: "bottom-[2%] left-1/2 h-[90%] w-auto -translate-x-1/2",
        }}
        actions={<Link href="/menu" className="text-link text-plum">See the menu by collection</Link>}
      >
        Search by flavour or ingredient and add anything you like to your bucket.
      </PageHero>
      <MenuBrowser />
    </>
  );
}
