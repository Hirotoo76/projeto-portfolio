import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 space-y-4 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk']">
              <span className="text-accent">&lt;</span>
              Contato
              <span className="text-accent">/&gt;</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Vamos conversar sobre seu próximo projeto ou oportunidade de colaboração
            </p>
          </div>

          {/* Contact Card */}
          <div className="relative bg-card border border-border rounded-lg p-8 md:p-12 animate-slide-up">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>

            <div className="relative z-10 space-y-8">
              {/* Main CTA */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 text-primary font-mono text-sm border border-primary/30 px-4 py-2 rounded-full bg-primary/5">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                  Disponível para novos projetos
                </div>
                
                <h3 className="text-2xl md:text-3xl font-semibold">
                  Pronto para construir algo incrível juntos?
                </h3>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href="#"
                  className="group flex items-center justify-center gap-3 p-4 border border-border rounded-lg hover:border-primary hover:shadow-glow-cyan transition-all duration-300 hover:scale-105"
                >
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Linkedin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-muted-foreground">LinkedIn</div>
                    <div className="font-semibold group-hover:text-primary transition-colors">
                      Connect
                    </div>
                  </div>
                </a>

                <a
                  href="#"
                  className="group flex items-center justify-center gap-3 p-4 border border-border rounded-lg hover:border-secondary hover:shadow-glow-green transition-all duration-300 hover:scale-105"
                >
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Github className="w-5 h-5 text-secondary" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-muted-foreground">GitHub</div>
                    <div className="font-semibold group-hover:text-secondary transition-colors">
                      Follow
                    </div>
                  </div>
                </a>

                <a
                  href="#"
                  className="group flex items-center justify-center gap-3 p-4 border border-border rounded-lg hover:border-accent hover:shadow-glow-purple transition-all duration-300 hover:scale-105"
                >
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-muted-foreground">Email</div>
                    <div className="font-semibold group-hover:text-accent transition-colors">
                      Send
                    </div>
                  </div>
                </a>
              </div>

              {/* Bottom Border Animation */}
              <div className="pt-8 border-t border-border">
                <p className="text-center text-sm text-muted-foreground">
                  Respondo todas as mensagens em até 24 horas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
