import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "API de E-commerce",
    description: "Sistema completo de backend para e-commerce com autenticação JWT, processamento de pagamentos e gerenciamento de inventário.",
    tags: ["Django", "PostgreSQL", "Redis", "Celery"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
    github: "#",
    demo: "#"
  },
  {
    title: "Microserviços de Análise",
    description: "Arquitetura de microserviços para processamento e análise de grandes volumes de dados em tempo real.",
    tags: ["FastAPI", "Docker", "Kubernetes", "MongoDB"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    github: "#",
    demo: "#"
  },
  {
    title: "Sistema de Autenticação",
    description: "Plataforma de autenticação centralizada com suporte a OAuth2, 2FA e gerenciamento de sessões.",
    tags: ["Flask", "JWT", "PostgreSQL", "Docker"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop",
    github: "#",
    demo: "#"
  },
  {
    title: "API de Streaming",
    description: "Backend para plataforma de streaming de vídeo com CDN, transcodificação e entrega adaptativa.",
    tags: ["Python", "AWS", "FFmpeg", "GraphQL"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
    github: "#",
    demo: "#"
  },
  {
    title: "Dashboard Analytics",
    description: "Sistema de coleta e visualização de métricas em tempo real para aplicações web e mobile.",
    tags: ["Django", "TimescaleDB", "WebSocket", "Redis"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    github: "#",
    demo: "#"
  },
  {
    title: "Chatbot Backend",
    description: "API inteligente para chatbot com processamento de linguagem natural e integração com múltiplos canais.",
    tags: ["FastAPI", "NLP", "MongoDB", "Docker"],
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop",
    github: "#",
    demo: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-32 relative bg-gradient-tech">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk']">
              <span className="text-secondary">&lt;</span>
              Projetos
              <span className="text-secondary">/&gt;</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Alguns dos projetos back-end que desenvolvi, mostrando diferentes tecnologias e arquiteturas
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <article
                key={index}
                className="group relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-glow-cyan animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60"></div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Project Info */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold font-['Space_Grotesk'] group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 bg-primary/10 text-primary rounded border border-primary/30 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-primary/50 text-primary hover:bg-primary/10"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                      asChild
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r from-primary via-secondary to-accent"></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
