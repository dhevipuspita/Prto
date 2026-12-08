import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all border-b border-white/10 dark:border-neutral-800 backdrop-blur bg-white/10 dark:bg-neutral-900/40 ${
        scrolled ? "shadow-lg" : "shadow-none"
      }`}
      aria-label="Site navigation"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 md:py-4">
        {/* Logo */}
        <a href="#" className="font-bold text-xl md:text-2xl tracking-tight">
          Portofolio
        </a>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-8">
          <li><a href="#" className="text-base font-medium hover:opacity-80 transition-opacity">Beranda</a></li>
          <li><a href="#tentang" className="text-base font-medium hover:opacity-80 transition-opacity">Tentang</a></li>
          <li><a href="#proyek" className="text-base font-medium hover:opacity-80 transition-opacity">Proyek</a></li>
          <li><a href="#kontak" className="text-base font-medium hover:opacity-80 transition-opacity">Kontak</a></li>
        </ul>

        {/* Mobile hamburger using react-icons */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/40"
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Toggle menu</span>
          {open ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-out ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="backdrop-blur bg-white/80 dark:bg-neutral-900/80 border-t border-white/10 dark:border-neutral-800">
          <ul className="flex flex-col gap-1 px-4 py-3">
            <li><a href="#" className="block rounded-xl px-3 py-2 text-base font-medium hover:bg-black/5 dark:hover:bg-white/5" onClick={() => setOpen(false)}>Beranda</a></li>
            <li><a href="#tentang" className="block rounded-xl px-3 py-2 text-base font-medium hover:bg-black/5 dark:hover:bg-white/5" onClick={() => setOpen(false)}>Tentang</a></li>
            <li><a href="#proyek" className="block rounded-xl px-3 py-2 text-base font-medium hover:bg-black/5 dark:hover:bg-white/5" onClick={() => setOpen(false)}>Proyek</a></li>
            <li><a href="#kontak" className="block rounded-xl px-3 py-2 text-base font-medium hover:bg-black/5 dark:hover:bg-white/5" onClick={() => setOpen(false)}>Kontak</a></li>
          </ul>
        </div>
      </div>
    </header>
  );
}
