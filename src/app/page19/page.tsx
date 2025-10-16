// src/app/statement/page19.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page19: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">19</span>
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
          <div className="mt-6 flex flex-col gap-3 font-[FiraSansCondensed-Regular] text-[10pt] leading-[14pt] text-[#333]">
            <p><span className="font-bold">Contract Delivery Method:</span> CM at Risk</p>
            <p><span className="font-bold">Final Construction Cost:</span> $152,000,000</p>
            <p>
              <span className="font-bold">Final Project Size In Gross Square Feet:</span>
              {" "}174,400 New Construction, 97,000 Renovation
            </p>
            <p><span className="font-bold">Type Of Construction (New, Renovation, Or Expansion):</span> New/Renovation</p>
            <p><span className="font-bold">Start And Finish Dates:</span> January 2019 / April 2023</p>
            <p>
              <span className="font-bold">Description Of Professional Services Prime Firm Provided For The Project:</span>
              {" "}Commissioning
            </p>
            <p>
              <span className="font-bold">Name Of Project Manager (Individual Responsible To The Owner For The Success Of The Project):</span>
              {" "}Tony Martin
            </p>
            <p><span className="font-bold">Name Of Project Architect:</span> Gresham Smith</p>
            <p><span className="font-bold">Name Of Contractor:</span> Robins & Morton</p>
            <p><span className="font-bold">Estimated Cost Of The Commissioning Services:</span> $362,000</p>
            <p><span className="font-bold">Estimated Cost Of The Testing Services:</span> $159,000</p>

            <p>
              <span className="font-bold">Reference:</span>
              {" "}Chris Bailey, Senior Construction Project Manager, BayCare Facilities Design & Construction Department,
              BayCare Integrated Service Center (BISC), 813-625-2057
            </p>

            <div>
              <p className="font-bold">
                The Owner’s Name And Representative Who Served As The Day-To-Day Liaison During The Design And
                Construction Phases Of The Project, Including Telephone Number And Length Of Relationship With The Owner:
              </p>
              <p>
                Chris Bailey, Senior Construction Project Manager, BayCare Facilities Design & Construction Department,
                BayCare Integrated Service Center (BISC), 813-625-2057
              </p>
            </div>

            <p>WorkingBuildings has been working with BayCare since 2019.</p>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="absolute left-0 right-0 top-[10.9in] h-[0.1in] bg-[#2a7cc7]" />
      </LetterPage>
    </div>
  );
};

export default Page19;
