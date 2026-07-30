import React from "react";
import PPict from "../assets/meh.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

const socialLinks = [
  { icon: faInstagram, url: "#" },
  { icon: faGithub, url: "#" },
  { icon: faLinkedin, url: "#" },
  { icon: faWhatsapp, url: "#" },
];

const ProfileSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-zinc-950 text-zinc-200 overflow-hidden pt-20"
    >
      <div className="absolute -top-40 right-10 h-100 w-100 rounded-full z-10 bg-teal-400/30 blur-3xl"></div>
      <div className="absolute bottom-0 -left-40 h-80 w-80 rounded-full bg-teal-400/30 blur-3xl"></div>

      <div className="absolute left-10 bottom-0 hidden md:flex flex-col items-center z-20">
        <ul className="space-y-6 text-xl text-zinc-400">
          {socialLinks.map((social, idx) => (
            <li
              key={idx}
              className="cursor-pointer hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"
            >
              <a href={social.url} target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={social.icon} />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 h-24 w-[2px] rounded-full bg-gradient-to-b from-teal-400/50 to-transparent"></div>
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col-reverse items-center justify-center gap-12 py-10 md:flex-row md:justify-between md:px-20 lg:px-28">
        <div className="z-10 w-full max-w-xl text-center md:text-left px-6 md:px-0 md:ml-16 lg:ml-20">
          <p className="mb-4 text-teal-400 tracking-[0.3em] uppercase text-sm font-semibold flex items-center justify-center md:justify-start gap-2">
            <span className="text-2xl animate-wave">👋🏻</span> WELCOME
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-zinc-100">
            I'm <span className="text-teal-400">Kevin</span>
            <span className="text-zinc-100">,</span>
            <br />
            <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-medium text-zinc-400 italic">
              the{" "}
              <span className="underline decoration-teal-400/50 decoration-2 underline-offset-4">
                developer
              </span>{" "}
              you dreamed to be.
            </span>
          </h1>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:justify-center md:justify-start">
            <button className="cursor-pointer w-full sm:w-auto rounded-lg bg-teal-400 px-8 py-3.5 font-semibold text-zinc-950 transition-all hover:bg-teal-300 hover:shadow-[0_0_20px_rgba(45,212,191,0.3)]">
              Contact Me
            </button>
            <button className="cursor-pointer w-full sm:w-auto rounded-lg border-2 border-teal-400/50 px-8 py-3.5 font-medium text-zinc-200 transition-all hover:border-teal-400 hover:bg-teal-400/10">
              Download CV
            </button>
          </div>

          {/* Mobile Social Links */}
          <div className="mt-12 flex items-center justify-center gap-8 md:hidden text-2xl text-zinc-400">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                className="hover:text-teal-400 transition-colors"
                target="_blank"
              >
                <FontAwesomeIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center w-full md:w-1/2">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 md:h-80 md:w-80 rounded-full bg-teal-400/20 blur-[80px]"></div>

          <div className="relative overflow-hidden rounded-full border border-zinc-800 bg-zinc-900/50 shadow-2xl p-2">
            <img
              src={PPict}
              alt="Kevin"
              className="
                relative
                w-56 h-56
                sm:w-64 sm:h-64
                md:w-80 md:h-80
                lg:w-[380px] lg:h-[380px]
                rounded-full
                object-cover
                grayscale contrast-125 brightness-90 hover:grayscale-0
                transition-all duration-500 ease-in-out
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
