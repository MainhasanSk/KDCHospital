import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Building2,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  Microscope,
  HeartHandshake,
  Clock,
} from "lucide-react";
import {
  DEPARTMENTS,
  DOCTORS,
  FACILITIES,
  HOSPITAL_INFO,
} from "@/data/hospital";
import { DynamicIcon } from "@/components/IconMap";
import GalleryGrid from "@/components/GalleryGrid";
import AppointmentForm from "@/components/AppointmentForm";
import DoctorCarousel from "@/components/DoctorCarousel";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "KDC Hospital | Multispeciality Hospital in Kalgachia, Barpeta, Assam",
  description:
    "Welcome to KDC Hospital, Kalgachia, Barpeta, Assam. Quality healthcare, specialist doctors, ultrasonography, digital X-ray, automated lab, operation theatre, IPD, and NICU.",
  path: "/",
});

export default function HomePage() {
  const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello KDC Hospital, I would like to enquire about consultations and services."
  )}`;

  return (
    <div className="overflow-x-hidden">
      {/* Section 2: Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24">
        {/* Background Image & Overlay */}
        <Image
          src="/images/hospital/building.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#F0F8FF]/95 via-[#F0F8FF]/90 to-white/80"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-blue-100 px-3.5 py-1.5 text-xs font-semibold text-[#0866B2] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#16A9D5]" />
                Multispeciality Hospital • Kalgachia, Barpeta, Assam
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#063B70] leading-[1.15]">
                Quality Healthcare, Compassionate Care –{" "}
                <span className="text-[#0866B2]">All Under One Roof</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Welcome to KDC Hospital, Kalgachia. We are committed to providing
                accessible, reliable and quality healthcare through experienced
                medical professionals, modern diagnostic facilities and
                patient-focused services.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#063B70] transition-colors"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book an Appointment
                </Link>
                <Link
                  href="/departments"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0866B2]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#063B70] hover:bg-[#F0F8FF] transition-colors"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-4 border-t border-blue-100">
                {[
                  {
                    icon: Stethoscope,
                    title: "OPD Facilities",
                    subtitle: "Expert Consultation & Diagnostics",
                    badgeBg: "bg-[#0866B2] text-white shadow-sm shadow-[#0866B2]/30",
                  },
                  {
                    icon: BedDouble,
                    title: "IPD Facilities",
                    subtitle: "Comfortable Stay & Care",
                    badgeBg: "bg-emerald-600 text-white shadow-sm shadow-emerald-600/30",
                  },
                  {
                    icon: HeartHandshake,
                    title: "OBS & GYNE",
                    subtitle: "Obs, Gyne & General Surgery",
                    badgeBg: "bg-rose-600 text-white shadow-sm shadow-rose-600/30",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white/95 backdrop-blur-xs border border-blue-100 p-2.5 sm:p-3.5 text-center shadow-xs hover:shadow-md transition-all flex flex-col items-center"
                  >
                    <div
                      className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full ${item.badgeBg} mb-2`}
                    >
                      <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="block text-[11px] sm:text-xs font-bold text-[#063B70] leading-tight">
                      {item.title}
                    </span>
                    <span className="hidden sm:block text-[11px] text-slate-600 leading-snug mt-1">
                      {item.subtitle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-4 border-white shadow-xl bg-slate-100">
                  <Image
                    src="/images/hospital/building.jpg"
                    alt="KDC Hospital Building in Kalgachia, Barpeta, Assam"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 sm:right-4 rounded-2xl bg-white/95 backdrop-blur-sm p-4 shadow-lg border border-blue-50 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0866B2]">
                      KDC Hospital, Kalgachia
                    </p>
                    <p className="text-sm font-bold text-[#063B70]">
                      {HOSPITAL_INFO.tagline}
                    </p>
                  </div>
                  <a
                    href={HOSPITAL_INFO.phones[0].href}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#0866B2] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#063B70]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Hospital Introduction */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-blue-100 shadow-lg">
                <Image
                  src="/images/hospital/reception.jpg"
                  alt="KDC Hospital Reception and Patient Helpdesk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#16A9D5]">
                About KDC Hospital
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#063B70]">
                Your Trusted Healthcare Partner in Kalgachia
              </h2>
              <p className="text-slate-600 leading-relaxed">
                KDC Hospital is a multispeciality healthcare institution serving
                families across Kalgachia, Barpeta, Barpeta Road, and nearby
                communities in Assam. We bring together specialist doctors,
                reliable diagnostics, and attentive inpatient care in a clean,
                welcoming environment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Patient-focused healthcare",
                  "Specialist consultations",
                  "Diagnostic services",
                  "Surgical facilities",
                  "Maternity and newborn care",
                  "Inpatient services (IPD)",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-[#16A9D5] shrink-0" />
                    <span className="text-sm font-medium text-slate-700">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F0F8FF] border border-[#0866B2]/20 px-5 py-3 text-sm font-semibold text-[#0866B2] hover:bg-[#0866B2] hover:text-white transition-colors"
                >
                  Read More About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-14 lg:py-20 bg-gradient-to-br from-[#F0F8FF] via-white to-blue-50/60 border-y border-blue-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-blue-100 p-6 sm:p-10 shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 flex justify-center">
                <div className="relative h-56 w-56 sm:h-64 sm:w-64 overflow-hidden rounded-3xl border-4 border-[#F0F8FF] shadow-lg bg-slate-100">
                  <Image
                    src="/images/hospital/founder-shirajul-islam.jpg"
                    alt="Shirajul Islam – Founder, KDC Hospital, Kalgachia"
                    fill
                    sizes="(max-width: 768px) 224px, 256px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="md:col-span-8 space-y-4 text-center md:text-left">
                <span className="inline-block rounded-full bg-[#F0F8FF] border border-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#0866B2]">
                  Founder&apos;s Message
                </span>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#063B70]">
                    Shirajul Islam
                  </h2>
                  <p className="text-sm font-semibold text-[#16A9D5] mt-0.5">
                    Founder, KDC Hospital, Kalgachia
                  </p>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  &ldquo;Our vision behind establishing KDC Hospital in
                  Kalgachia is to bring reliable, compassionate, and
                  multispeciality healthcare closer to the people of Barpeta and
                  surrounding communities — ensuring every patient receives
                  respectful care and modern diagnostic support under one
                  roof.&rdquo;
                </p>
                <p className="text-xs font-semibold text-[#0866B2]">
                  {HOSPITAL_INFO.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Medical Specialities */}
      <section className="py-16 lg:py-24 bg-[#F0F8FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0866B2]">
              Medical Departments
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#063B70]">
              Our Medical Specialities
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Comprehensive clinical departments designed to meet the healthcare
              needs of individuals and families in Kalgachia and Barpeta.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.slug}
                className="group rounded-2xl bg-white p-6 border border-blue-100 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-12 w-12 rounded-xl bg-[#F0F8FF] text-[#0866B2] flex items-center justify-center mb-4 group-hover:bg-[#0866B2] group-hover:text-white transition-colors">
                    <DynamicIcon name={dept.iconName} className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#063B70] mb-2">
                    {dept.name}
                  </h3>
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
      </section>

      {/* Section 5: Meet Our Specialist Doctors */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#16A9D5]">
                Expert Medical Team
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#063B70]">
                Meet Our Specialist Doctors
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Dedicated medical professionals serving patients with care and
                clinical expertise.
              </p>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866B2] hover:text-[#063B70]"
            >
              View All Doctors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <DoctorCarousel doctors={DOCTORS} />
        </div>
      </section>

      {/* Section 6: Advanced Medical Facilities */}
      <section className="py-16 lg:py-24 bg-[#F0F8FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0866B2]">
              Hospital Services
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#063B70]">
              Modern Healthcare Facilities at KDC Hospital
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Equipped with essential diagnostic, surgical, inpatient, and
              maternity facilities to support timely medical care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {FACILITIES.map((facility) => (
              <div
                key={facility.name}
                className="rounded-2xl bg-white p-5 border border-blue-100 shadow-xs hover:shadow-md transition-all"
              >
                <div className="h-10 w-10 rounded-xl bg-[#0866B2]/10 text-[#0866B2] flex items-center justify-center mb-3.5">
                  <DynamicIcon name={facility.iconName} className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-[#063B70] mb-1.5">
                  {facility.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {facility.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Maternity & Child Care */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#063B70] via-[#0866B2] to-[#16A9D5]/90 text-white p-8 sm:p-12 lg:p-14 shadow-2xl">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-3.5 py-1 text-xs font-semibold text-white">
                  <HeartHandshake className="h-3.5 w-3.5 text-[#16A9D5]" />
                  Maternity &amp; Newborn Care
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                  Comprehensive Care for Mothers and Newborns
                </h2>
                <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                  From antenatal check-ups and ultrasonography to safe delivery
                  and dedicated NICU support, our team stands beside expectant
                  mothers and families at every step.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {[
                    "Gynaecology consultations",
                    "Antenatal care & ultrasonography",
                    "Normal delivery facilities",
                    "Caesarean delivery facilities",
                    "NICU facilities",
                    "Newborn care",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-sm backdrop-blur-xs"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#16A9D5] shrink-0" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-3">
                  <Link
                    href="/maternity-child-care"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#063B70] shadow-md hover:bg-[#F0F8FF] transition-colors"
                  >
                    Consult Our Specialists
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-square max-w-md mx-auto overflow-hidden rounded-3xl ring-4 ring-white/25 shadow-2xl bg-white">
                  <Image
                    src="/images/hospital/maternity-care.jpg"
                    alt="Comprehensive Maternity and Newborn Care at KDC Hospital"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Why Choose KDC Hospital? */}
      <section className="py-16 lg:py-24 bg-[#F0F8FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0866B2]">
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#063B70]">
              Why Choose KDC Hospital?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Stethoscope,
                title: "Multispeciality Healthcare",
                desc: "Multiple medical and surgical specialities available under one roof.",
              },
              {
                icon: UserCheck,
                title: "Specialist Medical Professionals",
                desc: "Experienced consultants in Gynaecology, Medicine, Surgery, and more.",
              },
              {
                icon: Microscope,
                title: "Modern Diagnostic Facilities",
                desc: "On-site Ultrasonography, Digital X-Ray, Automated Lab, and ECG.",
              },
              {
                icon: ShieldCheck,
                title: "Surgical Facilities",
                desc: "Equipped Operation Theatre for general and laparoscopic procedures.",
              },
              {
                icon: Sparkles,
                title: "Patient-Centred Approach",
                desc: "Respectful, clear communication and attentive inpatient care.",
              },
              {
                icon: MapPin,
                title: "Convenient Location in Kalgachia",
                desc: "Easily accessible for patients across Kalgachia and Barpeta district.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 border border-blue-100 shadow-xs flex items-start gap-4"
              >
                <div className="h-12 w-12 shrink-0 rounded-xl bg-[#0866B2] text-white flex items-center justify-center">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#063B70] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Hospital Infrastructure */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#16A9D5]">
                Infrastructure
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#063B70]">
                Hospital Infrastructure &amp; Inpatient Care
              </h2>
              <p className="text-slate-600 leading-relaxed">
                KDC Hospital is structured to support outpatient consultations,
                diagnostic testing, surgical procedures, and inpatient recovery.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {HOSPITAL_INFO.infrastructure.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-[#F0F8FF] border border-blue-100 p-4"
                  >
                    <Building2 className="h-5 w-5 text-[#0866B2] mb-2" />
                    <p className="text-lg font-bold text-[#063B70]">
                      {item.value}
                    </p>
                    <p className="text-xs font-medium text-slate-600">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500">
                * Please contact hospital reception to verify current bed and
                cabin availability.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-blue-100 shadow-lg">
                <Image
                  src="/images/hospital/operation-theatre.jpg"
                  alt="Operation Theatre at KDC Hospital, Kalgachia"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Diagnostic Services */}
      <section className="py-16 lg:py-24 bg-[#063B70] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#16A9D5]">
                Diagnostics
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                Reliable Diagnostic Services for Better Healthcare
              </h2>
            </div>
            <Link
              href="/diagnostics"
              className="inline-flex items-center gap-2 rounded-xl bg-[#16A9D5] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0866B2] transition-colors shrink-0"
            >
              Explore Diagnostics
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACILITIES.filter((f) => f.category === "Diagnostic").map(
              (item) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-white/10 border border-white/15 p-6 backdrop-blur-xs"
                >
                  <div className="h-11 w-11 rounded-xl bg-[#16A9D5]/20 text-[#16A9D5] flex items-center justify-center mb-4">
                    <DynamicIcon name={item.iconName} className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.name}</h3>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    {item.shortDescription}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Section 11: Hospital Gallery */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0866B2]">
              Gallery
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#063B70]">
              Inside KDC Hospital
            </h2>
          </div>
          <GalleryGrid />
        </div>
      </section>

      {/* Section 12: Appointment Booking */}
      <section id="appointment" className="py-16 lg:py-24 bg-[#F0F8FF]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-6 sm:p-10 shadow-lg border border-blue-100">
            <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0866B2]">
                Book Consultation
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#063B70]">
                Your Health Matters. Book Your Consultation Today.
              </h2>
              <p className="text-sm text-slate-600">
                Submit an appointment enquiry below or reach us directly on
                WhatsApp.
              </p>
            </div>
            <AppointmentForm />
          </div>
        </div>
      </section>

      {/* Section 13 & 14: Location & Contact */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#16A9D5]">
                Location &amp; Contact
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#063B70]">
                Visit KDC Hospital, Kalgachia
              </h2>
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#0866B2] shrink-0 mt-0.5" />
                  <span>{HOSPITAL_INFO.address.full}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#0866B2] shrink-0 mt-0.5" />
                  <div className="flex flex-col space-y-1">
                    {HOSPITAL_INFO.phones.map((p) => (
                      <a
                        key={p.raw}
                        href={p.href}
                        className="font-semibold text-[#063B70] hover:text-[#0866B2]"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0866B2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#063B70] transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  Get Directions
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-3xl border border-blue-100 shadow-md bg-slate-100">
                <iframe
                  title="KDC Hospital Kalgachia Location Map"
                  src={HOSPITAL_INFO.googleMapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
