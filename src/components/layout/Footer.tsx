export default function Footer() {
  return (
    <footer className="w-full max-w-7xl mx-auto px-6 py-6 mt-12 border-t border-neutral-900 bg-[#0c0c0e] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-600">
      <div className="select-none text-center sm:text-left">
        &copy; {new Date().getFullYear()} Althalost Tools. All rights reserved.
      </div>

      <div className="flex gap-6 font-medium">
        <a
          href="/about"
          className="hover:text-neutral-400 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-neutral-500 hover:after:w-full after:transition-all"
        >
          About
        </a>
        <a
          href="/privacy-policy"
          className="hover:text-neutral-400 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-neutral-500 hover:after:w-full after:transition-all"
        >
          Privacy Policy
        </a>
        <a
          href="/terms"
          className="hover:text-neutral-400 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-neutral-500 hover:after:w-full after:transition-all"
        >
          Terms of Service
        </a>
      </div>
    </footer>
  );
}
