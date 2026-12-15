import Breadcrumbs from "@/components/Breadcrumbs";
import GalleryGrid from "@/components/GalleryGrid";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hospital Gallery | KDC Hospital, Kalgachia, Barpeta",
  description:
    "View photographs of KDC Hospital in Kalgachia, Barpeta, Assam — hospital building, reception, clean corridors, and Operation Theatre.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Hospital Gallery", path: "/gallery" },
          ]}
        />

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063B70]">
            Hospital Gallery
          </h1>
          <p className="text-slate-600">
            Explore our hospital infrastructure, reception, patient care areas,
            and Operation Theatre.
          </p>
        </div>

        <GalleryGrid />
      </div>
    </div>
  );
}
