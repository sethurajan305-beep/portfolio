import { Trophy, Award } from "lucide-react";

const education = [
  {
    institution: "Bannari Amman Institute of Technology",
    degree: "B.E. Electronics & Communication Engineering",
    period: "2022 – 2026",
    score: "CGPA 6.65",
    current: true,
  },
  {
    institution: "Noble Matriculation HSS, Virudhunagar",
    degree: "HSC (12th Standard)",
    period: "2021 – 2022",
    score: "73.3%",
  },
  {
    institution: "Noble Matriculation HSS, Virudhunagar",
    degree: "SSLC (10th Standard)",
    period: "2019 – 2020",
    score: "79.6%",
  },
];

const achievements = [
  { title: "Technoxian World Robotic Championship 2023", result: "6th Position — Robo Soccer" },
  { title: "Innovatex 3.0, 2023", result: "3rd Position — Robo Soccer" },
];

const certifications = [
  "SQL — HackerRank",
  "Work with Components in Figma — Coursera",
];

const Education = () => {
  return (
    <section className="py-20 border-t border-border" id="background">
      <div className="mb-10">
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Education</h2>
      </div>

      <div className="space-y-6">
        {education.map((edu) => (
          <div key={edu.degree + edu.period} className="flex flex-col md:flex-row md:items-baseline justify-between gap-1 pb-6 border-b border-border last:border-0 last:pb-0">
            <div>
              <h3 className="text-sm font-semibold font-display">{edu.institution}</h3>
              <p className="text-sm text-muted-foreground mt-0.5">{edu.degree}</p>
            </div>
            <div className="flex items-center gap-3 mt-1 md:mt-0">
              <span className="font-mono text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded">{edu.score}</span>
              <span className="font-mono text-xs text-muted-foreground">{edu.period}</span>
              {edu.current && <span className="text-[10px] font-medium text-accent uppercase tracking-wider">Current</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 grid md:grid-cols-2 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-5">
            <Trophy className="w-4 h-4 text-accent" />
            <h3 className="font-display text-base font-semibold">Achievements</h3>
          </div>
          <div className="space-y-3">
            {achievements.map((a) => (
              <div key={a.title} className="border-l-2 border-accent pl-4 py-1">
                <p className="text-sm font-medium">{a.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{a.result}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-5">
            <Award className="w-4 h-4 text-accent" />
            <h3 className="font-display text-base font-semibold">Certifications</h3>
          </div>
          <div className="space-y-2">
            {certifications.map((c) => (
              <div key={c} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
