import { useState } from "react";
import type { Project } from "../../data/projects";
import { IoClose } from "react-icons/io5";

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  const [activeImage, setActiveImage] = useState<number>(0);
  const hasImages = project.images.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <div className="bg-gray-100" style={{aspectRatio: "3 / 2"}}>
            {hasImages ? (
              <img
                src={project.images[activeImage]}
                alt={`${project.name} screenshot`}
                className="object-cover w-full h-full"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full text-sm text-gray-400">
                Screenshot coming soon
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="absolute p-2 transition-colors rounded-full top-3 right-3 bg-white/90 hover:bg-white"
            aria-label="Close"
          >
            <IoClose size={20} />
          </button>
        </div>

        {hasImages && project.images.length > 1 && (
          <div className="flex gap-2 px-6 pt-4 overflow-x-auto">
            {project.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(index)}
                className={`w-16 h-11 shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                  activeImage === index ? "border-blue-600" : "border-transparent"
                }`}
              >
                <img src={img} alt="" className="object-cover w-full h-full" />
              </button>
            ))}
          </div>
        )}

        <div className="p-6">
          <h3 className="mb-3 text-2xl font-bold text-gray-900">{project.name}</h3>
          <p className="mb-5 leading-relaxed text-gray-600">
            {project.description || "Details coming soon."}
          </p>

          {project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium text-blue-700 rounded-full bg-blue-50"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2 text-sm font-medium text-center text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2 text-sm font-medium text-center text-gray-800 transition-colors border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}