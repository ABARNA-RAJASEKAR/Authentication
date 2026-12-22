import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 p-6">
      <p className="text-sm font-semibold text-gold-700">404</p>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link href="/" className="rounded-lg bg-maroon-600 px-4 py-2 text-sm text-white hover:bg-maroon-700">
        Go home
      </Link>
    </main>
  );
}
