import Image from "next/image";
import Link from "next/link";

export default function Projects() {
  return (
    <section id="projects" className="container mx-auto px-6 pb-24">
      <h2 className="heading-serif text-3xl font-bold text-slate-900">Projects</h2>
      <div className="mt-2 mb-8 h-1 w-16 rounded-full bg-amber-500"></div>

      <div className="rounded-2xl bg-white shadow-sm overflow-hidden grid md:grid-cols-2">
        <div className="p-8">
          <h3 className="text-2xl font-semibold text-slate-900">Project Name</h3>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
            I created this personal project in order to show how to create an
            interface using a portfolio as an example.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            {[
              "HTML",
              "CSS",
              "JS",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full bg-slate-100 px-2 py-1 text-slate-700"
              >
                {t}
              </span>
            ))}
          </div>
          <Link
            href="#"
            className="mt-6 inline-block rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            View Project
          </Link>
        </div>

        <div className="relative min-h-[250px] md:min-h-[500px]">
          <Image
            src="/assets/project-1.png"
            alt="Project preview"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}


