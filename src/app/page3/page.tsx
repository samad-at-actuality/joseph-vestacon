// src/app/statement/page.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page3: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number box */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">3</span>
        </div>

        {/* Top rule */}
        <div className="absolute left-[0.7639in] top-[0.9849in] h-[0.04in] w-[1in] bg-[#2a7cc7]" />

        {/* CONTENT FRAME (single absolute wrapper for header + body) */}
        <div
          className="absolute"
          style={{ left: "0.7639in", top: "1.2792in", right: "0.65in" }}
        >
          {/* Section header */}
          <h2 className="font-[FiraSansCondensed-Regular] text-[18pt] tracking-[0.02em] text-[#2a7cc7]">
            A. STATEMENT OF QUALIFICATIONS AND AVAILABILITY TO UNDERTAKE THE PROJECT
          </h2>

          {/* Body stack */}
          <div className="mt-12 flex flex-col gap-6 font-[FiraSansCondensed-Regular] text-[10pt] leading-[14pt] text-[#333]">
            {/* --- Item 4 heading (number + bold text) --- */}
            <div
              className="grid items-start gap-2"
            >
  
              <span className="font-bold">
              4. Provide a graphic representation of the project team, identifying the Prime Firm and each
                consultant proposed for the project.
              </span>
            </div>

            {/* ORG CHART */}
            <div className="relative mx-auto mt-2 w-[640px] h-[360px]">

            {/* Top node: Tony (line starts at bottom edge) */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 z-10">
                <div className="relative  bg-[#2a7cc7] w-[2in] text-center flex flex-col items-center justify-center
                                after:content-[''] after:absolute after:left-1/2 after:top-full after:-translate-x-1/2
                                after:h-[1in] after:w-px after:bg-[#070707] leading-[8pt] h-[0.4in] ">
                    <div className="text-white font-semibold text-[8pt]">Tony Martin</div>
                    <div className="text-white/90 text-[7pt]">Senior Project Manager</div>
                </div>
            </div>

              {/* Middle node: Imran (line touches both top and bottom edges) */}
              <div className="absolute left-1/2 top-[84px] -translate-x-1/2 z-10">
                  <div className="relative  bg-[#2a7cc7] w-[2in] text-center flex flex-col items-center justify-center
                                  before:content-[''] before:absolute before:left-1/2 before:bottom-full before:-translate-x-1/2
                                  before:w-px before:bg-[#070707] h-[0.4in] 
                                  after:content-[''] after:absolute after:left-1/2 after:top-full after:-translate-x-1/2
                                  after:h-[0.7in] after:w-px after:bg-[#070707] leading-[8pt]">
                    <div className="text-white font-semibold text-[8pt]">Imran Rustam</div>
                    <div className="text-white/90 text-[7pt]">Senior Electrical CxA /<br />Project Manager</div>
                  </div>
              </div>

              {/* Horizontal trunk (behind nodes) */}
              <div className="absolute top-[190px] h-[1px] bg-[#070707] z-0 left-[16.1%] right-[16.3%] "  />

              {/* Bottom row: 4 dark nodes (each with an upward line that touches its top) */}
              <div className="absolute left-10 right-10 top-[206px] grid grid-cols-4 gap-4 z-10 ">
                  <div className="relative  bg-[#4a4a4a]  text-center text-white shadow-sm
                                  flex flex-col items-center justify-center h-[0.4in] w-[1.3in]
                                  before:content-[''] before:absolute before:left-1/2 before:top-[-16px] before:-translate-x-1/2
                                  before:h-4 before:w-px before:bg-[#070707] leading-[8pt]">
                  <div className="font-semibold text-[8pt]">Adam Edenfield</div>
                  <div className="text-[7pt] text-white/90">Senior Mechanical CxA</div>
                  </div>

                  <div className="relative  bg-[#4a4a4a]  text-center text-white shadow-sm
                                  flex flex-col items-center justify-center h-[0.4in] w-[1.3in]
                                  before:content-[''] before:absolute before:left-1/2 before:top-[-16px] before:-translate-x-1/2
                                  before:h-4 before:w-px before:bg-[#070707] leading-[8pt]">
                  <div className="font-semibold text-[8pt]">Jesse Roach</div>
                  <div className="text-[7pt] text-white/90">Electrical CxA</div>
                  </div>

                  <div className="relative  bg-[#4a4a4a]  text-center text-white shadow-sm
                                  flex flex-col items-center justify-center h-[0.4in] w-[1.3in]
                                  before:content-[''] before:absolute before:left-1/2 before:top-[-16px] before:-translate-x-1/2
                                  before:h-4 before:w-px before:bg-[#070707] leading-[8pt]">
                  <div className="font-semibold text-[8pt]">Keith Folds</div>
                  <div className="text-[7pt] text-white/90">Mechanical CxA / Building<br />Automation Specialist</div>
                  </div>

                  <div className="relative  bg-[#4a4a4a]  text-center text-white shadow-sm
                                  flex flex-col items-center justify-center h-[0.4in] w-[1.3in]
                                  before:content-[''] before:absolute before:left-1/2 before:top-[-16px] before:-translate-x-1/2
                                  before:h-4 before:w-px before:bg-[#070707] leading-[8pt]">
                  <div className="font-semibold text-[8pt]">Mike Truax</div>
                  <div className="text-[7pt] text-white/90">Mechanical CxA / Central</div>
                  <div className="text-[7pt] text-white/90">Plant Specialist</div>
                  </div>
              </div>
            </div>
            

          </div>
        </div>

        {/* Bottom rule */}
        <div className="absolute left-0 right-0 top-[10.9in] h-[0.1in] bg-[#2a7cc7]" />
      </LetterPage>
    </div>
  );
};

export default Page3;
