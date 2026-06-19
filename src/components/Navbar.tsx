import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "Our Story" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled || open
          ? "bg-background/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      )}
    >
      <nav className="container flex items-center justify-between px-4 md:px-8 py-4 md:py-5">
        <Link
          to="/"
          className="font-serif text-2xl md:text-3xl font-semibold text-primary tracking-tight"
        >
          Romi's <span className="italic text-accent">Parfait</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }: { isActive: boolean }) =>
                cn(
                  "text-sm font-medium transition-colors hover:text-coral",
                  isActive ? "text-coral" : "text-primary"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/order"
            className="bg-coral text-coral-foreground rounded-full px-6 py-2.5 text-sm font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
          >
            Order Now
          </Link>
        </div>

        <button
          className="md:hidden text-primary p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
          <div className="container flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }: { isActive: boolean }) =>
                  cn(
                    "py-3 px-2 text-base font-medium rounded-lg transition-colors",
                    isActive ? "text-coral bg-secondary/30" : "text-primary"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/order"
              className="mt-2 bg-coral text-coral-foreground text-center rounded-full px-6 py-3 text-base font-medium shadow-glow"
            >
              Order Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
