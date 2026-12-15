import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { HOSPITAL_INFO } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About KDC Hospital | Multispeciality Hospital in Kalgachia, Barpeta",
  description:
    "Learn about KDC Hospital in Kalgachia, Barpeta, Assam — our mission, multispeciality departments, diagnostic facilities, and patient-focused care.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "About KDC Hospital", path: "/about" },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-4">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063B70]">
              About KDC Hospital, Kalgachia
            </h1>
            <p className="text-slate-600 leading-relaxed">
              KDC Hospital is a multispeciality hospital located in Kalgachia,
              Barpeta, Assam (781319). Our goal is to make dependable,
              compassionate, and accessible healthcare available to families in
              Kalgachia, Barpeta, Barpeta Road, and surrounding areas.
            </p>
            <p className="text-slate-600 leading-relaxed">
              With specialist consultations, modern diagnostic services, an
              equipped Operation Theatre, inpatient wards and cabins, and
              maternity &amp; NICU support, we strive to deliver attentive care
              under one roof.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Multispeciality consultations",
                "Ultrasonography & Digital X-Ray",
                "Fully Automated Laboratory & ECG",
                "30-bedded IPD & 5 Cabins",
                "Maternity & NICU facilities",
                "Patient-centred approach",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-[#16A9D5] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#063B70] transition-colors"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0866B2]/25 bg-[#F0F8FF] px-5 py-3 text-sm font-semibold text-[#0866B2] hover:bg-[#0866B2] hover:text-white transition-colors"
              >
                Meet Our Doctors
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-blue-100 shadow-lg">
              <Image
                src="/images/hospital/building.jpg"
                alt="KDC Hospital Building, Kalgachia"
                fill
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-slate-500 text-center">
              {HOSPITAL_INFO.address.full}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
