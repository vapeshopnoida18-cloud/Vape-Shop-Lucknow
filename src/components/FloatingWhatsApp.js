import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "919829593886";

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Vape Shop Lucknow, I would like to place an order."
  )}`;

  return (
    <aside
      aria-label="WhatsApp Contact"
      className="fixed bottom-6 right-6 z-50 flex items-center group"
    >
      {/* Tooltip on desktop hover */}
      <span className="hidden md:inline-block mr-3 px-3.5 py-1.5 bg-[#1e2223] text-white text-xs font-semibold rounded-full shadow-lg border border-[#C9A24D]/40 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 pointer-events-none whitespace-nowrap">
        Order on WhatsApp
      </span>

      {/* WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat and Order on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.45)] hover:bg-[#20ba5a] hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        {/* Subtle Pulse Glow */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-35 pointer-events-none"
          aria-hidden="true"
        />

        {/* WhatsApp Icon */}
        <FaWhatsapp
          className="w-8 h-8 relative z-10 drop-shadow-sm"
          aria-hidden="true"
        />

        {/* Active Online Indicator */}
        <span
          className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-300 border-2 border-white rounded-full z-20 shadow-sm"
          aria-hidden="true"
        />
      </a>
    </aside>
  );
}

