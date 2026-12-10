"use client";

import dynamic from "next/dynamic";
import React from "react";
const MVPAnimationsComponent = dynamic(
  () => import("@/components/section/landingPage/mvpAnimations"),
  { ssr: false }
);
const Features = dynamic(
  () => import("@/components/section/landingPage/features"),
  { ssr: false }
);

export default function FirstSection() {
  return (
    <section className="w-full flex items-center justify-center overflow-hidden px-4  md:p-6 ">
      <div className="w-full max-w-[1280px] flex flex-col bg-background relative isolate">
  

        <div className="relative z-10 flex flex-col gap-12 md:gap-16">
          <MVPAnimationsComponent />
        
        </div>
      </div>
    </section>
  );
}
