import Breadcrumbs from "@/components/Breadcrumbs";
import { HOSPITAL_INFO } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions | KDC Hospital, Kalgachia",
  description: "Terms and Conditions for KDC Hospital, Kalgachia, Barpeta, Assam.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms-and-conditions" },
          ]}
        />
        <h1 className="text-3xl font-extrabold text-[#063B70]">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          The information provided on the KDC Hospital website is for general
          informational purposes and does not constitute medical advice.
          Submitting an online appointment enquiry does not guarantee a
          confirmed slot until our reception team confirms availability with
          you.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Doctor schedules, bed availability, and diagnostic timings are subject
          to change. Please call {HOSPITAL_INFO.phones[0].display} or{" "}
          {HOSPITAL_INFO.phones[1].display} for the latest updates.
        </p>
      </div>
    </div>
  );
}
