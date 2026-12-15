import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Globe, Share2, MessageCircle } from "lucide-react";
import { DEPARTMENTS, HOSPITAL_INFO } from "@/data/hospital";

export default function Footer() {
  return (
    <footer className="bg-[#063B70] text-white pt-16 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-white p-1">
                <Image
                  src="/images/hospital/kdc-logo.jpg"
                  alt="KDC Hospital Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="block text-xl font-bold text-white">KDC Hospital</span>
                <span className="block text-xs text-[#16A9D5] font-medium">
                  {HOSPITAL_INFO.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-blue-100/90 leading-relaxed">
              {HOSPITAL_INFO.shortDescription}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#facebook"
                aria-label="KDC Hospital Facebook"
                className="h-9 w-9 rounded-lg bg-white/10 hover:bg-[#16A9D5] flex items-center justify-center transition-colors"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="#instagram"
                aria-label="KDC Hospital Instagram"
                className="h-9 w-9 rounded-lg bg-white/10 hover:bg-[#16A9D5] flex items-center justify-center transition-colors"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KDC Hospital WhatsApp"
                className="h-9 w-9 rounded-lg bg-white/10 hover:bg-[#16A9D5] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#16A9D5] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About KDC Hospital
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-white transition-colors">
                  Our Specialist Doctors
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-white transition-colors">
                  Medical Facilities
                </Link>
              </li>
              <li>
                <Link href="/diagnostics" className="hover:text-white transition-colors">
                  Diagnostic Services
                </Link>
              </li>
              <li>
                <Link
                  href="/maternity-child-care"
                  className="hover:text-white transition-colors"
                >
                  Maternity &amp; Child Care
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Hospital Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/book-appointment"
                  className="hover:text-white transition-colors"
                >
                  Book an Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Medical Departments */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#16A9D5] mb-4">
              Medical Departments
            </h3>
            <ul className="space-y-2.5 text-sm text-blue-100">
              {DEPARTMENTS.slice(0, 7).map((dept) => (
                <li key={dept.slug}>
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#16A9D5] mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3.5 text-sm text-blue-100">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#16A9D5] shrink-0 mt-0.5" />
                <span>{HOSPITAL_INFO.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#16A9D5] shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1">
                  {HOSPITAL_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.href}
                      className="hover:text-white transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#16A9D5] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {HOSPITAL_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200">
          <p>
            © 2026 KDC Hospital, Kalgachia. All rights reserved.{" "}
            <span className="text-white font-medium">{HOSPITAL_INFO.tagline}</span>
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
