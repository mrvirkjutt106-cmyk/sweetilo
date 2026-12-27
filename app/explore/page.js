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
          src: "/cutouts/cookies.webp",
          alt: "Molten chocolate chunk cookie broken in half",
          width: 792,
          height: 451,
          imageClass: "left-1/2 top-[20%] h-auto w-[78%] -translate-x-1/2",
        }}
        actions={<Link href="/menu" className="text-link text-plum">See the menu by collection</Link>}
      >
        Search by flavour or ingredient and add anything you like to your bucket.
      </PageHero>
      <MenuBrowser />
    </>
  );
}
