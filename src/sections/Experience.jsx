const experiences = [
  {
    period: "2026",
    role: "Brainwave",
    company: "Personal Project",
    description:
      "Built a modern frontend-focused web experience with clean UI patterns, reusable components, and responsive layouts to deliver a polished product feel.",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript", "Responsive UI"],
    current: true,
  },
  {
    period: "2025",
    role: "Portfolio Project",
    company: "Personal Project",
    description:
      "Designed and developed a personal portfolio website to showcase projects, technical skills, and frontend development experience with interactive sections and timeline-based storytelling.",
    technologies: ["React", "Tailwind CSS", "Animations", "Component Design"],
    current: false,
  },
  {
    period: "2025",
    role: "Web Development Intern",
    company: "Grras Solutions Pvt. Ltd.",
    description:
      "Developed and maintained reusable, responsive frontend components using React, JavaScript, HTML5, and CSS3. Built mobile-, tablet-, and desktop-friendly layouts using Flexbox and modern responsive design practices. Collaborated with backend developers to integrate REST APIs and render dynamic content efficiently. Implemented frontend performance optimizations and improved component reusability across the application.",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "REST APIs", "Responsive Design", "Flexbox"],
    current: false,
  },
  {
    period: "2024",
    role: "Apple iPhone Website",
    company: "Personal Project",
    description:
      "Created a product-style frontend website inspired by Apple aesthetics, focusing on visual hierarchy, smooth transitions, responsive behavior, and engaging UI interactions.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GSAP", "Responsive Design"],
    current: false,
  },
  {
    period: "2024",
    role: "Recipedia",
    company: "Full-Stack Project",
    description:
      "Built a recipe sharing platform with authentication, recipe discovery, media-rich posts, and secure API integration while maintaining a user-friendly frontend experience.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Frontend Experience
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Building Interfaces,
            <span className="font-serif italic font-normal text-white">
              {" "}
              One Component at a Time.
            </span>
          </h2>

          <p
            className="text-muted-foreground
           animate-fade-in animation-delay-200"
          >
            My professional experience in frontend development, focused on building responsive, interactive, and high-performance web applications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
