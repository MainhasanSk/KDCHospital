import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingMobileActions from "@/components/FloatingMobileActions";
import AppointmentModalProvider from "@/components/AppointmentModalProvider";
import { getHospitalJsonLd, getWebsiteJsonLd } from "@/lib/seo";
import { HOSPITAL_INFO } from "@/data/hospital";

export const metadata: Metadata = {
  metadataBase: new URL(HOSPITAL_INFO.siteUrl),
  title: {
    default: "KDC Hospital | Multispeciality Hospital in Kalgachia, Barpeta, Assam",
    template: "%s | KDC Hospital, Kalgachia",
  },
  description:
    "KDC Hospital in Kalgachia, Barpeta, Assam offers multispeciality healthcare, experienced doctors, ultrasonography, digital X-ray, automated laboratory, operation theatre, IPD, and NICU facilities.",
  keywords: [
    "KDC Hospital",
    "Hospital in Kalgachia",
    "Multispeciality Hospital in Kalgachia",
    "Hospital in Barpeta Assam",
    "Doctors in Kalgachia",
    "Gynaecologist in Kalgachia",
    "Diagnostic Centre in Kalgachia",
    "Maternity Hospital in Kalgachia",
    "NICU Facility in Kalgachia",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "KDC Hospital",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hospitalJsonLd = getHospitalJsonLd();
  const websiteJsonLd = getWebsiteJsonLd();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <AppointmentModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingMobileActions />
        </AppointmentModalProvider>
      </body>
    </html>
  );
}
