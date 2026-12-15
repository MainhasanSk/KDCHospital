import { NextResponse } from "next/server";
import { z } from "zod";

const appointmentSchema = z.object({
  patientName: z.string().min(2),
  phone: z.string().regex(/^[0-9+\-\s]{10,15}$/),
  department: z.string().min(1),
  doctor: z.string().optional(),
  preferredDate: z.string().min(1),
  message: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check all required fields and try again." },
        { status: 400 }
      );
    }

    // Log enquiry on server; ready for database/notification integration
    console.info("[Appointment Enquiry]", {
      ...parsed.data,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you. Your appointment enquiry has been received by KDC Hospital. Our reception team will contact you shortly to confirm your appointment.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
