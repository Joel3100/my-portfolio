import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import ProjectCard from "../projects/ProjectCard";
import ProjectModal from "../projects/ProjectModal";
import type { Project } from "../../data/projects";

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="max-w-6xl px-6 py-24 mx-auto scroll-mt-20">
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Featured Projects</h2>
      <p className="mb-12 text-lg text-gray-600">
        A selection of real projects I've built and shipped.
      </p>

      <div className="grid grid-cols-2 gap-8">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} onClick={() => setSelected(project)} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/projects"
          className="inline-block px-6 py-3 font-medium text-gray-800 transition-colors border border-gray-300 rounded-lg hover:bg-gray-100"
        >
          View More Projects
        </Link>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}