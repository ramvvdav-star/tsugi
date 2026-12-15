import { Phone } from "lucide-react";
import { useLocation } from "react-router-dom";
import WhatsAppIcon from "./WhatsAppIcon";
import { buildWhatsAppDirectUrl } from "@/lib/whatsapp";

export default function FloatingButtons() {
  const location = useLocation();
  const isNoida = location.pathname.includes("noida");
  const phoneNumber = isNoida ? "+917987059430" : "+919217179762";
  const whatsappUrl = buildWhatsAppDirectUrl(
    "Hello Demo! I would like to enquire about your courses and services."
  );

  return (
    <div className="fixed bottom-24 md:bottom-28 right-4 md:right-6 z-50 flex flex-col gap-3 md:gap-4" data-testid="floating-buttons">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-2xl hover:-translate-y-1.5 hover:scale-110 transition-all duration-300 floating-pulse cursor-pointer"
        data-testid="whatsapp-btn"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon className="w-6 h-6 md:w-7 md:h-7 text-white transition-transform duration-300 group-hover:rotate-12" />
      </a>

      <a
        href={`tel:${phoneNumber}`}
        className="group w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#84CC16] flex items-center justify-center shadow-lg hover:shadow-2xl hover:-translate-y-1.5 hover:scale-110 transition-all duration-300"
        data-testid="call-btn"
        title="Call Now"
        aria-label="Call Now"
      >
        <Phone className="w-5 h-5 md:w-6 md:h-6 text-black transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
      </a>
    </div>
  );
}
