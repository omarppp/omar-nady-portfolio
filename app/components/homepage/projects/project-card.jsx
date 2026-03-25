// @flow strict
import * as React from "react";
import Image from "next/image";

function ProjectCard({ project }) {
  return (
    <div className="group relative rounded-xl border border-[#1d293a] bg-[#0d1224] overflow-hidden transition-all duration-300 hover:border-[#16f2b3]">
      <div className="relative w-full h-[220px] overflow-hidden">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-semibold text-white mb-3">{project.name}</h3>

        <p className="text-sm text-gray-300 leading-7 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tools.map((tag, i) => (
            <span
              key={i}
              className="rounded-full border border-[#2a2f4c] bg-[#11152c] px-3 py-1 text-xs text-[#16f2b3]"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-sm text-pink-400">
          <span className="text-white font-medium">Role:</span> {project.role}
        </p>
      </div>
    </div>
  );
}

export default ProjectCard;