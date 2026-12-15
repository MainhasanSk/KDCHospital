"use client";

import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospital";

export default function FloatingMobileActions() {
  const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello KDC Hospital, I would like to enquire about an appointment."
  )}`;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-blue-100 shadow-[0_-4px_20px_rgba(6,59,112,0.08)] px-3 py-2"
      role="region"
      aria-label="Quick Contact Actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={HOSPITAL_INFO.phones[0].href}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-[#F0F8FF] border border-[#0866B2]/20 py-2.5 text-xs font-semibold text-[#0866B2]"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <Link
          href="/book-appointment"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-[#0866B2] py-2.5 text-xs font-semibold text-white"
        >
          <CalendarCheck className="h-4 w-4" />
          Book
        </Link>
      </div>
    </div>
  );
}
