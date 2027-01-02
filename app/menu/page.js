import MenuBrowser from "@/components/MenuBrowser";
import PageHero from "@/components/ui/PageHero";

export const metadata = { title: "Our Homemade Menu", description: "Cakes, chicken bread, nuggets, fries, and brownies. Explore Sweetilo’s homemade favourites and request your order on WhatsApp." };

export default function MenuPage() {
  return <><PageHero eyebrow="From our home kitchen" title="Good things, made at home.">A celebration cake, a savoury bite, or a little chocolate happiness. Five homemade favourites, each made with care and a personal touch.</PageHero><MenuBrowser /></>;
}
