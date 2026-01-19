import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Job@Mail",
      description: "Web-Based Job Portal",
      details:
        "Developed a full-stack job portal connecting employers and job seekers remotely. Enabled employers to post job openings and manage applications efficiently with secure login and database management.",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Django", "MySQL"],
      gradient: "gradient-purple",
    },
    {
      title: "Women Security Website",
      description: "Global Network for Women in Security",
      details:
        "Built a web platform to connect women professionals in security and resilience sectors globally. Integrated resources, networking tools, and industry news with a responsive and inclusive UI accessible across devices.",
      technologies: ["HTML", "CSS", "React", "Django", "Responsive Design"],
      gradient: "gradient-pink",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Work</h2>
          <p className="text-xl text-muted-foreground">
            A curated selection of projects that showcase my skills and creativity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className={`h-40 ${project.gradient}`} />
              <CardHeader>
                <CardTitle className="text-2xl">{project.title}</CardTitle>
                <CardDescription className="text-base">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{project.details}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
