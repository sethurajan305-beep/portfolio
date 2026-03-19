import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

const Hero = () => {
  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="grid md:grid-cols-[1fr,auto] gap-8 items-end">
        <div>
          <p className="font-mono text-xs text-accent font-medium tracking-widest uppercase mb-4">
            Electronics & Communication Engineer
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
            Sethu Rajan M
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mt-5 leading-relaxed">
            Final year B.E. student at Bannari Amman Institute of Technology. 
            I build full-stack web applications and have competed internationally 
            in robotics. Currently seeking placement opportunities.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <a href="mailto:sethurajan305@gmail.com" className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Mail className="w-3.5 h-3.5" /> sethurajan305@gmail.com
            </a>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> +91 9345825205
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Aruppukottai, Tamil Nadu
            </span>
          </div>
        </div>
        <div className="flex flex-row md:flex-col gap-3">
          <a
            href="mailto:sethurajan305@gmail.com"
            className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4" /> Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
