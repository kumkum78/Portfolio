import { Code2, Lightbulb, Rocket, Palette } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "React Expert",
    description:
      "Building reusable components and managing state with modern React patterns.",
  },
  {
    icon: Palette,
    title: "UI Design",
    description:
      "Creating pixel-perfect, responsive interfaces that adapt to any screen size.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed, accessibility, and delivering lightning-fast experiences.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with latest frontend technologies and best practices.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              About Me,
              <span className="font-serif italic font-normal text-white">
                {" "}
                in a nutshell.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a Computer and Communication Engineering student at The LNM Institute of Information Technology (2023-2027) with a passion for building responsive and interactive web applications. My expertise lies in modern frontend technologies like React, JavaScript, HTML5, CSS3, and Tailwind CSS.
              </p>
              <p>
                As a Web Development Intern at Grras Solutions, I developed reusable React components, implemented responsive designs using Flexbox and modern CSS practices, and collaborated with backend developers to integrate REST APIs. I focus on writing clean, maintainable code that prioritizes user experience and performance across all devices.
              </p>
              <p>
                I'm passionate about creating pixel-perfect, high-performance interfaces and staying updated with the latest frontend technologies and best practices. My goal is to bridge the gap between design and functionality while delivering seamless user experiences.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Great UX is invisible. My mission is to craft interfaces that are not just functional, but intuitive and delightful — where every pixel serves a purpose."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
