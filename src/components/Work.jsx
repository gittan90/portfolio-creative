import ProjectCard from "./ProjectCard";
import { PROJECTS, WORK } from "../data/content";

export default function Work() {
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

      <div className="grid grid-cols-1 items-start gap-y-20 md:grid-cols-2 md:gap-x-16 md:gap-y-28 lg:gap-x-32">
        {PROJECTS.map((project, index) => {
          const isRight = index % 2 === 1;
          const isLastOdd =
            PROJECTS.length % 2 === 1 && index === PROJECTS.length - 1;

          return (
            <div
              key={project.title}
              className={
                isLastOdd
                  ? "w-full md:col-span-2 md:mx-auto md:max-w-[580px]"
                  : isRight
                  ? "w-full md:mt-20"
                  : "w-full"
              }
            >
              <ProjectCard
                project={project}
                aspectClass={
                  project.aspectClass || "aspect-[16/10] max-h-[440px]"
                }
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
