import React from "react";
import experienceData from "../utils/expData.js";

const ExperiencesSection = () => {
  return (
    <section
      id="experiences"
      className="relative min-h-screen bg-zinc-950 text-zinc-200 overflow-hidden py-24"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 w-full z-10 relative">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-100">
            <span>Experi</span>
            <span className="text-teal-400">ences</span>
          </h1>
          <div className="h-1 w-20 bg-teal-400 mt-4 rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          {experienceData.map((exp, expIdx) => (
            <div key={expIdx} className="relative flex gap-6 md:gap-8">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-zinc-700/60 border border-zinc-800 flex items-center justify-center z-10 shadow-lg shadow-zinc-950/50">
                  <span className="font-extrabold text-teal-400 text-sm md:text-base tracking-wider">
                    {exp.companyIcon}
                  </span>
                </div>

                {exp.roles.length > 0 && (
                  <div className="w-[2px] h-full bg-teal-300/40 my-2 rounded-full"></div>
                )}
              </div>

              <div className="flex-1 pb-4">
                <h2 className="text-xl md:text-2xl font-bold text-zinc-100 mt-2 md:mt-3">
                  {exp.company}
                </h2>

                <div
                  className={`mt-8 ${exp.roles.length > 1 ? "space-y-10" : "space-y-6"}`}
                >
                  {exp.roles.map((role, roleIdx) => (
                    <div key={roleIdx} className="relative group">
                      {exp.roles.length > 0 && (
                        <div className="absolute -left-[42px] md:-left-[51px] top-2 w-3 h-3 rounded-full bg-zinc-950 border-[2.5px] border-zinc-600 z-10 transition-colors duration-300 group-hover:border-teal-400 group-hover:shadow-[0_0_10px_rgba(45,212,191,0.5)]"></div>
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                        <h3 className="text-lg md:text-xl font-semibold text-zinc-200 group-hover:text-teal-400 transition-colors duration-300">
                          {role.title}
                        </h3>
                        <span className="text-xs md:text-sm font-medium text-teal-400/80 bg-teal-400/10 border border-teal-400/20 px-3 py-1.5 rounded-full w-fit mt-2 sm:mt-0">
                          {role.duration}
                        </span>
                      </div>

                      <p className="text-sm md:text-md text-zinc-500 mb-4 font-medium">
                        {role.location}{" "}
                        {role.type !== "" && <i>({role.type})</i>}
                      </p>
                      <p
                        className="text-sm md:text-base text-zinc-400 leading-relaxed text-justify"
                        dangerouslySetInnerHTML={{ __html: role.description }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencesSection;
