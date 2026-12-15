import type { Metadata } from "next";
import { HOSPITAL_INFO, type Doctor } from "@/data/hospital";

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/images/hospital/building.jpg",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = `${HOSPITAL_INFO.siteUrl}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: HOSPITAL_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function getHospitalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: HOSPITAL_INFO.name,
    description: HOSPITAL_INFO.shortDescription,
    url: HOSPITAL_INFO.siteUrl,
    telephone: HOSPITAL_INFO.phones.map((p) => p.display),
    email: HOSPITAL_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: HOSPITAL_INFO.address.street,
      addressLocality: HOSPITAL_INFO.address.street,
      addressRegion: HOSPITAL_INFO.address.state,
      postalCode: HOSPITAL_INFO.address.postalCode,
      addressCountry: "IN",
    },
    image: `${HOSPITAL_INFO.siteUrl}/images/hospital/building.jpg`,
    logo: `${HOSPITAL_INFO.siteUrl}/images/hospital/kdc-logo.jpg`,
    medicalSpecialty: [
      "GeneralMedicine",
      "Gynecologic",
      "Obstetric",
      "Surgical",
      "Orthopedic",
      "Pediatric",
    ],
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: HOSPITAL_INFO.name,
    url: HOSPITAL_INFO.siteUrl,
  };
}

export function getPhysicianJsonLd(doctor: Doctor) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    description: doctor.bio,
    medicalSpecialty: doctor.speciality,
    worksFor: {
      "@type": "Hospital",
      name: HOSPITAL_INFO.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: HOSPITAL_INFO.address.street,
        addressRegion: HOSPITAL_INFO.address.state,
        postalCode: HOSPITAL_INFO.address.postalCode,
        addressCountry: "IN",
      },
    },
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${HOSPITAL_INFO.siteUrl}${item.path}`,
    })),
  };
}
