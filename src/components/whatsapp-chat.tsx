import { MessageCircle } from "lucide-react";

const whatsappUrl =
  "https://wa.me/2348066448403?text=Hello%20Ratsonbase%2C%20I%27d%20like%20to%20make%20an%20enquiry.";

export function WhatsAppChat() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ratsonbase on WhatsApp"
      className="group fixed bottom-5 right-5 z-[90] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_28px_rgba(0,0,0,.22)] transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#1fbd5b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/35 sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
    >
      <MessageCircle size={27} strokeWidth={2.2} />
      <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-lg bg-[#08082f] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat with us on WhatsApp
      </span>
    </a>
  );
}
