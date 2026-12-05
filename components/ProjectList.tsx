"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ProjectItem } from "@/lib/content";
import ProjectRow from "./ProjectRow";

interface ProjectListProps {
  projects: ProjectItem[];
}

export default function ProjectList({ projects }: ProjectListProps) {
  const [expanded, setExpanded] = useState(false);
  const extraCount = Math.max(0, projects.length - 3);

  return (
    <div>
      <div id="more-projects" className="flex flex-col">
        {projects.map((project, i) => {
          const isExtra = i >= 3;
          return (
            <div
              key={project.id}
              data-extra={isExtra ? "true" : undefined}
              className={isExtra && !expanded ? "hidden" : undefined}
            >
              <ProjectRow project={project} index={i + 2} />
            </div>
          );
        })}
      </div>

      {extraCount > 0 && (
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="more-projects"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 font-mono font-medium text-[13px] uppercase tracking-[0.06em] text-ink border border-ink/25 px-6 py-3 min-h-[44px] rounded-[3px] hover:bg-ink hover:text-paper transition-colors"
          >
            <span>
              {expanded ? "Show fewer" : `Show ${extraCount} more projects`}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`w-4 h-4 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}
    </div>
  );
}
