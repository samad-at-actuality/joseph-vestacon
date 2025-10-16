// src/app/statement/page20.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page20: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">20</span>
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
            {/* 2. line */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">2.</span>
              <p className="font-bold">
                List a maximum of three (3) healthcare, or related, projects for which you are currently
                engaged as the MEP CxA provider.
              </p>
            </div>

            {/* Projects list */}
            <ul className="list-disc list-outside pl-6 space-y-4">
              <li>
                <p className="font-bold">Northside Gwinnett Hospital North Tower</p>
                <p>
                  375,000 square foot children’s hospital. The 580,000 SF expansion included a 9-story
                  clinical tower consisting of 120 beds, new emergency department, cath lab and EP
                  services, a large central energy plant. This $400 million project will be completed in
                  March, 2026.
                </p>
              </li>

              <li>
                <p className="font-bold">Northeast Georgia Gainesville Medical Center</p>
                <p>
                  The 580,000 SF expansion included a 9-story clinical tower consisting of 120 beds,
                  new emergency department, catheterization lab and EP services, and a large central
                  energy plant. The $566 million project will be completed in August, 2025.
                </p>
              </li>

              <li>
                <p className="font-bold">Columbia County Hospital, Augusta, GA</p>
                <p>
                  240,000 square foot, 100 bed greenfield hospital and 92,000 square foot MOB. Emergency
                  Department (Level II Trauma), Diagnostic Services (Imaging, Labs, etc.), Surgical
                  Services (Operating Rooms). Scheduled for completion in February 2026.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="absolute left-0 right-0 top-[10.9in] h-[0.1in] bg-[#2a7cc7]" />
      </LetterPage>
    </div>
  );
};

export default Page20;
