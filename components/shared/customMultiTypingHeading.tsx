// "use client";

// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
//  import "@fontsource-variable/dm-sans";

// const headingFont = {
//    className: "",
//    variable: "",
//  };

// interface MultiLineTypingProps {
//   textSets: string[][];
// }

// export default function CustomMultiTypingHeadings({
//   textSets,
// }: MultiLineTypingProps) {
//   const [setIndex, setSetIndex] = useState(0); // current set
//   const [lineIndex, setLineIndex] = useState(0); // current line in the set
//   const [displayedText, setDisplayedText] = useState("");
//   const [isDeletingAll, setIsDeletingAll] = useState(false);

//   useEffect(() => {
//     let timer: NodeJS.Timeout;
//     let deleteTimer: NodeJS.Timeout;
//     const currentLine = textSets[setIndex][lineIndex];
//     const typingSpeed = 80;

//     if (!isDeletingAll && displayedText.length < currentLine.length) {
//       // Typing
//       timer = setTimeout(() => {
//         setDisplayedText(currentLine.slice(0, displayedText.length + 1));
//       }, typingSpeed / (lineIndex === 2 ? 2.0 : 1.5));
//     } else if (!isDeletingAll && displayedText.length === currentLine.length) {
//       // Finished typing current line
//       timer = setTimeout(() => {
//         if (lineIndex < textSets[setIndex].length - 1) {
//           setLineIndex((prev) => prev + 1);
//           setDisplayedText("");
//         } else {
//           // All lines done → wait, then instantly delete all
//           deleteTimer = setTimeout(() => {
//             setIsDeletingAll(true);
//           }, 300); // wait before disappearing
//         }
//       }, 400);
//       return () => {
//         clearTimeout(timer);
//         clearTimeout(deleteTimer);
//       };
//     } else if (isDeletingAll) {
//       // Instantly clear all lines and go to next set
//       setDisplayedText("");
//       setLineIndex(0);
//       setIsDeletingAll(false);
//       setSetIndex((prev) => (prev + 1) % textSets.length);
//     }

//     return () => clearTimeout(timer);
//   }, [displayedText, isDeletingAll, lineIndex, setIndex, textSets]);

//   // const getLineStyle = (i: number) => {
//   //   if (i === 0)
//   //     // return "text-2xl font-semibold bg-gradient-to-t from-brand-600 to-brand-500 bg-clip-text text-transparent lg:text-4xl";
//   //   return `${headingFont.className} text-[clamp(2.25rem,4.4vw,3rem)] font-bold leading-[1.06] tracking-[-0.035em] hyi-white`;
//   //   if (i === 1)
//   //     return "text-2xl font-semibold bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent lg:text-2xl";
//   //   return "text-sm text-dark_mode-300 md:text-base";
//   // };
 
// const getLineStyle = (i: number) => {
//    if (i === 0)
//     return `${headingFont.className} text-[clamp(2.25rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.035em] hyi-white`;
//   if (i === 1)
//      return `${headingFont.className} mt-1 text-[clamp(2.25rem,4vw,2.5rem)] font-bold leading-[1.01] tracking-[-0.035em] hyi-blue`;
//    // return `${monoFont.className} mt-6 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-white/60 sm:text-xs lg:justify-start before:h-px before:w-8 before:shrink-0 before:bg-gradient-to-r before:from-violet-400 before:to-transparent before:content-['']`;
//  return "hyi-p mt-1 text-[18px] w-[70%] max-lg:w-full font-medium text-white/70 sm:text-[15px] md:text-[16px] lg:text-[17px] xl:text-[18px]";
//  };

//   return (
//     <div className="flex flex-col gap-2">
//       {!isDeletingAll &&
//         textSets[setIndex].slice(0, lineIndex + 1).map((line, i) => (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, y: 5 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.3 }}
//             className={`capitalize cursor-default gap-2 ${getLineStyle(i)}`}
//           >
//             {i === lineIndex ? (
//               <>
//                 {displayedText}
//                 <motion.span
//                   animate={{ opacity: [1, 0, 1] }}
//                   transition={{ duration: 0.8, repeat: Infinity }}
//                   className="text-white"
//                 >
//                   |
//                 </motion.span>
//               </>
//             ) : (
//               line
//             )}
//           </motion.div>
//         ))}
//     </div>
//   );
// }





















"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "@fontsource-variable/dm-sans";

 const headingFont = {
    className: "",
    variable: "",
  };

interface MultiLineTypingProps {
  textSets: string[][];
}

export default function CustomMultiTypingHeadings({
  textSets,
}: MultiLineTypingProps) {
  const [setIndex, setSetIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeletingAll, setIsDeletingAll] = useState(false);

  useEffect(() => {
    if (!textSets.length) return;

    let timer: ReturnType<typeof setTimeout>;

    const currentSet = textSets[setIndex] || [];
    const currentLine = currentSet[lineIndex] || "";

    if (!isDeletingAll && displayedText.length < currentLine.length) {
      timer = setTimeout(() => {
        setDisplayedText(currentLine.slice(0, displayedText.length + 1));
      }, lineIndex === 2 ? 20 : 53);
    } else if (!isDeletingAll && displayedText.length === currentLine.length) {
      timer = setTimeout(() => {
        if (lineIndex < currentSet.length - 1) {
          setLineIndex((prev) => prev + 1);
          setDisplayedText("");
        } else {
          timer = setTimeout(() => {
            setIsDeletingAll(true);
          }, 300);
        }
      }, 400);
    } else if (isDeletingAll) {
      setDisplayedText("");
      setLineIndex(0);
      setIsDeletingAll(false);
      setSetIndex((prev) => (prev + 1) % textSets.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeletingAll, lineIndex, setIndex, textSets]);

const getLineStyle = (i: number) => {
   if (i === 0)
    return `${headingFont.className} text-[clamp(2.25rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.035em] hyi-white`;
  if (i === 1)
     return `${headingFont.className} mt-1 text-[clamp(2.25rem,4vw,2.5rem)] font-bold leading-[1.01] tracking-[-0.035em] hyi-blue`;
   // return `${monoFont.className} mt-6 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-white/60 sm:text-xs lg:justify-start before:h-px before:w-8 before:shrink-0 before:bg-gradient-to-r before:from-violet-400 before:to-transparent before:content-['']`;
 return "hyi-p mt-1 text-[18px] w-[70%] max-lg:w-full font-medium text-white/70 sm:text-[15px] md:text-[16px] lg:text-[17px] xl:text-[18px]";
 };

  const currentSet = textSets[setIndex] || [];
const slotHeights = [
  "min-h-[3rem] lg:min-h-[2.5rem]",
  "min-h-[3rem] lg:min-h-[2.5rem]",
  "min-h-[3.5rem]  lg:min-h-[2.5rem]",
];

  return (
    <div className="grid w-full grid-cols-1 ">
      {[0, 1, 2].map((index) => {
        const isActive = index === lineIndex;
        const isCompleted = index < lineIndex;

        const visibleText = isDeletingAll
          ? ""
          : isCompleted
            ? currentSet[index] || ""
            : isActive
              ? displayedText
              : "";

        return (
          <div
            key={index}
            className={`relative flex w-full items-center overflow-visible ${slotHeights[index]}`}
          >
            <motion.div
              initial={false}
              animate={{ opacity: visibleText ? 1 : 0 }}
              transition={{ duration: 0.15 }}
              className={`w-full capitalize cursor-default ${getLineStyle(index)}`}
            >
              {visibleText}

              {isActive && !isDeletingAll && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-white"
                >
                  |
                </motion.span>
              )}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
