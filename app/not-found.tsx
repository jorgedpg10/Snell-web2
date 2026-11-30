import Link from "next/link";

export const metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-gradient text-7xl font-extrabold">404</p>
      <h1 className="mt-4 text-2xl font-bold text-snow">Esta página no existe</h1>
      <Link href="/" className="mt-8 rounded-full bg-brand px-6 py-3 font-semibold text-ink">
        Volver al inicio
      </Link>
    </main>
  );
}
