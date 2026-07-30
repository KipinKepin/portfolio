import React from "react";

const About = () => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-4 mb-6 md:mb-8">
        <div className="h-[1px] w-1/4 bg-teal-400"></div>
        <h2 className="italic text-sm md:text-md font-semibold text-zinc-400 whitespace-nowrap uppercase">
          Introduction
        </h2>
        <div className="h-[1px] w-full bg-teal-400"></div>
      </div>

      <div className="space-y-5 text-zinc-400 leading-relaxed text-lg text-justify md:text-left">
        <p className="text-justify">
          I'm currently working as a{" "}
          <strong className="text-teal-400 font-medium">Data Engineer</strong>{" "}
          after graduating from the{" "}
          <strong className="text-zinc-200 font-medium">
            Officer Development Program (ODP) IT
          </strong>{" "}
          at Bank Negara Indonesia (BNI). My current role involves working with
          data pipelines, ETL processes, databases, and ensuring data is
          reliable and accessible for business needs.
        </p>

        <p className="text-justify">
          Before becoming a Data Engineer, I built my foundation as a{" "}
          <strong className="text-zinc-200 font-medium">
            Full Stack Web Developer
          </strong>
          . Throughout my academic journey and internships, I developed several
          web applications using modern technologies such as React, Express.js,
          Laravel, MySQL, and PostgreSQL. These experiences strengthened both my
          frontend and backend development skills while teaching me how to build
          scalable and user-friendly applications.
        </p>

        <p className="text-justify">
          I enjoy learning new technologies and continuously expanding my
          knowledge, whether it's software engineering, cloud computing, system
          design, or artificial intelligence. I believe that technology should
          not only solve problems but also provide meaningful experiences for
          users.
        </p>

        <p className="text-justify">
          Outside of work, I enjoy exploring UI/UX design, building personal
          projects, and improving my problem-solving skills through coding
          challenges. I'm always excited to take on new opportunities that allow
          me to grow as both an engineer and a lifelong learner.
        </p>
      </div>
    </div>
  );
};

export default About;
