// src/app/statement/page13.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page13: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">13</span>
        </div>

        {/* Top rule */}
        <div className="absolute left-[0.7639in] top-[0.9849in] h-[0.04in] w-[1in] bg-[#2a7cc7]" />

        {/* Content frame */}
        <div className="absolute" style={{ left: "0.7639in", top: "1.2792in", right: "0.65in" }}>
          {/* Section header */}
          <h2 className="font-[FiraSansCondensed-Regular] text-[18pt] tracking-[0.02em] text-[#2a7cc7]">
            C. RESPONDENT’S PERFORMANCE ON PAST/CURRENT PROJECTS
          </h2>

          {/* Body */}
          <div className="mt-6 flex flex-col gap-4 font-[FiraSansCondensed-Regular] text-[10pt] leading-[14pt] text-[#333]">
            {/* 1. prompt */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">1.</span>
              <p className="font-bold">
                List a maximum of three (3) healthcare projects for which you have provided MEP CxA
                services that are most related to this project. List the projects in order of priority,
                with the most relevant project listed first.
              </p>
            </div>

            {/* Subnote line */}
            <p className="text-[#5b6470]">
              The following pages detail WorkingBuildings’ representative past project experience.
            </p>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="absolute left-0 right-0 top-[10.9in] h-[0.1in] bg-[#2a7cc7]" />
      </LetterPage>
    </div>
  );
};

export default Page13;
