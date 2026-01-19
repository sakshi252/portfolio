import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/70" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-block mb-4 px-4 py-2 rounded-full border border-primary/30 bg-primary/10">
          <span className="text-sm text-primary">Available for new opportunities</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          Web Developer &<br />
          <span className="text-gradient-purple">Frontend Engineer</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          I build responsive, interactive, and user-friendly websites with a passion for creating
          impactful digital experiences.
        </p>

        <Button
          onClick={scrollToContact}
          size="lg"
          className="gradient-purple text-lg px-8 py-6 rounded-full hover:opacity-90 transition-opacity"
        >
          Let's Build Together
          <ArrowRight className="ml-2" />
        </Button>
      </div>
    </section>
  );
};

export default Hero;
