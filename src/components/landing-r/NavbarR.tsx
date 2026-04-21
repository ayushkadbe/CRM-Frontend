import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#process" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Give Feedback", href: "/feedback" },
];

const NavbarR = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-narrow flex items-center justify-between h-[72px]">
        <a href="/#hero" className="flex items-center gap-2">
          <div className="w-18 h-18 rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src="https://blogger.googleusercontent.com/img/a/AVvXsEg5zKNXvRXOiZjGEREXoL9vhhJ9DCejh_gWzj7ZavaErZ2eaILO7TBCAYyDl5I0brP25qoW4jDoP_ZfNsaJl6htiyZbjGPJPDKmYMXMB4CmyKp8V8tkv1O_KC2vkBegnw6FSdmpxtGKLz01mdJjewBdvSSh4rMz4ChYH1m00XVq1Dqh6uM-uTNMGNGWG4x4=s150"
              alt="Azumary Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <span className="text-sm text-muted-foreground">Open Beta</span>
          <Button asChild className="bg-emerald-500 border-0 hover:bg-emerald-600 rounded-[10px] text-white">
            <a href="/#hero">Get Early Access</a>
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button asChild className="w-full bg-emerald-500 border-0 hover:bg-emerald-600 rounded-[10px] text-white">
            <a href="/#hero">Get Early Access</a>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default NavbarR;
