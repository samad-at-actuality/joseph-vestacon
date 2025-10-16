// src/app/statement/page25.tsx
"use client";

import React from "react";
import LetterPage from "../components/LetterPage";

const Page25: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <LetterPage backgroundColor="white">
        {/* Left index strip + page number */}
        <div className="absolute left-[0in] top-[0.9956in] flex h-[0.49in] w-[0.295in] items-center justify-center bg-[#2a7cc7] border border-[#2a7cc7]">
          <span className="font-[FiraSansCondensed] text-[14pt] leading-none text-white">25</span>
        </div>

        {/* Top rule */}
        <div className="absolute left-[0.7639in] top-[0.9849in] h-[0.04in] w-[1in] bg-[#2a7cc7]" />

        {/* Content frame */}
        <div className="absolute" style={{ left: "0.7639in", top: "1.2792in", right: "0.65in" }}>
          {/* Section header */}
          <h2 className="font-[FiraSansCondensed-Regular] text-[18pt] tracking-[0.02em] text-[#2a7cc7]">
            FEES
          </h2>

          {/* Body */}
          <div className="mt-6 flex flex-col gap-4 font-[FiraSansCondensed-Regular] text-[10pt] leading-[14pt] text-[#333]">

            {/* Preamble dots + assumptions */}
            <ul className="list-disc list-inside pl-6 space-y-2">
              <li>
                <span className="underline font-semibold">Assumptions and Clarifications</span>
              </li>
              <li>
                For the purposes of estimating, we have assumed the following equipment quantities and sampling rates for
                commissioned equipment. These are based on our experience with similar facilities and prior projects with BayCare.
              </li>
            </ul>

            {/* HVAC */}
            <p className="underline font-semibold mt-2">
              Heating, Ventilating, Air Conditioning and Refrigeration (HVAC) Systems
            </p>
            <ul className="list-disc list-inside pl-6 space-y-1">
              <li>(1) Water Cooled Pharmacy Booster Chillers</li>
              <li>(2) CHW/CW Pumps</li>
              <li>(21) Air Handling Units</li>
              <li>(50) Fan Coil Units</li>
              <li>(2) Medical Imaging Equipment Cooling System</li>
              <li>(2) Pharmacy EF</li>
              <li>(14) Isolation RM EF</li>
              <li>(4) Laboratory EF</li>
              <li>(20) Other Fans</li>
              <li>(20) General EF</li>
              <li>(75) Non-Patient Room Terminal Units (25% of 300)</li>
              <li>(40) Patient Room Terminal Units (25% of 158)</li>
              <li>(40) SA & EA valves in pressure-controlled spaces</li>
              <li>(1) Pandemic Mode Testing</li>
              <li>(2) Stairwell Pressurization Fans</li>
              <li>(1) Operator Work Station</li>
              <li>(40) Room Pressure Monitors</li>
            </ul>

            {/* Electrical */}
            <p className="underline font-semibold mt-2">Electrical Power Systems</p>
            <ul className="list-disc list-inside pl-6 space-y-1">
              <li>(13) Transformers (25% of 50)</li>
              <li>(38) Panelboards (25% of 150)</li>
              <li>(20) Isolation Panelboards</li>
              <li>(3) Double Ended Unit Substations</li>
              <li>(1) Power Monitoring</li>
              <li>(20) ATS</li>
              <li>(2) UPS</li>
              <li>(1) Emergency Switchgear</li>
              <li>(3) FACP</li>
              <li>(7 floors) Fire Alarm Devices (50%)</li>
              <li>(20) Smoke Zones</li>
            </ul>

            {/* Lighting */}
            <p className="underline font-semibold mt-2">Lighting Control Systems</p>
            <ul className="list-disc list-inside pl-6 space-y-1">
              <li>Network Lighting Controls (25% of zones)</li>
              <li>Patient Room Lighting (25% sampling)</li>
              <li>Emergency Lighting – verify correct fixtures are wired to emergency circuit</li>
            </ul>

            {/* Plumbing */}
            <p className="underline font-semibold mt-2">Plumbing Systems</p>
            <ul className="list-disc list-inside pl-6 space-y-1">
              <li>(3) Domestic Hot Water Heaters</li>
              <li>(1) Domestic Water Booster Pump Skid</li>
              <li>(2) Mixing Valves</li>
              <li>(7) Circulating Pumps Loop</li>
              <li>(1) Medical air skid – BAS Integration</li>
              <li>(1) Medical vac skid – BAS Integration</li>
              <li>(8) Elevator Sump Pumps</li>
              <li>(1) Fuel Oil Systems</li>
              <li>Medical Gas Alarms (25%)</li>
              <li>Plumbing Fixtures – 25% sample</li>
            </ul>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="absolute left-0 right-0 top-[10.9in] h-[0.1in] bg-[#2a7cc7]" />
      </LetterPage>
    </div>
  );
};

export default Page25;
