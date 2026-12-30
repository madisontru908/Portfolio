import ProjectCarousel from "@/components/ProjectCarousel";

export default function Projects() {
  return (
    <section className="bg-[#F8BED5] min-h-[95vh] flex flex-col justify-center gap-4 align-center md:gap-5 lg:gap-6 xl:gap-7 2xl:gap-8">
      <h1 className="text-[#97933A] font-display text-4xl font-bold text-center md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
        PROJECTS
      </h1>
      <ProjectCarousel />
    </section>
  );
}
