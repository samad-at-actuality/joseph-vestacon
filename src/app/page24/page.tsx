// src/app/statement/page24.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page24: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">24</span>
        </div>

        {/* Top rule */}
        <div className="absolute left-[0.7639in] top-[0.9849in] h-[0.04in] w-[1in] bg-[#2a7cc7]" />

        {/* Content frame */}
        <div className="absolute" style={{ left: "0.7639in", top: "1.2792in", right: "0.65in" }}>
          {/* Section header */}
          <h2 className="font-[FiraSansCondensed-Regular] text-[18pt] tracking-[0.02em] text-[#2a7cc7]">
            D. RESPONDENT’S KNOWLEDGE OF BEST PRACTICES
          </h2>

          {/* Body */}
          <div className="mt-6 flex flex-col gap-4 font-[FiraSansCondensed-Regular] text-[10pt] leading-[14pt] text-[#333]">
            {/* 3. Prompt */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">3.</span>
              <p className="font-bold">
                Describe your project team’s demonstrated technical competence and management qualifications with
                institutional projects, particularly those for healthcare.
              </p>
            </div>

            {/* Intro paragraph */}
            <p>
              The team selected for your project has extensive experience providing these services on large healthcare
              projects. Their experience, collective knowledge, and collaborative resources will ensure a superior result.
              Based on our understanding of the specific challenges of this project, we believe we bring the following
              unique value to your team:
            </p>

            {/* Bulleted list */}
            <ul className="list-disc list-outside pl-6 space-y-2">
              <li>
                A hands-on project executive with 24 years of healthcare design and construction experience who will
                provide design and constructability reviews that go beyond the typical component-level checks to look at
                system-level functionality and long-term operations, maintenance, system flexibility needs, and the
                challenges of equipment operation and testing during multi-phase construction.
              </li>
              <li>A highly-experienced and dedicated project team.</li>
              <li>
                The use of Lean Construction processes, such as Pull Planning, to integrate our commissioning activities
                into the overall construction phases to minimize disruptions and identify and correct issues as early as
                possible.
              </li>
              <li>
                Use of reliability analysis tools, such as fault trees, to identify and correct any shared points of
                failure, such as a control panel, between redundant equipment serving critical applications.
              </li>
              <li>
                Taking the lead in resolving any issues that do come up during testing, using a collaborative approach
                that involves brainstorming potential causes with the entire team, developing testing procedures to find
                actual root cause(s) rather than react to symptoms, and working with the team to create permanent
                solutions.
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

export default Page24;
