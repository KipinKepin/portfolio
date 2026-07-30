import React from "react";
import CertificateLists from "../components/CertificateLists";

const CertificatesSection = () => {
  return (
    <section
      id="certifications"
      className="relative min-h-screen bg-zinc-950 text-zinc-200 overflow-hidden py-24 flex flex-col justify-center"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-teal-500/5 rounded-[100%] blur-[150px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 w-full z-10 relative">
        <div className="mb-12 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-100">
            <span>Licenses & </span>
            <span className="text-teal-400">Certifications</span>
          </h1>
          <div className="h-1 w-24 bg-teal-400 mt-4 rounded-full"></div>
        </div>

        <CertificateLists />
      </div>
    </section>
  );
};

export default CertificatesSection;
