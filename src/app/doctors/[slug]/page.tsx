import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Stethoscope, Clock, CalendarCheck, Phone, ArrowLeft } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { DOCTORS, HOSPITAL_INFO } from "@/data/hospital";
import { buildMetadata, getPhysicianJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return DOCTORS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = DOCTORS.find((d) => d.slug === slug);
  if (!doctor) {
    return buildMetadata({
      title: "Doctor Not Found | KDC Hospital",
      description: "Doctor profile at KDC Hospital, Kalgachia.",
      path: `/doctors/${slug}`,
    });
  }
  return buildMetadata({
    title: doctor.seoTitle,
    description: doctor.seoDescription,
    path: `/doctors/${doctor.slug}`,
  });
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = DOCTORS.find((d) => d.slug === slug);
  if (!doctor) notFound();

  const physicianJsonLd = getPhysicianJsonLd(doctor);

  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Our Doctors", path: "/doctors" },
            { name: doctor.name, path: `/doctors/${doctor.slug}` },
          ]}
        />

        <div className="rounded-3xl bg-white border border-blue-100 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-6 border-b border-slate-100">
            <div className="h-28 w-28 shrink-0 rounded-2xl bg-[#F0F8FF] border border-blue-100 overflow-hidden relative flex items-center justify-center text-[#0866B2]">
              {doctor.image ? (
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  sizes="112px"
                  className="object-cover object-top"
                />
              ) : (
                <Stethoscope className="h-12 w-12" />
              )}
            </div>
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#063B70]">
                {doctor.name}
              </h1>
              <p className="text-sm font-semibold text-[#0866B2]">
                {doctor.qualifications}
              </p>
              <p className="text-base text-slate-700 font-medium">
                {doctor.speciality}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#063B70]">About</h2>
            <p className="text-slate-600 leading-relaxed">{doctor.bio}</p>
          </div>

          <div className="rounded-2xl bg-[#F0F8FF] border border-blue-100 p-4 flex items-start gap-3">
            <Clock className="h-5 w-5 text-[#0866B2] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-[#063B70]">
                Consultation Schedule
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                {doctor.scheduleNote}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/book-appointment?doctor=${encodeURIComponent(doctor.name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-6 py-3 text-sm font-semibold text-white hover:bg-[#063B70] transition-colors"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </Link>
            <a
              href={HOSPITAL_INFO.phones[0].href}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0866B2]/25 bg-[#F0F8FF] px-5 py-3 text-sm font-semibold text-[#0866B2] hover:bg-[#0866B2] hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call Reception
            </a>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0866B2] ml-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              All Doctors
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
