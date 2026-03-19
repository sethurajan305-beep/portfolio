import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Projects", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#background" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#" className="font-display font-bold tracking-tight">
          Sethu Rajan<span className="text-accent">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
          <a href="mailto:sethurajan305@gmail.com" className="text-sm bg-accent text-accent-foreground px-4 py-1.5 rounded-lg font-medium hover:opacity-90 transition-opacity">
            Contact
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden p-1" aria-label="Toggle menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
          <a href="mailto:sethurajan305@gmail.com" className="block text-sm bg-accent text-accent-foreground px-4 py-2 rounded-lg font-medium text-center">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
