import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Workflows", href: "/#workflows" },
  { label: "Safety", href: "/#safety" },
  { label: "FAQ", href: "/#faq" },
];

const sectionWrap = "mx-auto w-full max-w-[1180px] px-4 md:px-6";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur">
      <nav className={`${sectionWrap} flex h-[72px] items-center justify-between`}>
        <a href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#111827]">
          <img src="/logo.png" alt="AzuWhat logo" className="h-8 w-8 rounded-md object-cover" />
          AzuWhat
        </a>

        <div className="hidden items-center gap-7 text-base text-[#374151] lg:flex">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} className="transition-colors hover:text-[#169a4d]">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="https://support.azumary.com" target="_blank" rel="noreferrer" className="text-sm font-medium text-[#374151]">
            Support
          </a>
          <a href="https://azuwhat.azumary.com/feedback" target="_blank" rel="noreferrer" className="text-sm font-medium text-[#374151]">
            Feedback
          </a>
          <a
            href="/install"
            className="inline-flex items-center justify-center rounded-[10px] bg-[#21C063] px-7 py-4 text-base font-semibold text-white shadow-[0_8px_20px_rgba(33,192,99,0.25)] transition-colors hover:bg-[#169a4d]"
          >
            Add to Chrome - it's Free
          </a>
        </div>

        <button onClick={() => setMobileOpen((v) => !v)} className="rounded-lg border border-[#E5E7EB] p-2 lg:hidden" aria-label="Toggle menu">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen ? (
        <div className={`${sectionWrap} pb-4 lg:hidden`}>
          <div className="space-y-3 rounded-xl border border-[#E5E7EB] bg-white p-4">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} className="block text-sm text-[#374151]">
                {item.label}
              </a>
            ))}
            <a href="https://support.azumary.com" target="_blank" rel="noreferrer" className="block text-sm text-[#374151]">
              Support
            </a>
            <a href="https://azuwhat.azumary.com/feedback" target="_blank" rel="noreferrer" className="block text-sm text-[#374151]">
              Feedback
            </a>
            <a
              href="/install"
              className="inline-flex w-full items-center justify-center rounded-[10px] bg-[#21C063] px-7 py-4 text-base font-semibold text-white shadow-[0_8px_20px_rgba(33,192,99,0.25)] transition-colors hover:bg-[#169a4d]"
            >
              Add to Chrome - it's Free
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;

