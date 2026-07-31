import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faWhatsapp,
  faMailchimp,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faCopy } from "@fortawesome/free-solid-svg-icons";
import SendMail from "../components/SendMail";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-zinc-950 text-zinc-200 overflow-hidden py-24 flex items-center justify-center"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-teal-500/5 rounded-[100%] blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 w-full z-10 relative">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-6">
            Get in <span className="text-teal-400">touch</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            Do you have any questions or would like to work together? Contact me
            through one of the channels below. Or if you prefer, fill out the
            contact form and I will get back to you as soon as possible.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          <SendMail />

          <div className="w-full lg:w-[60%] grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-zinc-900/30 border border-zinc-500/80 rounded-3xl p-6 md:p-8 flex flex-col justify-center group hover:border-teal-400/50 hover:bg-zinc-900/60 transition-all duration-300">
              <div className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-100 bg-zinc-800/30 mb-6 group-hover:text-teal-400 group-hover:border-teal-400/30 transition-colors">
                <FontAwesomeIcon icon={faWhatsapp} />
              </div>
              <h4 className="text-zinc-100 font-bold text-lg mb-2">Whatsapp</h4>
              <p className="text-zinc-400 text-sm font-medium">
                +62 851 5503 5225
              </p>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-500/80 rounded-3xl p-6 md:p-8 flex flex-col justify-center group hover:border-teal-400/50 hover:bg-zinc-900/60 transition-all duration-300 relative">
              <div className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 bg-zinc-800/30 mb-6 group-hover:text-teal-400 group-hover:border-teal-400/30 transition-colors">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <h4 className="text-zinc-100 font-bold text-lg mb-2">E-mail</h4>
              <div className="flex items-center justify-between">
                <p className="text-zinc-400 text-sm font-medium truncate pr-2">
                  samosirkevin873@gmail.com
                </p>
                <button
                  className="text-zinc-500 hover:text-teal-400 transition-colors cursor-pointer"
                  title="Copy to clipboard"
                >
                  <FontAwesomeIcon icon={faCopy} />
                </button>
              </div>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-500/80 rounded-3xl p-6 md:p-8 flex flex-col justify-center group hover:border-teal-400/50 hover:bg-zinc-900/60 transition-all duration-300">
              <div className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 bg-zinc-800/30 mb-6 group-hover:text-teal-400 group-hover:border-teal-400/30 transition-colors">
                <FontAwesomeIcon icon={faLinkedin} />
              </div>
              <h4 className="text-zinc-100 font-bold text-lg mb-2">Linkedin</h4>
              <a
                href="https://linkedin.com/in/kevin-willys-nathaneil-samosir-926a45207/"
                target="_blank"
                className="text-zinc-400 text-sm font-medium hover:text-teal-400 transition-colors"
              >
                /in/kevin-willys-nathaneil-samosir-926a45207/
              </a>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-500/80 rounded-3xl p-6 md:p-8 flex flex-col justify-center group hover:border-teal-400/50 hover:bg-zinc-900/60 transition-all duration-300">
              <div className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 bg-zinc-800/30 mb-6 group-hover:text-teal-400 group-hover:border-teal-400/30 transition-colors">
                <FontAwesomeIcon icon={faGithub} />
              </div>
              <h4 className="text-zinc-100 font-bold text-lg mb-2">Github</h4>
              <a
                href="https://github.com/KipinKepin"
                target="_blank"
                className="text-zinc-400 text-sm font-medium hover:text-teal-400 transition-colors truncate"
              >
                github.com/KipinKepin
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
