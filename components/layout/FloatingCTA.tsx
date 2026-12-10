import { MessageCircle, Phone } from "lucide-react";
import { booking, salon } from "@/lib/salon";

/**
 * Floating appointment shortcut.
 * - Verified WhatsApp configured → WhatsApp button on all screens.
 * - Otherwise → phone button, mobile only (desktop already has the header CTA).
 */
export default function FloatingCTA() {
  const whatsapp = booking.viaWhatsApp;
  const Icon = whatsapp ? MessageCircle : Phone;

  return (
    <a
      href={booking.href}
      {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={
        whatsapp
          ? "Book an appointment on WhatsApp"
          : `Call to book an appointment: ${salon.phone.display}`
      }
      className={`fixed bottom-5 right-5 z-30 flex size-14 items-center justify-center rounded-full bg-ink text-paper shadow-[0_10px_40px_-8px_rgba(0,0,0,0.5)] ring-1 ring-champagne/60 transition-all duration-500 hover:-translate-y-1 hover:bg-champagne hover:text-ink sm:bottom-8 sm:right-8 ${
        whatsapp ? "" : "lg:hidden"
      }`}
    >
      <Icon className="size-6" strokeWidth={1.5} aria-hidden />
    </a>
  );
}
