import React from "react";

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-gray-900 text-white p-6 rounded-lg shadow-lg w-full md:w-[30%]">
      <div className="text-4xl">{project.icon}</div>
      <h2 className="text-xl font-semibold mt-4">{project.name}</h2>
      <p className="text-sm text-gray-400">{project.tagline}</p>
      <img src={project.image} alt={project.name} className="w-full h-40 mt-4 object-cover rounded" />
      <p className="text-sm mt-4">{project.description}</p>
    </div>
  );
};

export default ProjectCard;
