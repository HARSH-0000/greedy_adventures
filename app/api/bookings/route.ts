import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { findPackage } from "@/lib/adventure-data";

export const runtime = "nodejs";

const bookingSchema = z.object({
  packageId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  partySize: z.number().int().min(1).max(6),
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30)
});

export async function POST(request: Request) {
  let payload: z.infer<typeof bookingSchema>;
  try {
    payload = bookingSchema.parse(await request.json());
  } catch {
    return Response.json(
      { error: "Please check the booking details and try again." },
      { status: 400 }
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  if (payload.date < today) {
    return Response.json(
      { error: "Choose today or a future date. No request was saved." },
      { status: 400 }
    );
  }

  const selectedPackage = findPackage(payload.packageId);
  if (!selectedPackage) {
    return Response.json(
      { error: "That package could not be found. No request was saved." },
      { status: 404 }
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return Response.json(
      {
        error: "Booking storage is not configured yet. No booking request was saved. Please contact the Greedy Adventures crew."
      },
      { status: 503 }
    );
  }

  try {
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });

    const { data, error } = await supabase
      .from("booking_requests")
      .insert({
        full_name: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        package_id: selectedPackage.id,
        package_name: selectedPackage.name,
        destination: selectedPackage.location,
        currency: selectedPackage.currency,
        price_per_person: selectedPackage.price,
        booking_date: payload.date,
        party_size: payload.partySize,
        status: "pending",
        source: "greedy-adventures-ai-assistant"
      })
      .select("id")
      .single();

    if (error || !data) {
      return Response.json(
        { error: "The request could not be stored. No booking was confirmed." },
        { status: 500 }
      );
    }

    return Response.json(
      {
        id: data.id,
        status: "pending",
        message: "Your request was saved for crew review. The date is not confirmed yet."
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { error: "The booking service is unavailable. No request was confirmed." },
      { status: 500 }
    );
  }
}
