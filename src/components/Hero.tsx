import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative container mx-auto grid gap-10 px-6 pt-6 pb-24 md:grid-cols-2 md:gap-8">
      <div className="max-w-xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-amber-500">
          UI/UX Designer
        </p>
        <h1 className="heading-serif text-5xl font-bold leading-tight text-slate-900 md:text-6xl">
          Hello, my name is <span className="block">Your Name</span>
        </h1>
        <p className="mt-6 max-w-md text-slate-600">
          Short text with details about you, what you do or your professional
          career. You can add more information on the about page.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="#projects"
            className="rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-600"
          >
            Projects
          </Link>
          <Link
            href="https://www.linkedin.com/"
            target="_blank"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            LinkedIn
          </Link>
        </div>
      </div>

      <div className="relative">
        <div className="relative -right-8 -top-8 h-80 w-80 bg-amber-400 blob-shape md:h-[420px] md:w-[420px]">
          <div className="absolute inset-3 overflow-hidden rounded-inherit">
            <Image
              src="/assets/dp.png"
              alt="Portrait"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}


