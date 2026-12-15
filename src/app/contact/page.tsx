import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { HOSPITAL_INFO } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us | KDC Hospital, Kalgachia, Barpeta, Assam",
  description:
    "Contact KDC Hospital in Kalgachia, Barpeta, Assam – 781319. Call +91 6000067151 or +91 9101338805, email kdclaboratory2018@gmail.com, or get directions.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello KDC Hospital, I have an enquiry."
  )}`;

  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]}
        />

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063B70]">
            Contact KDC Hospital
          </h1>
          <p className="text-slate-600">
            Reach out to our reception team for appointments, doctor schedules,
            or diagnostic enquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-blue-100 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-start gap-3.5">
              <MapPin className="h-5 w-5 text-[#0866B2] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-[#063B70]">Address</h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  {HOSPITAL_INFO.address.full}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="h-5 w-5 text-[#0866B2] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-[#063B70]">
                  Phone Numbers
                </h2>
                <div className="flex flex-col space-y-1 mt-0.5">
                  {HOSPITAL_INFO.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={p.href}
                      className="text-sm font-semibold text-[#0866B2] hover:underline"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="h-5 w-5 text-[#0866B2] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-[#063B70]">Email</h2>
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="text-sm text-[#0866B2] hover:underline mt-0.5 block break-all"
                >
                  {HOSPITAL_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#063B70]"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-3xl border border-blue-100 shadow-sm bg-white">
              <iframe
                title="KDC Hospital Kalgachia Map"
                src={HOSPITAL_INFO.googleMapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
