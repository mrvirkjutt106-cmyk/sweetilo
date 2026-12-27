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
      className="fixed bottom-24 right-2 z-40 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-colors duration-300 hover:bg-[#1EBE5A] lg:bottom-8 lg:right-8 lg:h-[68px] lg:w-[68px]"
    >
      <WhatsAppIcon className="h-9 w-9" />
    </a>
  );
}
