import React from "react";
function ProjectCard({ project }) {
  return (
    <div className="card">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <p><b>Deadline:</b> {project.deadline}</p>
      <progress value={project.progress} max="100"></progress>
      <p>{project.progress}% Completed</p>
    </div>
  );
}
export default ProjectCard;