import React, { useState } from "react";
import ProjectLists from "../components/ProjectLists";

const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState("complex");

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-zinc-950 text-zinc-200 overflow-hidden py-24"
    >
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 w-full z-10 relative">
        <div className="mb-12 flex flex-col items-end">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-100">
            <span className="text-teal-400">Proj</span>
            <span>ects</span>
          </h1>
          <div className="h-1 w-20 bg-teal-400 mt-4 rounded-full"></div>
        </div>

        <div className="flex justify-end mb-16">
          <div className="flex p-1 bg-zinc-900 border border-zinc-600/90 rounded-full shadow-inner relative">
            <div
              className={`absolute top-1 bottom-1 w-[160px] bg-teal-400/10 border border-teal-400/50 rounded-full transition-all duration-300 ease-out z-0 ${
                activeTab === "complex" ? "left-1" : "left-[165px]"
              }`}
            ></div>

            <button
              onClick={() => setActiveTab("complex")}
              className={`relative z-10 w-[160px] py-2.5 text-sm font-semibold rounded-full cursor-pointer transition-colors duration-300 ${
                activeTab === "complex"
                  ? "text-teal-400"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Complex / Team
            </button>
            <button
              onClick={() => setActiveTab("micro")}
              className={`relative z-10 w-[160px] py-2.5 text-sm font-semibold rounded-full cursor-pointer transition-colors duration-300 ${
                activeTab === "complex"
                  ? "text-zinc-500 hover:text-zinc-300"
                  : "text-teal-400"
              }`}
            >
              Micro / Solo
            </button>
          </div>
        </div>

        <ProjectLists activeTab={activeTab} />
      </div>
    </section>
  );
};

export default ProjectsSection;
