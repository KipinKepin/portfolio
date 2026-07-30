import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGitAlt,
  faGithub,
  faJsSquare,
  faNodeJs,
  faReact,
  faTailwindCss,
} from "@fortawesome/free-brands-svg-icons";
import { DiMsqlServer } from "react-icons/di";
import { FaFigma } from "react-icons/fa";
import { GrMysql, GrOracle } from "react-icons/gr";
import { RiFirebaseFill, RiNextjsFill } from "react-icons/ri";
import {
  SiAntdesign,
  SiApachesuperset,
  SiDaisyui,
  SiExpress,
  SiGithubactions,
  SiPostgresql,
  SiPostman,
  SiRedux,
} from "react-icons/si";

const IbmDatastageIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 32 32"
  >
    <path
      fill="currentColor"
      d="M27 22.1V13h-2v9.1c-1.4.4-2.5 1.5-2.9 2.9H13v2h9.1c.4 1.7 2 3 3.9 3c2.2 0 4-1.8 4-4c0-1.9-1.3-3.4-3-3.9M26 28c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2m-16 2H2v-8h8zm-6-2h4v-4H4zM9.9 7H19V5H9.9c-.5-1.7-2-3-3.9-3c-2.2 0-4 1.8-4 4c0 1.9 1.3 3.4 3 3.9V19h2V9.9C8.4 9.5 9.5 8.4 9.9 7M6 8c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2"
    />
    <path fill="currentColor" d="M22 2v2h4.6L11 19.6l1.4 1.4L28 5.4V10h2V2z" />
  </svg>
);

const techIcons = [
  { icon: <FontAwesomeIcon icon={faJsSquare} />, name: "JavaScript" },
  { icon: <FontAwesomeIcon icon={faReact} />, name: "React" },
  { icon: <SiRedux />, name: "Redux" },
  { icon: <RiNextjsFill />, name: "Next.js" },
  { icon: <SiExpress />, name: "Express.js" },
  { icon: <FontAwesomeIcon icon={faNodeJs} />, name: "Node.js" },
  { icon: <SiApachesuperset />, name: "Superset" },
  { icon: <IbmDatastageIcon />, name: "DataStage" },
  { icon: <FontAwesomeIcon icon={faTailwindCss} />, name: "Tailwind" },
  { icon: <SiDaisyui />, name: "DaisyUI" },
  { icon: <SiAntdesign />, name: "Ant Design" },
  { icon: <FaFigma />, name: "Figma" },
  { icon: <SiPostman />, name: "Postman" },
  { icon: <FontAwesomeIcon icon={faGitAlt} />, name: "Git" },
  { icon: <FontAwesomeIcon icon={faGithub} />, name: "GitHub" },
  { icon: <SiGithubactions />, name: "GitHub Actions" },
  { icon: <SiPostgresql />, name: "PostgreSQL" },
  { icon: <GrMysql />, name: "MySQL" },
  { icon: <DiMsqlServer />, name: "SQL Server" },
  { icon: <GrOracle />, name: "Oracle DB" },
  { icon: <RiFirebaseFill />, name: "Firebase" },
];

const Techstack = () => {
  return (
    <div className="flex flex-col mb-3">
      <div className="flex items-center gap-4 mb-6 md:mb-8">
        <div className="h-[1px] w-1/4 bg-teal-400"></div>
        <h2 className="italic text-sm md:text-md font-semibold text-zinc-400 whitespace-nowrap uppercase">
          Techstack
        </h2>
        <div className="h-[1px] w-full bg-teal-400"></div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 bg-zinc-600/40 p-3 rounded-2xl">
        {techIcons.map((tech, index) => (
          <div
            key={index}
            className="
              group flex flex-col items-center justify-center gap-2
              aspect-square rounded-xl 
              bg-zinc-900/90 border border-zinc-800/80 
              transition-all duration-300 ease-in-out
              hover:-translate-y-1 hover:border-teal-400/50 hover:bg-[#febaad]/10
              hover:shadow-[0_0_15px_rgba(45,212,191,0.15)]
              cursor-pointer p-2
            "
          >
            <div className="flex items-center justify-center w-10 h-10 text-3xl text-zinc-100 transition-colors duration-300 group-hover:text-teal-400">
              {tech.icon}
            </div>

            <span className="text-[10px] sm:text-xs font-medium text-teal-400 text-center transition-colors duration-300 group-hover:text-zinc-100">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Techstack;
