// src/app/statement/page.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page2: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/*  Left index strip + page number box  */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">2</span>
        </div>

        {/*  Top rule  */}
        <div className="absolute left-[0.7639in] top-[0.9849in] h-[0.04in] w-[1in] bg-[#2a7cc7] flex" />

        {/*  CONTENT WRAPPER (single positioned container)  */}
        <div className="absolute left-[0.7639in] w-[6.9884in] h-[7.9846in] top-[1.2792in]">
          {/* Section header (flow content, not absolute) */}
          <h2 className=" font-[FiraSansCondensed-Regular] text-[18pt] tracking-[0.02em] text-[#2a7cc7]">
            A. STATEMENT OF QUALIFICATIONS AND AVAILABILITY TO UNDERTAKE THE PROJECT
          </h2>
        

          {/* Body copy (single text container) */}
          <div className="relative mt-8 font-[FiraSansCondensed-Regular] text-[10pt] leading-[12pt] text-[#333]">
            {/* --- Item 1 --- */}
            <div className="grid grid-cols-[0.3in_1fr] gap-6 mb-6 items-start">
              <span>1.</span>
              <span className="font-bold">
                Provide a statement of interest for the project including a narrative
                describing the Prime Firm’s and Project Team’s unique qualifications
                as they pertain to this particular project.
              </span>
            </div>

            <div className="mb-6 gap-6 flex flex-col text-[10pt] leading-[12pt]">
              <p className="">
                Working Buildings, LLC, A Trinity Consultants Company, began in July of 2000. From its beginning, we have been and remain to this day dedicated to providing quality assurance programs, commissioning, and sustainability consulting services for the benefit of our clients and the critical needs they provide in their communities.
              </p>
              <p className="">
                WorkingBuildings is particularly qualified to perform commissioning services for the BayCare St. Joseph’s Freestanding Children’s Hospital project, due to our experience working with BayCare, our unmatched healthcare experience, and our experience in phased healthcare projects.
              </p>
            </div>
            
            {/* --- Item 2 --- */}
            <div className="grid grid-cols-[0.3in_1fr] gap-6 mb-6 items-start ml-12">
              <span>2.</span>
              <span className="font-bold">
              Provide a statement on the availability and commitment of the Prime Firm and its principal(s) and assigned professionals to undertake the project
              </span> 
            </div>

            <div className="mb-6 gap-4 flex flex-col text-[10pt] leading-[12pt] ">
              <p>
                WorkingBuildings is excited at the prospect of working with BayCare on the St. Joseph’s Children’s Hospital Project. This project is uniquely suited to WorkingBuildings for several reasons:
              </p>
              {/* Proper bullet list */}
              
              <ul className="list-none mb-2 space-y-2 leading-[12pt] text-justify">
                <li className="grid grid-cols-[0.18in_1fr] gap-2">
                  <span className="font-extrabold">•</span>
                  <span>
                    We are one of the most experienced commissioning firms in the industry, known and
                    recognized as valued team players who know how to function as Owner’s representatives
                    while maintaining positive relationships with design and construction professionals.
                  </span>
                </li>
                <li className="grid grid-cols-[0.18in_1fr] gap-2">
                  <span className="font-extrabold">•</span>
                  <span>
                    We have a long and successful working relationship with BayCare. We have performed
                    numerous hospital and pharmacy projects with you, and you are familiar with the high
                    quality of our work.
                  </span>
                </li>
              </ul>


              <p className="mb-[0.3in]">
                WorkingBuildings stands ready to commit our firm and the talent and experience of our Project Team to perform this project for BayCare.
              </p>
            </div>

            {/* --- Item 3 --- */}
            <div className="grid grid-cols-[0.3in_1fr] gap-6 mb-6 items-start">
              <span>3.</span>
              <span className="font-bold">
                Provide a brief history of the Prime Firm and each consultant proposed for the project.
              </span>
            </div>

            <div className=" gap-4 flex flex-col text-[10pt] leading-[12pt]">
              <p className="">
                From its beginning, WorkingBuildings has been and remains dedicated to providing quality assurance programs, commissioning, and sustainability consulting services. In response to our clients’ needs, we have added CGMP services, regulatory compliance, and facility maintenance services for mission-critical facilities. To help our teams better manage projects, we developed CxAlloy Total Quality and CxAlloy Facility Maintenance software.
              </p>
              <p className="">
                Our efforts focus on adding value to the team. We actively provide solutions to issues as they arise on a project rather than standing on the sidelines recording events. We believe that true value is created when we help the team achieve the common goal of a fully functional facility and a successful project.
              </p>
              <p className="">
              Our commissioning authorities have diverse backgrounds as designers, contractors, and facility operations staff. We bring this knowledge and experience to augment the project team’s collective experience to ensure an optimum design and the highest quality construction with an effective hand-off to the facility operations staff.
              </p>
              <p className="">
              We have in-house capabilities to provide all of your Commissioning services. Our proposed project team for this extensive project demonstrates the unparalleled depth and experience of our staff.
              </p>
            </div>
          </div>
        </div>

        {/*  Bottom rule  */}
        <div className="absolute left-0 right-0 top-[10.9in] h-[0.1in] bg-[#2a7cc7]" />
      </LetterPage>
    </div>
  );
};

export default Page2;
