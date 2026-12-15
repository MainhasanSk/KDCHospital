import { Suspense } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import AppointmentForm from "@/components/AppointmentForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Book an Appointment | KDC Hospital, Kalgachia, Barpeta",
  description:
    "Request an appointment with specialist doctors at KDC Hospital in Kalgachia, Barpeta, Assam. Submit your enquiry online or via WhatsApp.",
  path: "/book-appointment",
});

async function AppointmentFormWithParams({
  searchParams,
}: {
  searchParams: Promise<{ department?: string; doctor?: string }>;
}) {
  const { department = "", doctor = "" } = await searchParams;
  return (
    <AppointmentForm defaultDepartment={department} defaultDoctor={doctor} />
  );
}

export default function BookAppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ department?: string; doctor?: string }>;
}) {
  return (
    <div className="bg-[#F0F8FF] py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Book an Appointment", path: "/book-appointment" },
          ]}
        />

        <div className="rounded-3xl bg-white border border-blue-100 p-6 sm:p-10 shadow-sm">
          <div className="mb-8 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#063B70]">
              Book an Appointment
            </h1>
            <p className="text-sm text-slate-600">
              Fill out the enquiry form below. Our reception team will contact
              you to confirm your consultation slot.
            </p>
          </div>
          <Suspense fallback={<div className="py-8 text-center text-sm text-slate-500">Loading form...</div>}>
            <AppointmentFormWithParams searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
