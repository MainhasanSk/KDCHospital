import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { DynamicIcon } from "@/components/IconMap";
import { DEPARTMENTS } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Departments & Specialities | KDC Hospital, Kalgachia",
  description:
    "Explore medical departments at KDC Hospital in Kalgachia, Barpeta, Assam: General Medicine, Gynaecology & Obstetrics, General & Laparoscopic Surgery, Orthopaedics, Paediatrics, and Diabetes Care.",
  path: "/departments",
});

export default function DepartmentsPage() {
  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Departments & Specialities", path: "/departments" },
          ]}
        />

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063B70]">
            Departments &amp; Medical Specialities
          </h1>
          <p className="text-slate-600">
            Multispeciality consultations and care available under one roof at
            KDC Hospital, Kalgachia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.slug}
              className="rounded-2xl bg-white p-6 border border-blue-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-12 w-12 rounded-xl bg-[#F0F8FF] text-[#0866B2] flex items-center justify-center mb-4">
                  <DynamicIcon name={dept.iconName} className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-[#063B70] mb-2">
                  {dept.name}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {dept.shortDescription}
                </p>
              </div>
              <Link
                href={`/departments/${dept.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866B2] hover:text-[#063B70]"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
