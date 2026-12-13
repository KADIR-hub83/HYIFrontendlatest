
"use client";

import React, { useEffect, useState } from "react";

interface HeaderScrollWrapperProps {
  children: React.ReactNode;
}

export default function HeaderScrollWrapper({
  children,
}: HeaderScrollWrapperProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > 20;

      setScrolled((previous) =>
        previous === nextScrolled ? previous : nextScrolled
      );
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="w-full" />

      <header
        className={`
          fixed
          left-0
          top-0
          z-[9999]
          flex
          w-full
          justify-center
          px-8
          pb-3
          pt-3
          transition-[background-color,box-shadow,border-color]
          duration-200
          ${
            scrolled
              ? `
                border-b
                border-white/10
                bg-black/95
                shadow-[0_10px_25px_rgba(0,0,0,0.35)]
              `
              : `
                border-b
                border-transparent
                bg-transparent
                shadow-none
              `
          }
        `}
      >
        {children}
      </header>
    </>
  );
}
