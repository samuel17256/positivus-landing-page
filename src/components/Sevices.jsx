import React from "react";
import LearnMoreBtn from "./buttons/LearnMoreBtn";
import LearnMoreBtn2 from "./buttons/LearnMoreBtn2";

const Sevices = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="flex items-center gap-8 py-14">
        <h1 className="bg-[#b9ff66] px-1 text-xl rounded-lg font-medium py-2">
          Our Services
        </h1>
        <p className="text-sm max-w-sm">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Earum animi
          libero officia?
        </p>
      </div>
       <div className="grid grid-cols-2 gap-10">
        <div className="bg-gray-200 flex items-center py-10 px-4 border-t border-l border-r border-b-4 rounded-4xl shadow-md justify-between">
          <div className="flex flex-col gap-10">
            <h2 className="bg-[#b9ff66] text-black text-lg px-2 py-1 rounded-lg flex flex-col">
              <span>Search Engine </span>
              <span>Optimization</span>
            </h2>
            <LearnMoreBtn />
          </div>
          <img src="./Illustration (1).png" alt="" />
        </div>
        <div className="bg-[#b9ff66] flex items-center py-10 px-4 border-t border-l border-r border-b-4 rounded-4xl shadow-md justify-between">
          <div className="flex flex-col gap-10">
            <h2 className="bg-[#f2f4f1] text-black text-lg px-2 py-1 rounded-lg flex flex-col">
              <span>Pay-per-click </span>
              <span>advertising</span>
            </h2>
            <LearnMoreBtn />
          </div>
          <img src="./Illustration (2).png" alt="" />
        </div>
        <div className="bg-[#191a23] flex items-center py-10 px-4 border-t border-l border-r border-b-4 rounded-4xl shadow-md justify-between">
          <div className="flex flex-col gap-10">
            <h2 className="bg-[#eff3eb] text-black text-lg px-2 py-1 rounded-lg flex flex-col">
              <span>Social media </span>
              <span>Marketing</span>
            </h2>
            <LearnMoreBtn2 />
          </div>
          <img src="./Illustration (3).png" alt="" />
        </div>
        <div className="bg-gray-200 flex items-center py-10 px-4 border-t border-l border-r border-b-4 rounded-4xl shadow-md justify-between">
          <div className="flex flex-col gap-10">
            <h2 className="bg-[#b9ff66] text-black text-lg px-2 py-1 rounded-lg flex flex-col">
              <span>Email</span>
              <span>marketing</span>
            </h2>
            <LearnMoreBtn />
          </div>
          <img
            src="./tokyo-sending-messages-from-one-place-to-another 1.png"
            alt=""
          />
        </div>
        <div className="bg-[#b9ff66] flex items-center py-10 px-4 border-t border-l border-r border-b-4 rounded-4xl shadow-md justify-between">
          <div className="flex flex-col gap-10">
            <h2 className="bg-[#f9fbf6] text-black text-lg px-2 py-1 rounded-lg flex flex-col">
              <span>Content</span>
              <span>Creation</span>
            </h2>
            <LearnMoreBtn />
          </div>
          <img src="./Illustration (4).png" alt="" />
        </div>
        <div className="bg-[#191a23] flex items-center py-10 px-4 border-t border-l border-r border-b-4 rounded-4xl shadow-md justify-between">
          <div className="flex flex-col gap-10">
            <h2 className="bg-[#b9ff66] text-black text-lg px-2 py-1 rounded-lg flex flex-col">
              <span>Analytic and</span>
              <span>Tracking</span>
            </h2>
            <LearnMoreBtn2 />
          </div>
          <img src="./Illustration (5).png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Sevices;
