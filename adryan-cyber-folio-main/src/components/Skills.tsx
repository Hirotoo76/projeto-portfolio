import { Code2, Database, Cloud, GitBranch, TestTube, Container } from "lucide-react";

const skills = [
  {
    category: "Languages & Frameworks",
    icon: Code2,
    items: ["Python", "Django", "Flask", "FastAPI"],
    color: "primary"
  },
  {
    category: "Databases",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
    color: "secondary"
  },
  {
    category: "APIs & Architecture",
    icon: GitBranch,
    items: ["RESTful APIs", "GraphQL", "Microservices", "WebSockets"],
    color: "accent"
  },
  {
    category: "DevOps & Tools",
    icon: Container,
    items: ["Docker", "Git", "CI/CD", "Linux"],
    color: "primary"
  },
  {
    category: "Cloud & Infrastructure",
    icon: Cloud,
    items: ["AWS", "Google Cloud", "Azure", "Kubernetes"],
    color: "secondary"
  },
  {
    category: "Testing & Quality",
    icon: TestTube,
    items: ["Pytest", "Unit Testing", "Integration Tests", "TDD"],
    color: "accent"
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk']">
              <span className="text-primary">&lt;</span>
              Hard Skills
              <span className="text-primary">/&gt;</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tecnologias e ferramentas que domino para construir soluções back-end de alto desempenho
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              const colorClass = skill.color === "primary" ? "border-primary/30 hover:border-primary hover:shadow-glow-cyan" :
                                 skill.color === "secondary" ? "border-secondary/30 hover:border-secondary hover:shadow-glow-green" :
                                 "border-accent/30 hover:border-accent hover:shadow-glow-purple";
              
              return (
                <div
                  key={index}
                  className={`group relative bg-card border ${colorClass} rounded-lg p-6 transition-all duration-300 hover:scale-105 animate-slide-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Corner Accent */}
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${
                    skill.color === "primary" ? "from-primary/20" :
                    skill.color === "secondary" ? "from-secondary/20" :
                    "from-accent/20"
                  } to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity`}></div>

                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-lg mb-4 ${
                    skill.color === "primary" ? "bg-primary/10" :
                    skill.color === "secondary" ? "bg-secondary/10" :
                    "bg-accent/10"
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      skill.color === "primary" ? "text-primary" :
                      skill.color === "secondary" ? "text-secondary" :
                      "text-accent"
                    }`} />
                  </div>

                  {/* Category */}
                  <h3 className="text-xl font-semibold mb-4 font-['Space_Grotesk']">
                    {skill.category}
                  </h3>

                  {/* Items */}
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, i) => (
                      <span
                        key={i}
                        className="text-sm px-3 py-1 bg-muted/50 rounded-full text-foreground/80 border border-border hover:border-primary/50 transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Hover Effect Line */}
                  <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 ${
                    skill.color === "primary" ? "bg-primary" :
                    skill.color === "secondary" ? "bg-secondary" :
                    "bg-accent"
                  }`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
