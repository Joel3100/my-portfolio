import { projects } from "../../data/projects";

interface Props {
  project: typeof projects[0];
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: Props) {
  const hasImage = project.images.length > 0;

  return (
    <button
      onClick={onClick}
      className="overflow-hidden text-left transition-shadow bg-white border border-gray-200 shadow-sm rounded-2xl hover:shadow-md"
    >
      <div className="relative bg-gray-100" style={{aspectRatio: "16 / 9"}}>
        {hasImage ? (
          <img
            src={project.images[0]}
            alt={`${project.name} screenshot`}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full text-sm text-gray-400">
            Screenshot coming soon
          </div>
        )}

        {project.status === "inProgress" && (
          <span className="absolute px-3 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full top-3 right-3">
            In Progress
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{project.name}</h3>
      </div>
    </button>
  );
}