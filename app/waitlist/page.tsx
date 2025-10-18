"use client";
import FormModal from "@/components/FormModal";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { MdCheckBox } from "react-icons/md";
const WaitlistPage = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <main className="max-w-[1240px] py-40 mx-auto">
      <div className="flex items-center flex-col">
        <h1 className="text-center font-slab font-bold text-6xl">
          Make Your Website Instantly{" "}
          <span className="inline-block bg-orange-500 text-white">
            ADA-Compliant
          </span>{" "}
          <br /> Before You Get Sued!
        </h1>
        <p className="text-center text-gray-600 font-sans py-4">
          Meet Webaudit, the AI-powered ADA & WCAG compliance auditor that scans
          your site, finds issues, <br /> and tells you exactly how to fix them
          in seconds.
        </p>
        <button
          onClick={() => setOpenModal((prev) => !prev)}
          className="button-component--dark cursor-pointer flex items-center px-4 py-2 gap-2 rounded-full font-sans"
        >
          Join the Waitlist
          <FiArrowUpRight className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-2xl" />
        </button>
        <div className="flex gap-2 text-xs text-gray-800 font-sans font-light mt-5">
          <p className="flex items-center gap-1">
            <MdCheckBox />
            No coding required.
          </p>
          <p className="flex items-center gap-1">
            <MdCheckBox />
            Works with Shopify, Webflow, WordPress & custom sites.
          </p>
          <p className="flex items-center gap-1">
            <MdCheckBox />
            Instant report with AI-generated fixes.
          </p>
        </div>
      </div>
      {openModal && <FormModal onClose={(bool) => setOpenModal(bool)} />}
    </main>
  );
};

export default WaitlistPage;
