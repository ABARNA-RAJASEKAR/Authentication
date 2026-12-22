"use client";
import Link from "next/link";
import { useState } from "react";
import { forgotPassword } from "@/services/auth.service";

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    try {
      await forgotPassword(String(new FormData(e.currentTarget).get("email")));
      setMessage("Success: a reset link would be sent (mock).");
    } catch (err) { setMessage((err as Error).message); }
    setBusy(false);
  }
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold text-maroon-600">Reset password</h1>
        <input name="email" type="email" required placeholder="Email" className="input" />
        {message && <p role="status" className="text-sm">{message}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? "Sending…" : "Submit"}</button>
        <Link href="/login" className="block text-sm text-maroon-600">Back to login</Link>
      </form>
    </main>
  );
}
