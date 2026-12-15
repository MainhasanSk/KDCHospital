import Breadcrumbs from "@/components/Breadcrumbs";
import { HOSPITAL_INFO } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | KDC Hospital, Kalgachia",
  description: "Privacy Policy for KDC Hospital, Kalgachia, Barpeta, Assam.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]}
        />
        <h1 className="text-3xl font-extrabold text-[#063B70]">Privacy Policy</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          KDC Hospital (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects your privacy.
          Information submitted through our appointment enquiry form (such as
          patient name, phone number, preferred department, doctor, and date) is
          used solely to coordinate your consultation and respond to your
          healthcare enquiry.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          We do not sell or rent your personal information to third parties. For
          questions regarding your data, please contact us at{" "}
          <a
            href={`mailto:${HOSPITAL_INFO.email}`}
            className="text-[#0866B2] underline"
          >
            {HOSPITAL_INFO.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
