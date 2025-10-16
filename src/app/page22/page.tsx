// src/app/statement/page22.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page22: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">22</span>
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
          <div className="mt-6 flex flex-col gap-4 font-[FiraSansCondensed-Regular] text-[10pt] leading-[12pt] text-[#333]">
            <p className="font-bold">Value Added to the Team</p>
            <p>
              All of our efforts are focused on how we can add value to the team, rather than standing on the sidelines and
              recording events. We believe that true value is created when we help the team achieve the common goal of a
              fully functional, energy efficient facility, with the selected sustainability rating system as a byproduct
              rather than the focus of our efforts. Some of the methods we use are as follows:
            </p>

            {/* 1 */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">1.</span>
              <p>
                Design reviews that focus on systems and their functionality in all anticipated operational conditions,
                rather than comparing it to a typical solution that our firm advocates.
              </p>
            </div>

            {/* 2 */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">2.</span>
              <div className="flex flex-col gap-2">
                <p>
                  Application of lessons learned in previous similar facilities to avoid similar issues, such as:
                </p>
                <ul className="list-disc list-outside pl-6 space-y-1">
                  <li>Tuning of air handling systems serving critical spaces</li>
                  <li>Kitchen exhaust and make-up air systems</li>
                  <li>Ability to trend critical spaces</li>
                  <li>Space and building pressurization</li>
                </ul>
              </div>
            </div>

            {/* Example block 1 */}
            <div className="flex flex-col gap-2">
              <p className="font-bold">Example:</p>
              <p>
                The air handling units that serve the operating room suite for the Children’s Healthcare of Atlanta project
                are two units that operate in parallel. However, these units were “fighting” each other and unable to
                provide a steady state operation. We worked with the contractors and were able to trace the issue to a
                network lag between the two units. We helped develop a solution to eliminate the lag and allow the two units
                to work together as intended.
              </p>
            </div>

            {/* 3 */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">3.</span>
              <p>
                Functional performance test scripts that include actual real-life scenarios, rather than focusing solely on
                confirming that the systems were installed as designed.
              </p>
            </div>

            {/* Example block 2 */}
            <div className="flex flex-col gap-2">
              <p className="font-bold">Example:</p>
              <p>
                We were able to identify and correct a serious issue with the air handling units at the Sarasota Memorial
                Hospital Venice project. The project required N+1 air handlers (3 installed while only 2 are needed). With
                only two units running, static pressure could not be maintained, and terminal units were starving for air.
                We were able to run simulations and perform troubleshooting that showed the isolation dampers provided by
                the manufacturer were allowing too much air to bypass.
              </p>
            </div>

            {/* 4 */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">4.</span>
              <div className="flex flex-col gap-2">
                <p>
                  We use our in-house construction experience and knowledge of Lean Construction techniques to work with the
                  team and identify the optimal times to integrate commissioning into the construction process, rather than
                  waiting until the end of the project and trying to accomplish all of the testing with an army of
                  commissioning agents. The work samples show examples of our main tools, some of which include:
                </p>
                <ul className="list-disc list-outside pl-6 space-y-1">
                  <li>Review of major milestones from the overall Project Schedule.</li>
                  <li>Identification of systems that will be complete at each milestone.</li>
                  <li>Coordinating all of the construction team to create Pull Plans for each major system.</li>
                  <li>
                    Participating in the weekly subcontractor meetings to prepare and update rolling Short Interval Plans
                    for the upcoming 3 to 6 weeks based on the Pull Plans.
                  </li>
                  <li>
                    Creating Make Ready checklists to clearly identify what ready means to have a successful test,
                    eliminating unnecessary delays due to poor planning.
                  </li>
                  <li>
                    Creating detailed weekly plans to clearly communicate our commissioning schedule to the rest of the team
                    members.
                  </li>
                </ul>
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

export default Page22;
