import ProjectCard from "./ProjectCard";
import foodOrderImg from "@/assets/project-food-order.jpg";
import farmImg from "@/assets/project-farm-management.jpg";
import roboImg from "@/assets/project-robo-soccer.jpg";

const projects = [
  {
    title: "Food Order Portal",
    description: "A complete food ordering platform featuring user authentication, real-time menu management, shopping cart, admin dashboard, and optimized MySQL queries for concurrent order handling.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: foodOrderImg,
    tag: "Full Stack",
    featured: true,
  },
  {
    title: "Farm Management System",
    description: "Web application for managing agricultural operations — crop data tracking, field records, and administrative controls with a custom-built backend and database architecture.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: farmImg,
    tag: "Full Stack",
  },
  {
    title: "Robo Soccer",
    description: "Manually-controlled competitive robots featuring motor control systems, sensor integration, and real-time coordination for robotic soccer tournaments.",
    tech: ["Motor Control", "Sensors", "Hardware"],
    image: roboImg,
    tag: "Robotics",
    highlight: "6th Place — Technoxian World Robotic Championship 2023",
  },
];

const Projects = () => {
  return (
    <section className="py-20" id="work">
      <div className="mb-10">
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
          Projects
        </h2>
        <p className="text-sm text-muted-foreground mt-2">Selected work from web development and robotics.</p>
      </div>
      <div className="grid grid-cols-12 gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
