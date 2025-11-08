"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contacts" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="container mx-auto flex items-center justify-between px-6 py-6">
      <div className="text-sm font-semibold tracking-wide">Your Name</div>
      <nav className="hidden gap-8 text-sm text-slate-700 md:flex">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-black">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}


