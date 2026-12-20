"use client";

import { useActionState, useEffect, useRef } from "react";
import { joinWaitlist, type WaitlistState } from "./actions";

const initialState: WaitlistState = { status: "idle", message: "" };

export default function WaitlistForm() {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);
  const sourceRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref && sourceRef.current) sourceRef.current.value = ref;
  }, []);

  if (state.status === "success") {
    return (
      <p
        role="status"
        className="mt-10 h-12 flex items-center justify-center text-lg text-[#f3ede1]"
      >
        {state.message}
      </p>
    );
  }

  return (
    <div className="mt-10 w-full">
      <form action={formAction} className="w-full flex flex-col sm:flex-row gap-3">
        <input ref={sourceRef} type="hidden" name="source" defaultValue="" />
        <input
          type="email"
          name="email"
          required
          aria-label="email address"
          placeholder="your email"
          className="w-full sm:flex-1 h-12 rounded-2xl bg-[#3b3b3b] px-5 text-[15px] text-[#e5e5e5] placeholder:text-[#e5e5e5]/50 focus:outline-none focus:ring-2 focus:ring-[#e5e5e5]/40"
        />
        <button
          type="submit"
          disabled={pending}
          className="h-12 px-6 rounded-full bg-[#e5e5e5] text-void text-[15px] font-bold shadow-[inset_0_-3px_0_rgba(0,0,0,0.15)] hover:bg-white transition-colors disabled:opacity-60"
        >
          {pending ? "joining..." : "join the waitlist"}
        </button>
      </form>
      {state.status === "error" && (
        <p role="alert" className="mt-3 text-sm text-[#e5e5e5]/70">
          {state.message}
        </p>
      )}
    </div>
  );
}