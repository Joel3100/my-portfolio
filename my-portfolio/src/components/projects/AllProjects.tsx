import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import type { Project } from "../../data/projects";

export default function AllProjects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <Navbar />
      <main className="max-w-6xl min-h-screen px-6 pt-32 pb-24 mx-auto">
        <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to Home
        </Link>

        <h1 className="mt-4 mb-10 text-3xl font-bold text-gray-900">All Projects</h1>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelected(project)} />
          ))}
        </div>
      </main>
      <Footer />

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}