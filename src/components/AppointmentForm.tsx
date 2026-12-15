"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarCheck, CheckCircle2, Loader2, MessageCircle, AlertCircle } from "lucide-react";
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from "@/data/hospital";

const appointmentSchema = z.object({
  patientName: z.string().min(2, "Please enter patient name (at least 2 characters)"),
  phone: z
    .string()
    .regex(/^[0-9+\-\s]{10,15}$/, "Please enter a valid 10-digit phone number"),
  department: z.string().min(1, "Please select a department"),
  doctor: z.string().optional(),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  message: z.string().max(500, "Message must be under 500 characters").optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export default function AppointmentForm({
  defaultDepartment = "",
  defaultDoctor = "",
}: {
  defaultDepartment?: string;
  defaultDoctor?: string;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      department: defaultDepartment,
      doctor: defaultDoctor,
    },
  });

  const selectedValues = watch();

  const onSubmit = async (data: AppointmentFormValues) => {
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Unable to submit enquiry");
      }
      setStatus("success");
      setServerMessage(
        json.message ||
          "Your appointment enquiry has been received. Our reception team will contact you shortly to confirm your slot."
      );
      reset();
    } catch (err) {
      setStatus("error");
      setServerMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call us or enquire via WhatsApp."
      );
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello KDC Hospital, I would like to request an appointment.\nName: ${
      selectedValues.patientName || "N/A"
    }\nPhone: ${selectedValues.phone || "N/A"}\nDepartment: ${
      selectedValues.department || "General Enquiry"
    }\nDoctor: ${selectedValues.doctor || "Any available specialist"}\nPreferred Date: ${
      selectedValues.preferredDate || "N/A"
    }`
  );
  const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${whatsappText}`;

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-[#063B70]">
          Appointment Enquiry Submitted
        </h3>
        <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
          {serverMessage}
        </p>
        <p className="text-xs text-slate-500">
          Note: Your appointment is only confirmed after our hospital reception calls or messages you.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="inline-flex items-center justify-center rounded-xl bg-[#0866B2] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#063B70] transition-colors"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5 sm:space-y-5" noValidate>
      {status === "error" && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
        <div>
          <label
            htmlFor="patientName"
            className="block text-xs sm:text-sm font-semibold text-[#063B70] mb-1 sm:mb-1.5"
          >
            Patient Name <span className="text-[#E53935]">*</span>
          </label>
          <input
            id="patientName"
            type="text"
            placeholder="Enter full name"
            {...register("patientName")}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0866B2] focus:outline-none focus:ring-2 focus:ring-[#0866B2]/20"
          />
          {errors.patientName && (
            <p className="mt-0.5 text-[11px] text-[#E53935]">{errors.patientName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs sm:text-sm font-semibold text-[#063B70] mb-1 sm:mb-1.5"
          >
            Phone Number <span className="text-[#E53935]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="e.g. 9876543210"
            {...register("phone")}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0866B2] focus:outline-none focus:ring-2 focus:ring-[#0866B2]/20"
          />
          {errors.phone && (
            <p className="mt-0.5 text-[11px] text-[#E53935]">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
        <div>
          <label
            htmlFor="department"
            className="block text-xs sm:text-sm font-semibold text-[#063B70] mb-1 sm:mb-1.5"
          >
            Select Department <span className="text-[#E53935]">*</span>
          </label>
          <select
            id="department"
            {...register("department")}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-slate-900 focus:border-[#0866B2] focus:outline-none focus:ring-2 focus:ring-[#0866B2]/20"
          >
            <option value="">Choose a department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept.slug} value={dept.name}>
                {dept.name}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="mt-0.5 text-[11px] text-[#E53935]">{errors.department.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="doctor"
            className="block text-xs sm:text-sm font-semibold text-[#063B70] mb-1 sm:mb-1.5"
          >
            Select Doctor (Optional)
          </label>
          <select
            id="doctor"
            {...register("doctor")}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-slate-900 focus:border-[#0866B2] focus:outline-none focus:ring-2 focus:ring-[#0866B2]/20"
          >
            <option value="">Any available specialist</option>
            {DOCTORS.map((doc) => (
              <option key={doc.slug} value={doc.name}>
                {doc.name} – {doc.speciality}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="preferredDate"
          className="block text-xs sm:text-sm font-semibold text-[#063B70] mb-1 sm:mb-1.5"
        >
          Preferred Appointment Date <span className="text-[#E53935]">*</span>
        </label>
        <input
          id="preferredDate"
          type="date"
          {...register("preferredDate")}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-slate-900 focus:border-[#0866B2] focus:outline-none focus:ring-2 focus:ring-[#0866B2]/20"
        />
        {errors.preferredDate && (
          <p className="mt-0.5 text-[11px] text-[#E53935]">{errors.preferredDate.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs sm:text-sm font-semibold text-[#063B70] mb-1 sm:mb-1.5"
        >
          Message / Symptoms (Optional)
        </label>
        <textarea
          id="message"
          rows={2}
          placeholder="Briefly describe your consultation need..."
          {...register("message")}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0866B2] focus:outline-none focus:ring-2 focus:ring-[#0866B2]/20"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-0.5">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0866B2] px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#063B70] disabled:opacity-60 transition-colors"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <CalendarCheck className="h-4 w-4" />
              Request Appointment
            </>
          )}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Enquiry
        </a>
      </div>
    </form>
  );
}
