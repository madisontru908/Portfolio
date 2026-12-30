"use client";
import { projects } from "@/data/projects";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const numProjects = projects.length;

  const previousProj = () => {
    if (activeIndex === 0) return;
    setActiveIndex(activeIndex - 1);
  };

  const nextProj = () => {
    if (activeIndex + 1 === numProjects) return;
    setActiveIndex(activeIndex + 1);
  };

  return (
    <div className="flex flex-row items-center">
      {/* Left arrow */}
      <button
        onClick={() => previousProj()}
        className="hidden md:flex bg-[#F487B2] pr-3 pl-5 py-14 lg:py-16 xl:py-18 2xl:py-20 rounded-r-full"
      >
        <ArrowLeft
          color="#FFFCF5"
          className="size-12 lg:size-15 xl:size-18 2xl:size-22"
        />
      </button>

      {/* Project Cards */}
      <div className="flex gap-4 flex-col flex-1 md:flex-row md:h-[40vh] mx-10">
        {projects.map((project, index) =>
          index === activeIndex ? (
            <article
              key={project.slug}
              className="bg-[#B8B448] flex rounded-2xl grow"
            >
              <h2 className="text-[#FFFCF5] text-xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-semibold p-4">
                {project.title}
              </h2>
            </article>
          ) : (
            <button
              key={project.slug}
              onClick={() => setActiveIndex(index)}
              className="md:[writing-mode:vertical-rl] md:rotate-180 bg-[#FFFCF5] font-semibold text-[#F6C2D7] font-display text-xl flex p-4 rounded-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl md:h-full md:w-20"
            >
              {project.title}
            </button>
          )
        )}
      </div>

      {/* Right arrow */}
      <button
        onClick={() => nextProj()}
        className="hidden md:flex bg-[#F487B2] pr-3 pl-5 py-14 lg:py-16 xl:py-18 2xl:py-20 rounded-l-full"
      >
        <ArrowRight
          color="#FFFCF5"
          className="size-12 lg:size-15 xl:size-18 2xl:size-22"
        />
      </button>
    </div>
  );
}
