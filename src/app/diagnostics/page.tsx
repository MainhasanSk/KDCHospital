import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { DynamicIcon } from "@/components/IconMap";
import { FACILITIES, HOSPITAL_INFO } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Diagnostic Services – Ultrasound, Digital X-Ray, Lab & ECG | KDC Hospital",
  description:
    "Reliable diagnostic centre in Kalgachia, Barpeta: Ultrasonography, Digital X-Ray, Fully Automated Laboratory, and Automated ECG at KDC Hospital.",
  path: "/diagnostics",
});

export default function DiagnosticsPage() {
  const diagnostics = FACILITIES.filter((f) => f.category === "Diagnostic");

  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Diagnostic Services", path: "/diagnostics" },
          ]}
        />

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063B70]">
            Diagnostic Services in Kalgachia
          </h1>
          <p className="text-slate-600">
            Accurate and timely diagnostic testing to support specialist
            consultations and treatment planning.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {diagnostics.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white p-7 border border-blue-100 shadow-xs space-y-3"
            >
              <div className="h-12 w-12 rounded-xl bg-[#0866B2]/10 text-[#0866B2] flex items-center justify-center">
                <DynamicIcon name={item.iconName} className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-[#063B70]">{item.name}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.shortDescription}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-white border border-blue-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#063B70]">
              Need a Diagnostic Test?
            </h2>
            <p className="text-sm text-slate-600">
              Call our reception or book an enquiry online.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={HOSPITAL_INFO.phones[0].href}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0866B2]/25 bg-[#F0F8FF] px-5 py-2.5 text-sm font-semibold text-[#0866B2]"
            >
              <Phone className="h-4 w-4" />
              {HOSPITAL_INFO.phones[0].display}
            </a>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Enquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
