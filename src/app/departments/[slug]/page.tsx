import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, CalendarCheck, ArrowLeft } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { DynamicIcon } from "@/components/IconMap";
import { DEPARTMENTS } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return DEPARTMENTS.map((dept) => ({ slug: dept.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dept = DEPARTMENTS.find((d) => d.slug === slug);
  if (!dept) {
    return buildMetadata({
      title: "Department Not Found | KDC Hospital",
      description: "Medical department at KDC Hospital, Kalgachia.",
      path: `/departments/${slug}`,
    });
  }
  return buildMetadata({
    title: dept.seoTitle,
    description: dept.seoDescription,
    path: `/departments/${dept.slug}`,
  });
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = DEPARTMENTS.find((d) => d.slug === slug);
  if (!dept) notFound();

  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Departments", path: "/departments" },
            { name: dept.name, path: `/departments/${dept.slug}` },
          ]}
        />

        <div className="rounded-3xl bg-white border border-blue-100 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-[#F0F8FF] text-[#0866B2] flex items-center justify-center">
              <DynamicIcon name={dept.iconName} className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#063B70]">
                {dept.name}
              </h1>
              <p className="text-sm text-[#0866B2] font-medium">
                KDC Hospital, Kalgachia, Barpeta
              </p>
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed">{dept.overview}</p>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#063B70]">
              Key Services Available
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dept.services.map((service) => (
                <div
                  key={service}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F0F8FF] p-3.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#16A9D5] shrink-0 mt-0.5" />
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/book-appointment?department=${encodeURIComponent(
                dept.name
              )}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-6 py-3 text-sm font-semibold text-white hover:bg-[#063B70] transition-colors"
            >
              <CalendarCheck className="h-4 w-4" />
              Book {dept.name} Consultation
            </Link>
            <Link
              href="/departments"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0866B2] ml-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              All Departments
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
