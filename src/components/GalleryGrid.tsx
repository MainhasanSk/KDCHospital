"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/hospital";

const CATEGORIES = [
  "All",
  "Hospital Infrastructure",
  "Operation Theatre",
  "Patient Care",
] as const;

export default function GalleryGrid({ limit }: { limit?: number }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const items = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-[#0866B2] text-white shadow-xs"
                : "bg-[#F0F8FF] text-[#063B70] hover:bg-blue-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxItem(item)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-blue-100 bg-slate-100 text-left shadow-xs hover:shadow-md transition-all"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#063B70]/85 via-[#063B70]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
            <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 text-[#063B70] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="h-4 w-4" />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-4 text-white">
              <span className="inline-block text-[11px] font-medium text-[#16A9D5] uppercase tracking-wider">
                {item.category}
              </span>
              <h3 className="text-sm font-semibold leading-snug mt-0.5">
                {item.title}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 h-10 w-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 bg-white border-t border-slate-100">
              <span className="text-xs font-semibold text-[#0866B2] uppercase tracking-wider">
                {lightboxItem.category}
              </span>
              <h3 className="text-lg font-bold text-[#063B70] mt-0.5">
                {lightboxItem.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
