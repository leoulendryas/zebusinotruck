import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-paper px-6">
      <div className="max-w-md text-center">
        <Logo className="mx-auto mb-10 h-14" />
        <h1 className="display text-5xl">Page not found</h1>
        <p className="mt-4 text-steel">
          The page you are looking for does not exist or has moved. The parts
          catalogue and our contact details are on the home page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-7 font-semibold text-white transition-colors hover:bg-zebu"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
