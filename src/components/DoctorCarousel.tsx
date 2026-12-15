"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Clock, Stethoscope } from "lucide-react";
import type { Doctor } from "@/data/hospital";

export default function DoctorCarousel({ doctors }: { doctors: Doctor[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const visibleCount = isDesktop ? 3 : 2;
  const maxTrackIndex = Math.max(0, doctors.length - visibleCount);
  const safeIndex = Math.min(activeIndex, maxTrackIndex);

  const handleSlide = (direction: "prev" | "next") => {
    if (maxTrackIndex === 0) return;
    setActiveIndex((prev) => {
      const current = Math.min(prev, maxTrackIndex);
      if (direction === "next") {
        return current >= maxTrackIndex ? 0 : current + 1;
      }
      return current <= 0 ? maxTrackIndex : current - 1;
    });
  };

  const translatePercent = (safeIndex * 100) / visibleCount;
  const dotCount = maxTrackIndex + 1;

  return (
    <div className="relative px-4 sm:px-6">
      {/* Left Arrow */}
      {maxTrackIndex > 0 && (
        <button
          type="button"
          onClick={() => handleSlide("prev")}
          aria-label="Previous doctor"
          className="touch-manipulation pointer-events-auto absolute left-0 sm:-left-3 top-16 sm:top-1/2 -translate-y-1/2 z-30 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-gradient-to-br from-[#0866B2] to-[#063B70] text-white shadow-lg shadow-[#0866B2]/30 ring-2 sm:ring-4 ring-white hover:from-[#16A9D5] hover:to-[#0866B2] hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      )}

      {/* Slider Viewport */}
      <div
        className="overflow-hidden py-2"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 40) {
            handleSlide(diff > 0 ? "next" : "prev");
          }
          touchStartX.current = null;
        }}
      >
        <div
          className="flex transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: `translateX(-${translatePercent}%)` }}
        >
          {doctors.map((doctor) => (
            <div
              key={doctor.slug}
              className="shrink-0 w-1/2 lg:w-1/3 px-1.5 sm:px-3"
            >
              <article className="h-full rounded-2xl border border-blue-100 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="h-32 sm:h-52 bg-gradient-to-br from-[#0866B2]/10 via-[#F0F8FF] to-[#16A9D5]/15 relative overflow-hidden">
                    {doctor.image ? (
                      <Image
                        src={doctor.image}
                        alt={doctor.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-[#0866B2]">
                        <Stethoscope className="h-8 w-8 sm:h-10 sm:w-10" />
                      </div>
                    )}
                  </div>
                  <div className="p-2.5 sm:p-5 space-y-1 sm:space-y-1.5">
                    <h3 className="text-xs sm:text-lg font-bold text-[#063B70] leading-snug line-clamp-1">
                      {doctor.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-semibold text-[#0866B2] line-clamp-1">
                      {doctor.qualifications}
                    </p>
                    <p className="text-[11px] sm:text-sm text-slate-600 line-clamp-1">
                      {doctor.speciality}
                    </p>
                    <p className="text-[10px] sm:text-xs text-slate-500 flex items-start gap-1 pt-0.5">
                      <Clock className="h-3 w-3 shrink-0 mt-0.5 text-[#16A9D5]" />
                      <span className="line-clamp-2">{doctor.scheduleNote}</span>
                    </p>
                  </div>
                </div>

                <div className="p-2.5 sm:p-5 pt-0 grid grid-cols-1 gap-1.5 sm:gap-2">
                  <Link
                    href={`/doctors/${doctor.slug}`}
                    className="inline-flex items-center justify-center rounded-lg sm:rounded-xl border border-[#0866B2]/25 bg-[#F0F8FF] px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#0866B2] hover:bg-[#0866B2] hover:text-white transition-colors"
                  >
                    View Profile
                  </Link>
                  <Link
                    href={`/book-appointment?doctor=${encodeURIComponent(
                      doctor.name
                    )}`}
                    className="inline-flex items-center justify-center rounded-lg sm:rounded-xl bg-[#0866B2] px-2.5 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-semibold text-white hover:bg-[#063B70] transition-colors"
                  >
                    Book
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Right Arrow */}
      {maxTrackIndex > 0 && (
        <button
          type="button"
          onClick={() => handleSlide("next")}
          aria-label="Next doctor"
          className="touch-manipulation pointer-events-auto absolute right-0 sm:-right-3 top-16 sm:top-1/2 -translate-y-1/2 z-30 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-gradient-to-br from-[#0866B2] to-[#063B70] text-white shadow-lg shadow-[#0866B2]/30 ring-2 sm:ring-4 ring-white hover:from-[#16A9D5] hover:to-[#0866B2] hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      )}

      {/* Bottom Dots */}
      {maxTrackIndex > 0 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: dotCount }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                index === safeIndex
                  ? "w-7 bg-[#0866B2]"
                  : "w-2.5 bg-blue-200 hover:bg-[#16A9D5]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
