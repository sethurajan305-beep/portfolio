import { Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-14 border-t border-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <p className="font-display font-semibold">Sethu Rajan M</p>
          <p className="text-xs text-muted-foreground mt-1">B.E. ECE — Bannari Amman Institute of Technology</p>
        </div>
        <a href="mailto:sethurajan305@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
          <Mail className="w-3.5 h-3.5" /> sethurajan305@gmail.com
        </a>
      </div>
      <p className="text-[11px] text-muted-foreground mt-8">© 2026 Sethu Rajan M. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
