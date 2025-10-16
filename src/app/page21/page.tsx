// src/app/statement/page21.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page21: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">21</span>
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
          <div className="mt-6 flex flex-col gap-5 font-[FiraSansCondensed-Regular] text-[10pt] leading-[14pt] text-[#333]">
            {/* 1 */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">1.</span>
              <div className="flex flex-col gap-3">
                <p className="font-bold">
                  Describe the Prime Firm’s CxA philosophy, design methodology, and its process for integrating institutional standards into design.
                </p>

                <div className="flex flex-col gap-3">
                  <p className="font-bold">Commissioning Philosophy</p>
                  <p>
                    In the built environment, we serve as the Owner’s eyes and ears to deliver a project of utmost quality, on schedule and within budget. We view ourselves as an extension of the Owner and solely represent your interests objectively. We act as a member of your staff, independent of the design professionals and general contractor, to make sure that the work is completed in a professional and verifiable manner. We provide support with regard to engineering, design, scope, contract matters, budget adjustments, proposed changes, schedule changes, and time extensions. We provide transparent resolution for any conflicts or problems that may arise.
                  </p>
                  <p>
                    Our commissioning philosophy is grounded in mutual respect for all project team members. We believe everyone on a project can contribute to its success. Our approach to commissioning as a quality assurance tool is to encourage all team members to share ideas and information freely. Whether that person is a tradesperson in the field, a senior designer or a building operator, each person’s insights should be considered for the betterment of the project. Ultimately, we are all in the same boat on a project, and that boat will either float or sink. Our role in part is to help make sure that boat floats and that all project team members are successful.
                  </p>
                  <p>
                    Ultimately, what we offer is expertise wrapped in a user-experience. <span className="font-bold">WE FOCUS ON BOTH.</span> This philosophy enables WorkingBuildings to deliver facilities that satisfy the most demanding performance expectations.
                  </p>
                </div>
              </div>
            </div>

            {/* 2 */}
            <div className="grid items-start gap-2" style={{ gridTemplateColumns: "2rem 1fr" }}>
              <span className="text-right">2.</span>
              <div className="flex flex-col gap-3">
                <p className="font-bold">
                  Describe the firm’s CxA program explaining methods used and how the firm maintains quality control during the process. Provide specific examples of how these techniques or procedures were used for any combination of three (3) projects listed in Item C.
                </p>

                <div className="flex flex-col gap-3">
                  <p className="font-bold">Commissioning Approach</p>
                  <p>
                    Our role is to help the rest of the project team achieve the common goal of meeting the end user’s needs. To that end, we look to find solutions rather than determine who is at fault. The best way to foster teamwork is through frequent, efficient communication between the team members to avoid the miscommunications that are typically the cause of most adversarial relationships. If we discover an issue that requires corrective actions, our preferred approach is to jointly resolve the issue directly with the responsible party, and document the corrective action(s) taken, rather than produce voluminous lists of non-compliance issues. These non-compliance lists are typically sent through multiple parties, leading to miscommunication and defensiveness, which is what we hope to eliminate.
                  </p>
                  <p>
                    We strongly recommend the use of a lean construction process known as pull-planning to integrate our commissioning activities into the overall project schedule (OPS), which helps to eliminate both wasted effort and time delays on our recent projects. The process starts with identifying the milestone events from the OPS; the team uses color-coded Post-It notes to identify the optimal sequence and duration of the activities to achieve each milestone event. This sequence is then detailed and updated at the weekly on-site construction meetings. Our goal is to test each system as early as possible in the construction process, which allows time for remedial work if needed, integrates any modifications into the installation as early as possible, and allows us to finish our work nearly concurrently with the end of construction.
                  </p>
                  <p>
                    We develop checklists that are used by the contractors to confirm the equipment and date document that the correct equipment is installed, and that the installation meets the owner’s expectations, ensuring equipment matches the specifications and is installed correctly. Through our online software, CxAlloy™ TQ, this information is recorded directly and automatically associated to the relevant equipment. Later checklist reviews and the functional testing procedures verify that the information was entered correctly (e.g., model number and serial number) to ensure that all data is accurate. At the end of the project, this data can be migrated electronically into a facility maintenance software, such as CxAlloy FM™ or other similar software.
                  </p>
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

export default Page21;
