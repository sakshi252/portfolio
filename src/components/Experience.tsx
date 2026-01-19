import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Experience = () => {
  const experiences = [
    {
      title: "Software Development Intern",
      company: "Global Infosolution, Jaipur",
      period: "May 2025 – Jul 2025",
      description: [
        "Contributed to software development lifecycle including design, coding, testing, and maintenance",
        "Worked with databases, programming tools, and problem-solving techniques in real projects",
        "Improved teamwork and project management skills through collaborative development tasks",
      ],
    },
    {
      title: "Frontend Development Intern",
      company: "Skylabs, Lucknow",
      period: "Jun 2024 – Jul 2024",
      description: [
        "Built responsive user interfaces with HTML, CSS, and JavaScript",
        "Improved frontend performance and practiced modern web design principles",
        "Enhanced cross-browser compatibility and mobile responsiveness",
      ],
    },
  ];

  const certifications = [
    "Programming in Python – IBM",
    "Java Fundamentals – IBM",
    "Introduction to AI – IBM",
    "Deployment of Private Cloud – IBM",
    "Microservices and Architecture – IBM",
    "AI Foundations Associate - ORACLE"
  ];

  return (
    <section id="experience" className="py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience & Certifications</h2>
          <p className="text-xl text-muted-foreground">
            My professional journey and continuous learning
          </p>
        </div>

        {/* Experience */}
        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Briefcase className="text-primary" />
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Card key={index} className="bg-card border-border">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                    <CardTitle className="text-xl">{exp.title}</CardTitle>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                  </div>
                  <CardDescription className="text-base">{exp.company}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted-foreground flex items-start">
                        <span className="text-primary mr-2">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-6">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <p className="text-foreground">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
