import React, { useState, useEffect } from "react";

const allCertificates = Array.from({ length: 22 }, (_, i) => ({
  id: i + 1,
  title:
    [
      "IBM DataStage Enterprise Professional v11.x",
      "Google Cloud Professional Data Engineer",
      "Meta Advanced React & Next.js Architecture",
      "AWS Certified Solutions Architect",
      "Apache Superset & Data Visualization",
      "Oracle Certified Professional: Java SE",
      "Microsoft Certified: Azure Data Fundamentals",
      "Certified Kubernetes Administrator (CKA)",
      "PostgreSQL Database Administration",
      "BNI ODP IT Excellence Award",
      "Cybersecurity Fundamentals (CSX)",
      "Data Pipeline Design Pattern Masterclass",
    ][i % 12] + ` ${i > 11 ? "(Level II)" : ""}`,
  issuer: [
    "IBM",
    "Google",
    "Meta",
    "AWS",
    "Apache",
    "Oracle",
    "Microsoft",
    "Linux Foundation",
    "BNI",
  ][i % 9],
  date: `202${Math.floor(Math.random() * 4) + 3}`,
  image: [
    "https://images.unsplash.com/photo-1589330694653-ded6df03f754?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  ][i % 4],
}));

const ITEMS_PER_PAGE = 10;

const CertificateLists = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCert, setActiveCert] = useState(allCertificates[0]);
  const [isFading, setIsFading] = useState(false);

  const totalPages = Math.ceil(allCertificates.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = allCertificates.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const leftItems = currentItems.slice(0, 5);
  const rightItems = currentItems.slice(5, 10);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };
  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  useEffect(() => {
    if (currentItems.length > 0) {
      handleHover(currentItems[0]);
    }
  }, [currentPage]);

  const handleHover = (cert) => {
    if (cert.id === activeCert.id) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveCert(cert);
      setIsFading(false);
    }, 150); // Kecepatan transisi
  };

  const ListCard = ({ cert, position }) => {
    const isActive = activeCert.id === cert.id;
    const borderClass =
      position === "left"
        ? `border-r-2 ${isActive ? "border-teal-400 bg-zinc-900/80" : "border-transparent hover:border-zinc-700 hover:bg-zinc-900/40"}`
        : `border-l-2 ${isActive ? "border-teal-400 bg-zinc-900/80" : "border-transparent hover:border-zinc-700 hover:bg-zinc-900/40"}`;

    return (
      <div
        onMouseEnter={() => handleHover(cert)}
        onClick={() => handleHover(cert)}
        className={`cursor-pointer p-4 transition-all duration-300 flex flex-col justify-center min-h-[85px] ${borderClass}`}
      >
        <h3
          className={`text-sm md:text-base font-bold line-clamp-1 transition-colors ${isActive ? "text-teal-400" : "text-zinc-300"}`}
        >
          {cert.title}
        </h3>
        <div className="flex justify-between items-center mt-1.5 opacity-70 text-xs md:text-sm">
          <span className="text-zinc-400">{cert.issuer}</span>
          <span className="font-mono text-zinc-500">{cert.date}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col gap-8">
      <div className="flex justify-between items-center px-2">
        <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest">
          Page <span className="text-teal-400">{currentPage}</span> of{" "}
          {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
              currentPage === 1
                ? "border-zinc-800 text-zinc-700 cursor-not-allowed"
                : "border-zinc-600 text-zinc-300 hover:border-teal-400 hover:text-teal-400 bg-zinc-900"
            }`}
          >
            ←
          </button>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
              currentPage === totalPages
                ? "border-zinc-800 text-zinc-700 cursor-not-allowed"
                : "border-zinc-600 text-zinc-300 hover:border-teal-400 hover:text-teal-400 bg-zinc-900"
            }`}
          >
            →
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 min-h-[500px]">
        <div className="lg:hidden w-full aspect-video rounded-xl overflow-hidden border border-zinc-800 relative bg-zinc-900">
          <img
            src={activeCert.image}
            alt="Preview"
            className={`w-full h-full object-cover transition-opacity duration-300 ${isFading ? "opacity-0" : "opacity-100"}`}
          />
        </div>

        <div className="w-full lg:w-[30%] flex flex-col gap-1">
          {leftItems.map((cert) => (
            <ListCard key={cert.id} cert={cert} position="left" />
          ))}
        </div>

        <div className="hidden lg:flex lg:w-[40%] flex-col relative border border-zinc-800/80 rounded-2xl bg-zinc-900/30 overflow-hidden shadow-2xl">
          <div className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur-md border border-zinc-700 px-3 py-1 rounded-full text-xs font-semibold text-teal-400 z-20">
            Previewing
          </div>

          <div className="w-full h-[60%] relative bg-zinc-950 flex items-center justify-center p-6">
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at center, #fff 1px, transparent 1px)",
                backgroundSize: "15px 15px",
              }}
            ></div>
            <img
              src={activeCert.image}
              alt="Certificate Detail"
              className={`max-w-full max-h-full object-contain drop-shadow-2xl transition-all duration-300 ease-out ${
                isFading
                  ? "scale-95 opacity-0 blur-sm"
                  : "scale-100 opacity-100 blur-0"
              }`}
            />
          </div>

          <div
            className={`flex flex-col p-6 border-t border-zinc-800/80 bg-gradient-to-b from-zinc-900/50 to-zinc-950 flex-1 justify-center transition-opacity duration-300 ${isFading ? "opacity-0" : "opacity-100"}`}
          >
            <h2 className="text-xl font-bold text-zinc-100 mb-2 leading-snug">
              {activeCert.title}
            </h2>
            <div className="flex items-center gap-3 mt-auto">
              <span className="px-3 py-1 bg-zinc-800 text-zinc-300 rounded-md text-xs font-medium border border-zinc-700">
                🏢 {activeCert.issuer}
              </span>
              <span className="px-3 py-1 bg-teal-400/10 text-teal-400 rounded-md text-xs font-medium border border-teal-400/20">
                📅 {activeCert.date}
              </span>
            </div>
            <button className="mt-6 w-full py-2.5 bg-zinc-800 hover:bg-teal-400 hover:text-zinc-950 text-zinc-300 font-semibold rounded-lg transition-colors border border-zinc-700 hover:border-transparent text-sm">
              Verify Credential
            </button>
          </div>
        </div>

        <div className="w-full lg:w-[30%] flex flex-col gap-1">
          {rightItems.map((cert) => (
            <ListCard key={cert.id} cert={cert} position="right" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CertificateLists;
