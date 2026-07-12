import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full max-w-7xl mx-auto px-6 py-6 mt-12 border-t border-neutral-900 bg-[#0c0c0e] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
      <div className="select-none text-center sm:text-left">
        &copy; {new Date().getFullYear()} Althalost Tools. All rights reserved.
      </div>

      <div className="flex gap-6 font-medium">
        <Link
          href="/about"
          className="hover:text-neutral-300 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-neutral-400 hover:after:w-full after:transition-all"
        >
          About
        </Link>
        <Link
          href="/privacy-policy"
          className="hover:text-neutral-300 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-neutral-400 hover:after:w-full after:transition-all"
        >
          Privacy Policy
        </Link>
        <Link
          href="/terms"
          className="hover:text-neutral-300 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-neutral-400 hover:after:w-full after:transition-all"
        >
          Terms of Service
        </Link>
      </div>
    </footer>
  );
}
