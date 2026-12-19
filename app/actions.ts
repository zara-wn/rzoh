"use server";

import { createClient } from "@supabase/supabase-js";

export type WaitlistState = {
	status: "idle" | "success" | "error";
	message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function joinWaitlist(
	_prev: WaitlistState,
	formData: FormData
): Promise<WaitlistState> {
	const email = String(formData.get("email") ?? "").trim().toLowerCase();

	if (!EMAIL_PATTERN.test(email) || email.length > 254) {
		return { status: "error", message: "please enter a valid email." };
	}

	const url = process.env.SUPABASE_URL;
	const key = process.env.SUPABASE_SECRET_KEY;
	if (!url || !key) {
		console.error("Missing Supabase environment variables");
		return { status: "error", message: "something went wrong. try again soon." };
	}

	const supabase = createClient(url, key, {
		auth: { persistSession: false },
	});

	const source = String(formData.get("source") ?? "").slice(0, 50) || null;

	const { error } = await supabase.from("waitlist").insert({ email, source });

	if (error) {
		if (error.code === "23505") {
			return { status: "success", message: "you're already on the list. see you soon." };
		}
		console.error("Waitlist insert failed:", error.message);
		return { status: "error", message: "something went wrong. try again soon." };
	}

	return { status: "success", message: "you're on the list. welcome to rzoh." };
}