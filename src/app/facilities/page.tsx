import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { DynamicIcon } from "@/components/IconMap";
import { FACILITIES } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Medical Facilities | KDC Hospital, Kalgachia, Barpeta",
  description:
    "Explore medical facilities at KDC Hospital, Kalgachia: Ultrasonography, Digital X-Ray, Automated Laboratory, ECG, Operation Theatre, IPD, NICU, and Maternity Care.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Medical Facilities", path: "/facilities" },
          ]}
        />

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063B70]">
            Medical Facilities at KDC Hospital
          </h1>
          <p className="text-slate-600">
            Diagnostic, surgical, inpatient, and maternity facilities designed
            to support quality patient care in Kalgachia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACILITIES.map((facility) => (
            <div
              key={facility.name}
              className="rounded-2xl bg-white p-6 border border-blue-100 shadow-xs"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="h-11 w-11 rounded-xl bg-[#F0F8FF] text-[#0866B2] flex items-center justify-center">
                  <DynamicIcon name={facility.iconName} className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F0F8FF] text-[#0866B2]">
                  {facility.category}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#063B70] mb-2">
                {facility.name}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {facility.shortDescription}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/book-appointment"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-6 py-3 text-sm font-semibold text-white hover:bg-[#063B70] transition-colors"
          >
            <CalendarCheck className="h-4 w-4" />
            Book a Consultation or Diagnostic Enquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
