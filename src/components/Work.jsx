import ProjectCard from "./ProjectCard";
import { PROJECTS, WORK } from "../data/content";

export default function Work() {
  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1440px] -scroll-mt-10 px-6 pt-16 md:-scroll-mt-14 md:px-16 md:pt-20"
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

      {/* Inget radavstånd här: korten delar rader via subgrid och sköter avstånden själva. */}
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-6">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
