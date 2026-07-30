import React from "react";

const Stats = () => {
  return (
    <div className="flex flex-col mt-6 md:mt-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-[1px] w-1/4 bg-teal-400"></div>
        <h2 className="italic text-sm md:text-md font-semibold text-zinc-400 whitespace-nowrap uppercase">
          My Current Statistic
        </h2>
        <div className="h-[1px] w-full bg-teal-400"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 text-center">
        <div className="flex flex-col items-center justify-start">
          <p className="text-4xl md:text-5xl font-extrabold text-zinc-100 flex items-baseline">
            4
            <span className="text-teal-400 text-3xl md:text-4xl font-bold ml-1">
              +
            </span>
          </p>
          <p className="text-sm text-zinc-400 font-medium mt-2 leading-snug max-w-[100px]">
            Years of Experience
          </p>
        </div>

        <div className="flex flex-col items-center justify-start">
          <p className="text-4xl md:text-5xl font-extrabold text-zinc-100 flex items-baseline">
            20
            <span className="text-teal-400 text-3xl md:text-4xl font-bold ml-1">
              +
            </span>
          </p>
          <p className="text-sm text-zinc-400 font-medium mt-2 leading-snug max-w-[100px]">
            Projects Completed
          </p>
        </div>

        <div className="flex flex-col items-center justify-start">
          <p className="text-4xl md:text-5xl font-extrabold text-zinc-100 flex items-baseline">
            96
            <span className="text-teal-400 text-3xl md:text-4xl font-bold ml-1">
              %
            </span>
          </p>
          <p className="text-sm text-zinc-400 font-medium mt-2 leading-snug max-w-[120px]">
            Positive Client Feedback
          </p>
        </div>

        <div className="flex flex-col items-center justify-start">
          <p className="text-4xl md:text-5xl font-extrabold text-zinc-100 flex items-baseline">
            12
            <span className="text-teal-400 text-3xl md:text-4xl font-bold ml-1">
              +
            </span>
          </p>
          <p className="text-sm text-zinc-400 font-medium mt-2 leading-snug max-w-[100px]">
            Provided Services
          </p>
        </div>
      </div>
    </div>
  );
};

export default Stats;
