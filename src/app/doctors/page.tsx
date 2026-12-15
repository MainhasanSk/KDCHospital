import Link from "next/link";
import Image from "next/image";
import { Stethoscope, Clock } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { DOCTORS } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Specialist Doctors | KDC Hospital, Kalgachia",
  description:
    "Meet the specialist doctors at KDC Hospital in Kalgachia, Barpeta, Assam, including Gynaecology, General Medicine, Diabetes Care, and General & Laparoscopic Surgery.",
  path: "/doctors",
});

export default function DoctorsPage() {
  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Our Doctors", path: "/doctors" },
          ]}
        />

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063B70]">
            Our Specialist Doctors
          </h1>
          <p className="text-slate-600">
            Consult experienced medical professionals at KDC Hospital,
            Kalgachia. Please confirm current consultation timings with our
            reception before visiting.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.slug}
              className="rounded-2xl border border-blue-100 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-44 sm:h-52 bg-gradient-to-br from-[#0866B2]/10 via-[#F0F8FF] to-[#16A9D5]/15 relative overflow-hidden">
                  {doctor.image ? (
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-[#0866B2]">
                      <Stethoscope className="h-10 w-10" />
                    </div>
                  )}
                </div>
                <div className="p-5 space-y-2">
                  <h2 className="text-lg font-bold text-[#063B70]">
                    {doctor.name}
                  </h2>
                  <p className="text-xs font-semibold text-[#0866B2]">
                    {doctor.qualifications}
                  </p>
                  <p className="text-sm text-slate-600">{doctor.speciality}</p>
                  <p className="text-xs text-slate-500 flex items-start gap-1.5 pt-1">
                    <Clock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#16A9D5]" />
                    <span>{doctor.scheduleNote}</span>
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 pt-0 grid grid-cols-1 gap-2">
                <Link
                  href={`/doctors/${doctor.slug}`}
                  className="inline-flex items-center justify-center rounded-xl border border-[#0866B2]/25 bg-[#F0F8FF] px-3 py-2 text-xs font-semibold text-[#0866B2] hover:bg-[#0866B2] hover:text-white transition-colors"
                >
                  View Profile
                </Link>
                <Link
                  href={`/book-appointment?doctor=${encodeURIComponent(
                    doctor.name
                  )}`}
                  className="inline-flex items-center justify-center rounded-xl bg-[#0866B2] px-3 py-2 text-xs font-semibold text-white hover:bg-[#063B70] transition-colors"
                >
                  Book
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
