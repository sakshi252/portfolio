import profileImg from "@/assets/profile.jpg";
import {
  Code,
  Database,
  Globe,
  Server,
  Sparkles,
  Zap,
  Star,
  Award,
} from "lucide-react";

const About = () => {
  const skills = [
    {
      icon: Code,
      title: "Frontend Development",
      gradient: "gradient-purple",
      description: "React, HTML, CSS, JavaScript",
    },
    {
      icon: Server,
      title: "Backend Development",
      gradient: "gradient-blue",
      description: "Node.js, APIs, Server Logic",
    },
    {
      icon: Database,
      title: "Database Design",
      gradient: "gradient-pink",
      description: "MySQL, Data Modeling",
    },
    {
      icon: Globe,
      title: "Cloud & APIs",
      gradient: "gradient-cyan",
      description: "Integration & Deployment",
    },
  ];

  const highlights = [
    { icon: Award, label: "Projects", value: "5+", gradient: "gradient-purple" },
    { icon: Zap, label: "Technologies", value: "10+", gradient: "gradient-blue" },
    { icon: Star, label: "Certifications", value: "3", gradient: "gradient-pink" },
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 gradient-purple opacity-10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 gradient-cyan opacity-10 blur-3xl rounded-full"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-12 gap-10 items-center mb-20">

          {/* Text Section */}
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">About Me</span>
            </div>

            <h2 className="text-5xl font-bold">
              Hi, I'm <span className="text-gradient-purple">Sakshi</span>
            </h2>

            <h3 className="text-2xl font-semibold text-muted-foreground">
              Passionate About <span className="text-foreground">Development</span> &{" "}
              <span className="text-foreground">Innovation</span>
            </h3>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Enthusiastic Computer Science and Engineering student with a strong
              passion for web development. Skilled in React, HTML, CSS,
              JavaScript, and MySQL. Focused on clean UI, performance, and
              maintainable code.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-card border border-border hover:scale-105 transition"
                  >
                    <div
                      className={`${item.gradient} w-10 h-10 rounded-lg flex items-center justify-center mb-2`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-3xl font-bold">{item.value}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image Section */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 gradient-purple opacity-20 blur-2xl rounded-3xl"></div>

              <div className="relative w-[320px] h-[420px] rounded-3xl overflow-hidden border-2 border-primary/30">
                <img
                  src={profileImg}
                  alt="Sakshi Gupta"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <h3 className="text-center text-3xl font-bold mb-10">
            Core <span className="text-gradient-purple">Competencies</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-card border border-border hover:scale-105 transition"
                >
                  <div
                    className={`${skill.gradient} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{skill.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {skill.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
