import ProjectCard from "./ProjectCard";
import { PROJECTS, WORK } from "../data/content";

export default function Work() {
  const isOddCount = PROJECTS.length % 2 === 1;
  const lastProject = isOddCount ? PROJECTS[PROJECTS.length - 1] : null;
  const pairedProjects = isOddCount ? PROJECTS.slice(0, -1) : PROJECTS;

  const leftProjects = pairedProjects.filter((_, index) => index % 2 === 0);
  const rightProjects = pairedProjects.filter((_, index) => index % 2 === 1);

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1440px] -scroll-mt-10 px-6 pt-16 md:-scroll-mt-14 md:px-16 md:pt-20 lg:px-8"
    >
      <h2 className="mb-12 text-5xl font-medium tracking-[-0.04em] md:text-[72px]">
        {WORK.title}
        <span className="text-accent">.</span>
      </h2>

      {WORK.intro && (
        <p className="mb-12 max-w-xl text-[15px] leading-relaxed text-body">
          {WORK.intro}
        </p>
      )}

      {/* Två oberoende kolumner för en äkta Tumblr/Pinterest-känsla */}
      <div className="flex flex-col gap-y-20 md:flex-row md:items-start md:gap-x-16 lg:gap-x-32">
        {/* Vänster kolumn */}
        <div className="flex w-full flex-1 flex-col gap-y-20 md:gap-y-28">
          {leftProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              aspectClass={
                project.aspectClass || "aspect-[16/10] max-h-[440px]"
              }
            />
          ))}
        </div>

        {/* Höger kolumn (med din snygga förskjutning nedåt) */}
        <div className="flex w-full flex-1 flex-col gap-y-20 md:mt-24 md:gap-y-28">
          {rightProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              aspectClass={
                project.aspectClass || "aspect-[16/10] max-h-[440px]"
              }
            />
          ))}
        </div>
      </div>

      {/* Sista centrerade kortet om antalet projekt är udda */}
      {lastProject && (
        <div className="mx-auto mt-20 w-full md:mt-28 md:max-w-[580px]">
          <ProjectCard
            project={lastProject}
            aspectClass={
              lastProject.aspectClass || "aspect-[16/10] max-h-[440px]"
            }
          />
        </div>
      )}
    </section>
  );
}
