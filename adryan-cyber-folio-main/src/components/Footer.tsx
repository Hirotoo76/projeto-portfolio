import { Github, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-gradient-tech">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo/Name */}
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold font-['Space_Grotesk'] bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Adryan Kaue
              </span>
              <span className="text-primary font-mono text-sm">{'</>'}</span>
            </div>

            {/* Copyright */}
            <div className="text-sm text-muted-foreground">
              <p>© {currentYear} Adryan Kaue. Todos os direitos reservados.</p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 border border-border rounded-lg hover:border-primary hover:shadow-glow-cyan transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 border border-border rounded-lg hover:border-primary hover:shadow-glow-cyan transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Decorative Line */}
          <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
