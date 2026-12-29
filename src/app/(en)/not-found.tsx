import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-white/60">
        The requested page does not exist. Explore our IP68 SS316L underwater
        pool and DMX512 fountain lighting catalog instead.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
