import "./ProjectList.css";

export default function ProjectList({ projects }) {
  return (
    <div className="project-list">
        {projects.map((project, id) => (
            <img
                key={id}
                src={project.img}
                alt={project.category}
            />
        ))}
    </div>
  );
}
