import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

export default function WhatsAppFAB() {
  return (
    <a
      href={whatsappLink(
        "Hi Sweetilo! I’m interested in ordering handcrafted treats from your cloud bakehouse in Lahore."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or chat on WhatsApp"
      className="fixed bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-cream/30 bg-plum text-cream shadow-lift transition-colors duration-300 hover:bg-plum-deep lg:bottom-8 lg:right-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
