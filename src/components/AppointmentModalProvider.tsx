"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import AppointmentForm from "@/components/AppointmentForm";

export default function AppointmentModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultDepartment, setDefaultDepartment] = useState("");
  const [defaultDoctor, setDefaultDoctor] = useState("");

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/book-appointment")) return;

      e.preventDefault();
      e.stopPropagation();
      const url = new URL(href, window.location.origin);
      setDefaultDepartment(url.searchParams.get("department") || "");
      setDefaultDoctor(url.searchParams.get("doctor") || "");
      setIsOpen(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("click", handleDocumentClick, true);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-slate-950/70 p-3 sm:p-4 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Book an Appointment"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-8 shadow-2xl border border-blue-100 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close appointment form"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#F0F8FF] text-[#063B70] flex items-center justify-center hover:bg-[#0866B2] hover:text-white transition-colors"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div className="mb-3 sm:mb-6 pr-8 space-y-0.5 sm:space-y-1">
              <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0866B2]">
                KDC Hospital, Kalgachia
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#063B70]">
                Book an Appointment
              </h2>
              <p className="hidden sm:block text-sm text-slate-600">
                Submit your enquiry below. Our reception team will contact you
                to confirm your consultation slot.
              </p>
            </div>

            <AppointmentForm
              key={`${defaultDepartment}-${defaultDoctor}`}
              defaultDepartment={defaultDepartment}
              defaultDoctor={defaultDoctor}
            />
          </div>
        </div>
      )}
    </>
  );
}
