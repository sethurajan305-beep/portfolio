const skillGroups = [
  { label: "Programming", items: ["C", "Python", "Java"] },
  { label: "Web Development", items: ["HTML", "CSS", "JavaScript", "PHP"] },
  { label: "Database", items: ["MySQL"] },
  { label: "Robotics & Hardware", items: ["Motor Control", "Sensor Integration", "System Design"] },
  { label: "Design & Tools", items: ["Figma", "Git", "KiCad", "Fusion 360"] },
  { label: "Core Competencies", items: ["Debugging", "API Integration", "Database Management"] },
];

const Skills = () => {
  return (
    <section className="py-20 border-t border-border" id="skills">
      <div className="mb-10">
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
          Skills & Tools
        </h2>
        <p className="text-sm text-muted-foreground mt-2">Technologies and tools I work with regularly.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-semibold mb-3 font-display">{group.label}</h3>
            <div className="space-y-1.5">
              {group.items.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1 h-1 rounded-full bg-accent shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
