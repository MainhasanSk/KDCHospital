import Link from "next/link";
import { CheckCircle2, CalendarCheck, HeartHandshake } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Maternity & Child Care | NICU & Delivery in Kalgachia | KDC Hospital",
  description:
    "Comprehensive maternity and newborn care at KDC Hospital, Kalgachia: Gynaecology consultations, antenatal care, normal & caesarean delivery, and NICU facilities.",
  path: "/maternity-child-care",
});

export default function MaternityChildCarePage() {
  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Maternity & Child Care", path: "/maternity-child-care" },
          ]}
        />

        <div className="rounded-3xl bg-white border border-blue-100 p-6 sm:p-10 shadow-sm space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F8FF] px-3.5 py-1 text-xs font-semibold text-[#0866B2]">
            <HeartHandshake className="h-4 w-4 text-[#16A9D5]" />
            Maternity &amp; Newborn Care
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063B70]">
            Comprehensive Care for Mothers and Newborns
          </h1>
          <p className="text-slate-600 leading-relaxed">
            KDC Hospital provides dedicated maternity and child healthcare in
            Kalgachia, supporting expectant mothers from antenatal check-ups
            through delivery and newborn care.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              "Gynaecology & Obstetrics Consultations",
              "Antenatal Care & Obstetric Ultrasonography",
              "Normal Delivery Facilities",
              "Caesarean Delivery Facilities",
              "Neonatal Intensive Care Unit (NICU)",
              "Postnatal & Newborn Monitoring",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-[#F0F8FF] p-4 text-sm font-medium text-[#063B70]"
              >
                <CheckCircle2 className="h-5 w-5 text-[#16A9D5] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/book-appointment?department=Gynaecology%20%26%20Obstetrics"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-6 py-3 text-sm font-semibold text-white hover:bg-[#063B70] transition-colors"
            >
              <CalendarCheck className="h-4 w-4" />
              Consult Our Specialists
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
