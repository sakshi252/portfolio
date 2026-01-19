import { Mail, Linkedin, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's Connect in Style ✨
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Got a project, an idea, or just want to say hello? Let's turn great ideas into reality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <a
            href="mailto:sakshigupta01402@gmail.com"
            className="gradient-purple p-6 rounded-2xl hover:scale-105 transition-transform duration-300 text-center group"
          >
            <Mail className="w-10 h-10 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">Email Me</h3>
            <p className="text-sm opacity-90">sakshigupta01402@gmail.com</p>
          </a>

          <a
            href="https://linkedin.com/in/sakshi-gupta-05a735289"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-blue p-6 rounded-2xl hover:scale-105 transition-transform duration-300 text-center group"
          >
            <Linkedin className="w-10 h-10 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">LinkedIn</h3>
            <p className="text-sm opacity-90">Connect with me</p>
          </a>

          <a
            href="tel:+918081737781"
            className="gradient-pink p-6 rounded-2xl hover:scale-105 transition-transform duration-300 text-center group"
          >
            <Phone className="w-10 h-10 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">Call Me</h3>
            <p className="text-sm opacity-90">+91 8081737781</p>
          </a>

          <div className="gradient-cyan p-6 rounded-2xl hover:scale-105 transition-transform duration-300 text-center">
            <MapPin className="w-10 h-10 mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">Location</h3>
            <p className="text-sm opacity-90">Prayagraj, India</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">© 2025 Sakshi Gupta. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
