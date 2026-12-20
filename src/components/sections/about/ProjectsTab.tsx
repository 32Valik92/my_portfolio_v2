"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import type { Project } from "@/types";

import ProjectModal from "./ProjectModal";
import ProjectsCarousel from "./ProjectsCarousel";

const projectCardImages: Record<string, string> = {
  "portfolio_valentyna": "/images/projects/portfolio_valentyna.webp",
  "crm_for_json": "/images/projects/crm_for_json.webp",
  "movie_website": "/images/projects/movie_website.webp",
  "superheroes_fullstack": "/images/projects/superheroes_fullstack.webp",
  "words_api_form": "/images/projects/words_api_form.webp",
  "test_pxm_react_ts": "/images/projects/test_pxm_react_ts.webp",
};

const ProjectsTab = () => {
  const t = useTranslations("home.about.projects");

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // useMemo for not rerender after click to next or prev
  const projects: Project[] = useMemo(() => {
    const items = t.raw("items") as Omit<Project, "image">[];

    return items.map((item) => ({
      ...item,
      image: projectCardImages[item.slug] || "/images/about/projects/placeholder.webp",
    }))
      .filter((item) => !!item.image);
  }, [t]);

  const modalTexts = {
    techStackLabel: t("modal.techStackLabel"),
    buttonLabel: t("modal.buttonLabel"),
    closeLabel: t("modal.closeLabel"),
  };

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="w-full min-w-0 flex flex-col items-center gap-[24px]">
      <ProjectsCarousel
        projects={projects}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        onProjectClick={handleOpenModal}
      />

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        techStackLabel={modalTexts.techStackLabel}
      />
    </div>
  );
};

export default ProjectsTab;
