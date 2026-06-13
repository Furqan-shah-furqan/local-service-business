import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-6 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent)]">404</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Page not found</h1>
        <p className="mt-4 text-slate-600">The page you requested does not exist.</p>
        <Link href="/" className="button-primary mt-7">Return home</Link>
      </div>
    </main>
  );
}
