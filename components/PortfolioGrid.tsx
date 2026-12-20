"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/siteData";
import { ProjectCard } from "@/components/Sections";

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean)))],
    [projects],
  );
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((project) => project.category === active);

  return (
    <>
      {categories.length > 2 ? (
        <div aria-label="Filter projects" className="filter-bar" role="group">
          {categories.map((category) => (
            <button
              aria-pressed={active === category}
              className={active === category ? "is-active" : ""}
              key={category}
              onClick={() => setActive(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      ) : null}
      <div className="project-grid">
        {visible.map((project) => (
          <ProjectCard index={projects.indexOf(project)} key={project.slug} project={project} />
        ))}
      </div>
      {visible.length === 0 ? <p className="empty-note">No projects in this category yet.</p> : null}
    </>
  );
}
