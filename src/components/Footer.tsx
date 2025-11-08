import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="container mx-auto px-6 pb-12 text-center">
      <div className="flex items-center justify-center gap-6 text-slate-600">
        <Link href="#" aria-label="Instagram" className="hover:text-black">
          <span className="text-xl">📷</span>
        </Link>
        <Link href="https://www.linkedin.com/" target="_blank" aria-label="LinkedIn" className="hover:text-black">
          <span className="text-xl">in</span>
        </Link>
        <Link href="mailto:you@example.com" aria-label="Email" className="hover:text-black">
          <span className="text-xl">✉️</span>
        </Link>
      </div>
      <p className="mt-6 text-xs text-slate-500">Your Name © {new Date().getFullYear()}</p>
    </footer>
  );
}


