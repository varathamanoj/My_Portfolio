import React from "react";

/**
 * Components
 */
import { ButtonPrimary, ButtonOutline } from "./Button";

const Hero = () => {
  return (
    <section id="home" className="pt-28 lg:pt-36">
      <div className="container flex flex-col items-center text-center">
        {/* Status Row */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
            <span className="relative w-2 h-2 rounded-full bg-emerald-400">
              <span className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            </span>
            Available for work
          </div>
        </div>

        {/* Headline */}
        <h2 className="headline-1 max-w-[22ch] mt-4 mb-6">
          Building Scalable Modern Websites for the Future
        </h2>

        {/* Subtext */}
        <p className="text-zinc-400 max-w-[48ch] mb-8">
          I’m a frontend-focused developer creating fast, responsive, and
          visually clean web experiences using modern technologies.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          <ButtonPrimary
            href="/varathamanoj_resume.pdf"
            label="Resume"
            icon="download"
            download
          />

          <ButtonOutline
            href="#about"
            label="Scroll Down"
            icon="arrow_downward"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
