import React from "react";

// --- DUMMY DATA (12 Projects) ---
// Gambar menggunakan placeholder dari Unsplash agar visualnya langsung terlihat
const complexProjects = [
  {
    id: 1,
    title: "Persona Intelligence Platform",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    duration: "6 Months",
    location: "Jakarta (Onsite)",
    contribution: "Fullstack & Data Pipeline",
    description:
      "Developed a web-based banking application to analyze customer transaction histories. Extracted operational insights for internal risk and marketing divisions using automated ETL pipelines.",
  },
  {
    id: 2,
    title: "Workload Analysis Dashboard",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    duration: "3 Months",
    location: "Remote",
    contribution: "Frontend Developer",
    description:
      "Built a dedicated workload analysis dashboard component using Vite, Tailwind CSS, and integrated it with Apache Superset to visualize complex datasets for the management team.",
  },
  {
    id: 3,
    title: "AI Profiling System (Thesis)",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    duration: "8 Months",
    location: "Academic",
    contribution: "AI Researcher",
    description:
      "Drafted and developed an academic thesis model focused on artificial intelligence profiling models and personalisierung systems within the banking sector.",
  },
  {
    id: 4,
    title: "Core Banking API Gateway",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
    duration: "4 Months",
    location: "Jakarta (Hybrid)",
    contribution: "Backend Engineer",
    description:
      "Architected a secure API gateway handling millions of daily transactions, implementing rate limiting, caching, and robust security protocols for third-party integrations.",
  },
  {
    id: 5,
    title: "Enterprise Fraud Detection",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    duration: "5 Months",
    location: "Jakarta (Onsite)",
    contribution: "Data Engineer",
    description:
      "Engineered real-time data streaming pipelines using Kafka and IBM DataStage to detect anomalous transaction patterns and flag potential fraud within milliseconds.",
  },
  {
    id: 6,
    title: "Corporate E-Wallet Migration",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
    duration: "4 Months",
    location: "Remote",
    contribution: "DevOps & DB Admin",
    description:
      "Successfully migrated legacy wallet database to a modern PostgreSQL cluster with zero downtime, establishing automated CI/CD pipelines via GitHub Actions.",
  },
];

const microProjects = [
  {
    id: 7,
    title: "Markdown Notes App",
    duration: "2 Weeks",
    contribution: "Solo Developer",
    image:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 8,
    title: "Crypto Price Tracker",
    duration: "1 Week",
    contribution: "Solo Developer",
    image:
      "https://images.unsplash.com/photo-1605792657660-596af9009e82?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Portfolio V1",
    duration: "3 Weeks",
    contribution: "Solo Developer",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 10,
    title: "CLI Weather Tool",
    duration: "3 Days",
    contribution: "Solo Developer",
    image:
      "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 11,
    title: "Expense API Boilerplate",
    duration: "2 Weeks",
    contribution: "Solo Developer",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 12,
    title: "React Auth Hook",
    duration: "1 Week",
    contribution: "Solo Developer",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=500&auto=format&fit=crop",
  },
];

const ProjectLists = ({ activeTab }) => {
  return (
    <div className="w-full transition-all duration-500 ease-in-out">
      {activeTab === "complex" && (
        <div className="flex flex-col gap-20">
          {complexProjects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 items-center group`}
              >
                <div className="w-full lg:w-3/5 h-[300px] md:h-[400px] rounded-2xl overflow-hidden relative border border-zinc-800 shadow-2xl">
                  <div className="absolute inset-0 bg-teal-500/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                  />
                </div>

                <div
                  className={`w-full lg:w-2/5 flex flex-col z-20 lg:-mt-0 -mt-16 ${isEven ? "lg:-ml-16" : "lg:-mr-16"}`}
                >
                  <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-700/50 p-6 md:p-8 rounded-2xl shadow-xl transition-all duration-300 group-hover:border-teal-400/50">
                    <h3 className="text-2xl font-bold text-zinc-100 mb-4">
                      {project.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4 text-xs font-medium">
                      <span className="px-3 py-1 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md">
                        📍 {project.location}
                      </span>
                      <span className="px-3 py-1 bg-teal-400/10 text-teal-400 border border-teal-400/20 rounded-md">
                        ⏳ {project.duration}
                      </span>
                      <span className="px-3 py-1 bg-teal-400/10 text-teal-400 border border-teal-400/20 rounded-md">
                        🛠 {project.contribution}
                      </span>
                    </div>

                    <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === "micro" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {microProjects.map((project) => (
            <div
              key={project.id}
              className="group relative h-[250px] rounded-2xl overflow-hidden border border-zinc-800 cursor-pointer bg-zinc-900"
            >
              {/* Image with overlay gradient */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-40 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>

              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end transition-transform duration-300 group-hover:-translate-y-2">
                <h3 className="text-xl font-bold text-zinc-100 group-hover:text-teal-400 transition-colors mb-2">
                  {project.title}
                </h3>

                <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                  <div className="flex items-center gap-2 text-xs font-medium mt-2">
                    <span className="px-2 py-1 bg-teal-400/10 text-teal-400 border border-teal-400/20 rounded-md">
                      {project.duration}
                    </span>
                    <span className="text-zinc-400">
                      {project.contribution}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectLists;
