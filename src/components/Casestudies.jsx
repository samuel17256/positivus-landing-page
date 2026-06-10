import React from "react";
import LearnMoreBtn2 from "./buttons/LearnMoreBtn2";

const Casestudies = () => {
  return (
    <div className="flex flex-col  py-18 mx-auto max-w-7xl">
      <div className="flex items-center gap-8 py-14">
        <h1 className="bg-[#b9ff66] px-1 text-xl rounded-lg font-medium py-2">Case studies</h1>
        <p className="text-sm max-w-sm">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Earum animi
          libero officia?
        </p>
      </div>
      <div className="bg-[#191a23] grid grid-cols-3 p-6 rounded-4xl">
        <div className="px-10 py-6 border-r-2 border-r-gray-200 text-white flex flex-col gap-4">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi
            voluptate ea quidem illum cupiditate culpa, in error nulla!
            Aspernatur, odio?
          </p>
          <div>
            <button className="text-[#b9ff66]">Learn more</button>
          </div>
        </div>
          <div className="px-10 py-6 border-r-2 border-r-gray-200 text-white flex flex-col gap-4">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi
            voluptate ea quidem illum cupiditate culpa, in error nulla!
            Aspernatur, odio?
          </p>
          <div>
            <button className="text-[#b9ff66]">Learn more</button>
          </div>
        </div>
          <div className="px-10 py-6 text-white flex flex-col gap-4">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi
            voluptate ea quidem illum cupiditate culpa, in error nulla!
            Aspernatur, odio? Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
          <div>
            <button className="text-[#b9ff66]">Learn more</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Casestudies;
