"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospital";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Departments", href: "/departments" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-blue-100 bg-white/95 backdrop-blur-md shadow-xs">
      {/* Top utility bar */}
      <div className="hidden md:block bg-[#063B70] text-white text-xs py-1.5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <p className="text-blue-100">
            KDC Hospital, Kalgachia, Barpeta, Assam – 781319 &nbsp;|&nbsp;{" "}
            <span className="text-white font-medium">{HOSPITAL_INFO.tagline}</span>
          </p>
          <div className="flex items-center gap-4">
            <a
              href={HOSPITAL_INFO.phones[0].href}
              className="hover:text-[#16A9D5] transition-colors flex items-center gap-1"
            >
              <Phone className="h-3 w-3" />
              {HOSPITAL_INFO.phones[0].display}
            </a>
            <a
              href={HOSPITAL_INFO.phones[1].href}
              className="hover:text-[#16A9D5] transition-colors"
            >
              {HOSPITAL_INFO.phones[1].display}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="relative h-11 w-11 md:h-12 md:w-12 overflow-hidden rounded-xl border border-blue-100 bg-white p-0.5 shadow-xs">
              <Image
                src="/images/hospital/kdc-logo.jpg"
                alt="KDC Hospital Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <span className="block text-lg md:text-xl font-bold tracking-tight text-[#063B70]">
                KDC Hospital
              </span>
              <span className="block text-[11px] font-medium text-[#0866B2] -mt-0.5">
                Kalgachia, Barpeta
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#F0F8FF] text-[#0866B2] font-semibold"
                      : "text-slate-700 hover:text-[#0866B2] hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={HOSPITAL_INFO.phones[0].href}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0866B2]/25 bg-[#F0F8FF] px-3.5 py-2.5 text-sm font-semibold text-[#0866B2] hover:bg-[#0866B2] hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0866B2] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#063B70] transition-colors"
            >
              <CalendarCheck className="h-4 w-4" />
              Book an Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-[#063B70] hover:bg-[#F0F8FF] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-blue-100 bg-white px-4 pb-6 pt-3 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                    active
                      ? "bg-[#F0F8FF] text-[#0866B2] font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 pt-4 border-t border-slate-100">
            <a
              href={HOSPITAL_INFO.phones[0].href}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0866B2] bg-[#F0F8FF] px-3 py-2.5 text-sm font-semibold text-[#0866B2]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <Link
              href="/book-appointment"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0866B2] px-3 py-2.5 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
