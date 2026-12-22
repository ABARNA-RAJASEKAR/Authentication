"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Field } from "@/components/common/ui";
import { APP_NAME } from "@/lib/constants";
import { login } from "@/services/auth.service";

export default function LoginPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setError("");
    try {
      await login(String(f.get("email")), String(f.get("password")), f.has("remember"));
      router.push("/dashboard");
    } catch (err) { setError((err as Error).message); setBusy(false); }
  }
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold text-maroon-600">Sign in to {APP_NAME}</h1>
        <Field label="Email"><input name="email" type="email" required className="input" defaultValue="super_admin@demo.com" /></Field>
        <Field label="Password"><input name="password" type={show ? "text" : "password"} required className="input" placeholder="Password@123" /></Field>
        <button type="button" className="text-sm text-gold-700" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"} password</button>
        <div className="flex justify-between text-sm">
          <label className="flex gap-2"><input type="checkbox" name="remember" />Remember me</label>
          <Link href="/forgot-password" className="text-maroon-600">Forgot password?</Link>
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? "Signing in…" : "Login"}</button>
      </form>
    </main>
  );
}
