import { Badge } from "@/components/ui/badge";

const Technologies = () => {
  const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "Java",
    "Django",
    "Node.js",
    "MySQL",
    "Bootstrap",
    "Git",
    "GitHub",
  ];

  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Technologies & Tools
        </h2>
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {technologies.map((tech, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="px-6 py-3 text-base font-medium bg-muted hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
