import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="py-40 text-center">
      <div className="flex items-center flex-col justify-center gap-3">
        <h1 className="text-6xl font-bold font-slab">
          Your Website Is Vulnerable Right Now. <br /> Find Out In 60 Seconds.
        </h1>
        <p className="py-2 font-sans text-lg text-gray-700">
          Stop playing Russian roulette with your business. Get a professional
          ADA & WCAG compliance audit in under a minute written in plain English, not
          legal jargon. No guessing. No surprises.
        </p>
        <Link href="/scan">
          <button className="button-component--orange font-sans cursor-pointer flex items-center px-4 py-2 gap-2 rounded-full">
            Early Access
            <FiArrowUpRight className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-2xl" />
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
