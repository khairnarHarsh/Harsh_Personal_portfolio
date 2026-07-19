import { useState } from "react";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const internships = [
  {
    period: "Dec 2025 — May 2026",
    role: "MERN Stack Training Intern",
    company: "Seven Mentor Pvt. Ltd.",
    description: [
      "Improved frontend maintainability across 2+ guided MERN projects by architecting reusable React components and managing application state with hooks, reducing duplicate logic in shared UI elements.",
      "Refined Express.js routing and middleware architecture to streamline request handling, by restructuring API layers across multiple Node.js applications to eliminate redundant middleware calls.",
      "Owned end-to-end API integration and debugging for login and registration within a 4–5 project team environment, by collaborating with cross-functional teammates on requirement-gathering and MongoDB schema design."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux", "Hooks"],
  }
];

const education = [
  {
    period: "2024 — 2026",
    degree: "Master’s in Computer Application (MCA)",
    institution: "Savitribai Phule Pune University",
    location: "Pune, Maharashtra",
    details: "Currently completing post-graduate degree focused on advanced computer applications, software engineering, and full-stack development."
  },
  {
    period: "2020 — 2023",
    degree: "Bachelor’s in Computer Application (BCA)",
    institution: "KBC North Maharashtra University",
    location: "Jalgaon, Maharashtra",
    details: "Graduated with a CGPA of 8.98. Built strong foundations in programming, database design, and web development."
  },
  {
    period: "2019 — 2020",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Maharashtra State Board of Nashik",
    location: "Nashik, Maharashtra",
    details: "Completed higher secondary education in science/commerce streams."
  },
  {
    period: "2017 — 2018",
    degree: "Secondary School Certificate (SSC)",
    institution: "Maharashtra State Board of Nashik",
    location: "Nashik, Maharashtra",
    details: "Completed general secondary school curriculum."
  }
];

const certifications = [
  {
    title: "Front-End Developer (ReactJs)",
    issuer: "HackerRank",
    date: "March 2025"
  },
  {
    title: "Python",
    issuer: "HackerRank",
    date: "December 2024"
  },
  {
    title: "MERN Full Stack Developer",
    issuer: "Institute Certificate",
    date: "April 2024"
  },
  {
    title: "Core Java",
    issuer: "InfoPlanet",
    date: "December 2022"
  }
];

export const Experience = () => {
  const [activeTab, setActiveTab] = useState("experience");

  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 mx-auto text-center">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Experience &{" "}
            <span className="font-serif italic font-normal text-white">
              Education.
            </span>
          </h2>

          <p
            className="text-muted-foreground
           animate-fade-in animation-delay-200"
          >
            A timeline of my professional growth, academic background, and certifications.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 animate-fade-in">
          <button
            onClick={() => setActiveTab("experience")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-300 cursor-pointer ${
              activeTab === "experience"
                ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(32,178,166,0.4)] font-medium"
                : "glass border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Experience</span>
          </button>
          <button
            onClick={() => setActiveTab("education")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-300 cursor-pointer ${
              activeTab === "education"
                ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(32,178,166,0.4)] font-medium"
                : "glass border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </button>
          <button
            onClick={() => setActiveTab("certifications")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-300 cursor-pointer ${
              activeTab === "certifications"
                ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(32,178,166,0.4)] font-medium"
                : "glass border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Certifications</span>
          </button>
        </div>

        {/* Timeline Content */}
        {activeTab === "experience" && (
          <div className="relative max-w-3xl mx-auto animate-fade-in">
            <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />
            <div className="space-y-12">
              {internships.map((exp, idx) => (
                <div key={idx} className="relative grid md:grid-cols-2 gap-8">
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  </div>

                  {/* Content */}
                  <div className="pl-8 md:pl-0 md:pr-16 md:text-right md:col-start-1">
                    <div className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500 text-left">
                      <span className="text-sm text-primary font-medium">{exp.period}</span>
                      <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                      <p className="text-muted-foreground font-medium">{exp.company}</p>
                      <ul className="text-sm text-muted-foreground mt-4 list-disc pl-4 space-y-2">
                        {exp.description.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.technologies.map((tech, techIdx) => (
                          <span key={techIdx} className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground">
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
        )}

        {activeTab === "education" && (
          <div className="relative max-w-3xl mx-auto animate-fade-in">
            <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />
            <div className="space-y-12">
              {education.map((edu, idx) => (
                <div key={idx} className="relative grid md:grid-cols-2 gap-8">
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                    {idx === 0 && <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />}
                  </div>

                  {/* Content */}
                  <div className={`pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
                    <div className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500 text-left">
                      <span className="text-sm text-primary font-medium">{edu.period}</span>
                      <h3 className="text-xl font-semibold mt-2">{edu.degree}</h3>
                      <p className="text-muted-foreground">{edu.institution}</p>
                      <p className="text-xs text-muted-foreground italic mb-2">{edu.location}</p>
                      <p className="text-sm text-muted-foreground mt-2">{edu.details}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "certifications" && (
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto animate-fade-in">
            {certifications.map((cert, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{cert.issuer}</p>
                  <p className="text-xs text-primary font-medium">{cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
