import { Instagram, Linkedin, Mail, Github, ExternalLink } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";

/**
 * Footer Component
 * Clean, minimal footer with social links and copyright
 */
export const Footer = () => {
  const socialLinks = [
    { href: "https://www.instagram.com/iitzprakhar/", icon: Instagram, label: "Instagram" },
    { href: "https://www.linkedin.com/in/prakhar-yadav-0963s8299/", icon: Linkedin, label: "LinkedIn" },
    { href: "mailto:prakharyadav096@gmail.com", icon: Mail, label: "Email" },
    { href: "https://github.com/blazecodeprakhar", icon: Github, label: "GitHub" },
  ];

  return (
    <footer className="border-t border-border/50 py-6 px-4 mt-auto bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto max-w-4xl">
        {/* Mobile Layout */}
        <div className="flex flex-col items-center gap-4 md:hidden">
          {/* Social Icons Row */}
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-foreground/20 text-foreground/70 hover:text-foreground hover:border-foreground/50 transition-all"
              >
                <link.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Links Row */}
          <div className="flex items-center gap-3 text-xs text-foreground/50">
            <a 
              href="https://prakharcodes.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              BlazeForge <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a 
              href="https://territory-clash.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors font-mono"
            >
              v1.0
            </a>
          </div>

          {/* Copyright */}
          <p className="text-[10px] text-foreground/40">
            © 2025 BlazeForge Studios
          </p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          {/* Left: Studio Link */}
          <a 
            href="https://prakharcodes.netlify.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-foreground/60 hover:text-foreground transition-colors flex items-center gap-1.5"
          >
            prakhar.dev <ExternalLink className="w-3 h-3" />
          </a>

          {/* Center: Social Links */}
          <div className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <Magnetic key={link.label} springOptions={{ bounce: 0 }} intensity={0.2}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-foreground/20 text-foreground/60 hover:text-foreground hover:bg-foreground/10 hover:border-foreground/40 transition-all"
                >
                  <link.icon className="w-4 h-4" />
                </a>
              </Magnetic>
            ))}
          </div>

          {/* Right: Version + Copyright */}
          <div className="flex items-center gap-4 text-sm text-foreground/50">
            <span className="text-xs">© 2025</span>
            <a 
              href="https://territory-clash.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-mono hover:text-foreground transition-colors"
            >
              v1.0
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
