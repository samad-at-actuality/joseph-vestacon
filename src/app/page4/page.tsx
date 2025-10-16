// src/app/statement/page5.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page5: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number box */}
        <div className="absolute left-0 top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center border border-[#2a7cc7] bg-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">5</span>
        </div>

        {/* Top rule */}
        <div className="absolute left-[0.7639in] top-[0.9849in] h-[0.04in] w-[1in] bg-[#2a7cc7]" />

        {/* CONTENT FRAME */}
        <div className="absolute left-[0.7639in] top-[1.2792in] right-[0.65in]">
          {/* Section header in grid */}
          <div className="grid grid-cols-[0.3in_1fr] gap-4 items-start mb-6">
            <span className="text-right font-[FiraSansCondensed-Regular] text-[18pt] tracking-[0.02em] text-[#2a7cc7]">
              B.
            </span>
            <h2 className="font-[FiraSansCondensed-Regular] text-[18pt] tracking-[0.02em] text-[#2a7cc7]">
              COMMISSIONING AUTHORITY’S ABILITY TO PROVIDE SERVICES
            </h2>
          </div>

          {/* Body */}
          <div className="flex flex-col gap-6 font-[FiraSansCondensed-Regular] text-[10pt] leading-[14pt] text-[#333]">
            {/* Question 2 */}
            <div className="grid grid-cols-[0.3in_1fr] gap-4 items-start">
              <span className="text-left">2.</span>
              <div>
                <span className="font-bold">
                  Is your firm currently for sale or involved in any transaction to expand or to be acquired by another
                  business entity? If yes, please explain the impact in organizational and directional terms.
                </span>
                <p className="mt-2">No.</p>
              </div>
            </div>

            {/* Question 3 */}
            <div className="grid grid-cols-[0.3in_1fr] gap-4 items-start">
              <span className="text-left">3.</span>
              <div>
                <span className="font-bold">
                  Does any relationship exist by relative, business associate, capital funding agreement, or any other
                  kinship between your firm and any Owner employee, officer, or Regent? If so, please explain.
                </span>
                <p className="mt-2 text-[#5b6470]">
                  WorkingBuildings does not have a relative, business associate, capital funding agreement or any other
                  kinship with any Owner employee, officer, or Regent.
                </p>
              </div>
            </div>

            {/* Question 4 */}
            <div className="grid grid-cols-[0.3in_1fr] gap-4 items-start">
              <span className="text-left">4.</span>
              <div>
                <span className="font-bold">
                  Provide resumes, giving the experience and expertise of the professional members, for each member of
                  the team who will be involved in the project. Include their experience with similar projects, the
                  number of years with the firm, and their city of residence. Indicate the estimated percentage of time
                  these individuals will be involved in the project for design and construction.
                </span>
                <p className="mt-2 text-[#5b6470]">
                  Please see the following pages for the resumes of the WorkingBuildings Project Team.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Bottom rule ===== */}
        <div className="absolute left-0 right-0 top-[10.9in] h-[0.1in] bg-[#2a7cc7]" />
      </LetterPage>
    </div>
  );
};

export default Page5;
