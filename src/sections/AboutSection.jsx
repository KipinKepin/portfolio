import React from "react";
import About from "../components/About";
import Techstack from "../components/Techstack";
import Stats from "../components/Stats";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-zinc-950 text-zinc-200 py-24 relative overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 w-full z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-100">
            About <span className="text-teal-400">Me</span>
          </h1>
          <div className="h-1 w-20 bg-teal-400 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
          <div className="w-full lg:w-1/2">
            <About />
          </div>

          <div className="w-full lg:w-1/2">
            <Techstack />
            <Stats />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
