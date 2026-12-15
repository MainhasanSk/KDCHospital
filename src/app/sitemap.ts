import type { MetadataRoute } from "next";
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from "@/data/hospital";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = HOSPITAL_INFO.siteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/doctors",
    "/departments",
    "/facilities",
    "/diagnostics",
    "/maternity-child-care",
    "/gallery",
    "/book-appointment",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const departmentRoutes = DEPARTMENTS.map((dept) => ({
    url: `${baseUrl}/departments/${dept.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const doctorRoutes = DOCTORS.map((doc) => ({
    url: `${baseUrl}/doctors/${doc.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...departmentRoutes, ...doctorRoutes];
}
