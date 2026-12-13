import AboutShell from "@/components/about/AboutShell";
import AreaCards from "@/components/about/AreaCards";
import Card from "@/components/about/Card";
import Counter from "@/components/about/Counter";
import Marquee from "@/components/about/Marquee";
import Paras from "@/components/about/paras";
import Reveal from "@/components/about/Reveal";
import ScrollText from "@/components/about/Scrolltext";
import SplitHeading from "@/components/about/Splitheading";
import StickySplit from "@/components/about/Stickysplit";
import { who } from "@/components/data/aboutContent";
import Image from "next/image";

import UserStatsCard from "@/components/about/userStats";
import CountryStats from "@/components/about/countryStats";
import AboutUsBackground from "@/assets/about/aboutUsBackground.webp";
import MiddleIcon from "@/assets/about/middle.png";

import CustomFloatableIcons from "@/components/shared/customFloatableIcons";

import Amazon from "@/assets/common/FloatableIcons/amazon.png";
import Airtable from "@/assets/common/FloatableIcons/airtable.png";
import Calendly from "@/assets/common/FloatableIcons/calendly.png";
import ClickUp from "@/assets/common/FloatableIcons/clickUp.png";
import Feedback from "@/assets/common/FloatableIcons/feedback.png";
import Google from "@/assets/common/FloatableIcons/google.png";
import Slack from "@/assets/common/FloatableIcons/slack.png";
import Useberry from "@/assets/common/FloatableIcons/useberry.png";

import ActiveUsersCard from "@/components/about/ActiveUsersCard";
import TalentsCard from "@/components/about/talentsCountCard";
import RealTimeDataProvider from "@/components/about/RealTimeDataProvider";
import Technologies from "@/components/section/general/technologies";

export const metadata = { title: "Who We Are | HYI.AI" };

const stats = [
  { to: 150, suffix: "+", format: true, label: "countries, regions, and territories" },
  { to: 2017, suffix: "", format: false, label: "Founded" },
  { to: 4, suffix: "", format: true, label: "key areas of business" },
];
const techIcons = [
  { id: "amazon", src: Amazon, alt: "Amazon" },
  { id: "airtable", src: Airtable, alt: "Airtable" },
  { id: "calendly", src: Calendly, alt: "Calendly" },
  { id: "clickUp", src: ClickUp, alt: "ClickUp" },
  { id: "feedback", src: Feedback, alt: "Feedback" },
  { id: "google", src: Google, alt: "Google" },
  { id: "slack", src: Slack, alt: "Slack" },
  { id: "useberry", src: Useberry, alt: "Useberry" },
];

const aboutStatsData = {
  data: {
    last5MinCount: 128,
    dailyData: [
      { date: "Mon", count: 120 },
      { date: "Tue", count: 145 },
      { date: "Wed", count: 162 },
      { date: "Thu", count: 180 },
      { date: "Fri", count: 210 },
      { date: "Sat", count: 240 },
      { date: "Sun", count: 260 },
    ],
    countryData: [
      { country: "India", count: 4500 },
      { country: "USA", count: 2200 },
      { country: "UK", count: 1400 },
      { country: "Singapore", count: 900 },
      { country: "Canada", count: 700 },
    ],
    monthData: [
      { month: "01", monthName: "Jan", count: 1200 },
      { month: "02", monthName: "Feb", count: 1800 },
      { month: "03", monthName: "Mar", count: 2600 },
      { month: "04", monthName: "Apr", count: 3400 },
      { month: "05", monthName: "May", count: 4200 },
      { month: "06", monthName: "Jun", count: 5100 },
    ],
  },
  totalCount: 12500,
};

function formatCompactFloor(num: number): string {
  if (num >= 1_000_000_000)
    return Math.floor(num / 1_000_000_000) + "B";

  if (num >= 1_000_000)
    return Math.floor(num / 1_000_000) + "M";

  if (num >= 1_000)
    return Math.floor(num / 1_000) + "K";

  return num.toString();
}

export default function WhoWeArePage() {
  return (
    <AboutShell title="" accent={["Are"]}>

{/* HYI.AI Welcome Hero */}
<div className="relative w-full overflow-hidden rounded-3xl -mt-40">

  {/* Background */}
  <div className="absolute inset-0 z-0">


    <div className="absolute inset-0 " />

    <CustomFloatableIcons
      icons={techIcons}
      overlayMode={true}
      showContent={false}
    />
  </div>

  {/* Hero Content */}
  <div className="relative z-10 flex min-h-[380px] flex-col items-center justify-center gap-4 px-4 py-16 text-center sm:min-h-[450px] lg:min-h-[520px]">

    <h1 className="text-white font-semibold text-2xl sm:text-3xl lg:text-4xl">
   Who We <span className="text-brand-600">Are</span>
    </h1>

    <p className="max-w-3xl text-sm leading-relaxed text-[#D2D0DD] sm:text-base lg:text-lg">
      Empowering businesses with smart solutions, expert talent, and
      cutting-edge technology.
    </p>

    <p className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#FCCB90] to-[#D57EEB] bg-clip-text text-sm text-transparent sm:text-base">
      Instant Talent Access
      <Image
        src={MiddleIcon}
        alt="Middle Icon"
        width={14}
        height={14}
      />
      Smart Growth.
    </p>

  </div>
</div>

{/* Talent Statistics */}
{/* <RealTimeDataProvider initialData={aboutStatsData}>

  <div className="-mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-8 lg:gap-6 mb-10 max-md:mb-0">

    <TalentsCard totalCount={aboutStatsData.totalCount} />

    <ActiveUsersCard
      last5MinCount={aboutStatsData.data.last5MinCount}
      dailyData={aboutStatsData.data.dailyData}
      countryData={aboutStatsData.data.countryData}
    />

  </div> */}

  {/* Monthly and Country Statistics */}
  {/* <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-10 lg:gap-6">

    <UserStatsCard
      monthData={aboutStatsData.data.monthData}
      totalCount={aboutStatsData.totalCount}
    />

    <div className="relative col-span-1 min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl lg:col-span-4 sm:p-6">

      <div className="relative z-10 flex h-full flex-col space-y-4">

        <h3 className="text-base font-semibold leading-tight text-white sm:text-lg lg:text-xl">
          Total Registered Talents Worldwide
        </h3>

        <div className="flex items-end gap-2">
          <span className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            {formatCompactFloor(aboutStatsData.totalCount)} +
          </span>
        </div>

        <div className="flex-1">
          <CountryStats
            countryData={aboutStatsData.data.countryData}
          />
        </div>

      </div>

    </div>

  </div> */}

{/* </RealTimeDataProvider> */}


      {/* Intro */}
      <div className="grid gap-6 lg:grid-cols-2 -mt-20 max-md:-mt-30">
        <Reveal from="left">
          <Card variant="glass" className="h-full">
            <Paras items={who.intro} />
          </Card>
        </Reveal>
        <Reveal from="right">
          <Card variant="clay" className="h-full">
            <ScrollText text={who.flagship} className="hyi-h3 hyi-white !leading-relaxed" />
          </Card>
        </Reveal>
      </div>

      {/* Animated counters */}
      {/* <div className="max-md:mt-16 mt-6 grid gap-6 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} from="zoom" delay={i * 100}>
            <Card variant="neu" className="text-center">
              <p className="hyi-h1 hyi-blue">
                <Counter to={s.to} suffix={s.suffix} format={s.format} />
              </p>
              <p className="hyi-p mt-2 text-p">{s.label}</p>
            </Card>
          </Reveal>
        ))}
      </div> */}

      {/* <div className="my-14">
        <Marquee items={who.taglineItems} />
      </div> */}

      {/* Founded */}
      <StickySplit eyebrow="Since 2017" title="Founded in 2017" accent={["2017"]}>
        <Paras items={who.founded} short />
      </StickySplit>

      {/* Four key areas */}
        <AreaCards />

      {/* Approach */}
      <StickySplit eyebrow="Straightforward" title="Our Approach" accent={["Approach"]}>
        <Paras items={who.middle} />
        <Reveal from="zoom">
          <Card variant="clay">
            <p className="hyi-h3 hyi-white">{who.approach}</p>
          </Card>
        </Reveal>
        <Paras items={who.closing} />
      </StickySplit>

{/* How we work */}
<StickySplit eyebrow="Together" title="How We Work" accent={["Work"]}>
  {who.how.map((t, i) => (
    <Reveal key={i} from="zoom" delay={i * 60}>
      <Card variant="glass">
        <p className={i === 0 ? "hyi-h3 hyi-white" : "hyi-p"}>{t}</p>
      </Card>
    </Reveal>
  ))}
</StickySplit>

      {/* Looking ahead */}
      <StickySplit eyebrow="Next" title="Looking Ahead" accent={["Ahead"]}>
        <Card variant="clay-soft">
          <Paras items={who.ahead} />
        </Card>
      </StickySplit>
        <Technologies /> 

      {/* Finale */}
      {/* <Reveal from="zoom">
        <Card variant="neu-in" className="py-14 text-center">
          <SplitHeading text="HYI.AI" as="h2" className="hyi-h1 hyi-white" />
          <p className="hyi-p mt-4">Global Talent. Technology, Cybersecurity. Artificial Intelligence.</p>
        </Card>
      </Reveal> */}
    </AboutShell>
  );
}































// import UserStatsCard from "@/components/about/userStats";
// import CountryStats from "@/components/about/countryStats";
// import Image from "next/image";
// import AboutUsBackground from "@/assets/about/aboutUsBackground.webp";
// import CompanyOverviewCard from "@/components/about/companyOverviewCard";
// import MiddleIcon from "@/assets/about/middle.png";
// import CoreValues from "@/components/about/coreValues";
// // import AboutUsLeaderShip from "@/components/about/leaderShip";
// import AboutUsStrategicMinds from "@/components/about/StrategicAndMedia";
// import Technologies from "@/components/section/general/technologies";
// import Footer from "../../../components/section/general/footer";
// import Header from "../../../components/section/general/header";
// import CustomFloatableIcons from "@/components/shared/customFloatableIcons";
// import Amazon from "@/assets/common/FloatableIcons/amazon.png";
// import Airtable from "@/assets/common/FloatableIcons/airtable.png";
// import Calendly from "@/assets/common/FloatableIcons/calendly.png";
// import ClickUp from "@/assets/common/FloatableIcons/clickUp.png";
// import Feedback from "@/assets/common/FloatableIcons/feedback.png";
// import Google from "@/assets/common/FloatableIcons/google.png";
// import Slack from "@/assets/common/FloatableIcons/slack.png";
// import Useberry from "@/assets/common/FloatableIcons/useberry.png";
// import ActiveUsersCard from "@/components/about/ActiveUsersCard";
// import TalentsCard from "@/components/about/talentsCountCard";
// import RealTimeDataProvider from "@/components/about/RealTimeDataProvider";
// import MissionAndVision from "@/components/about/missionAndVission";

// const techIcons = [
//   { id: "amazon", src: Amazon, alt: "Amazon" },
//   { id: "airtable", src: Airtable, alt: "Airtable" },
//   { id: "calendly", src: Calendly, alt: "Calendly" },
//   { id: "clickUp", src: ClickUp, alt: "ClickUp" },
//   { id: "feedback", src: Feedback, alt: "Feedback" },
//   { id: "google", src: Google, alt: "Google" },
//   { id: "slack", src: Slack, alt: "Slack" },
//   { id: "useberry", src: Useberry, alt: "Useberry" },
// ];

// interface DailyData {
//   date: string;
//   count: number;
// }
// interface MonthData {
//   month: string;
//   monthName: string;
//   count: number;
// }
// interface CountryData {
//   country: string;
//   count: number;
// }

// interface AboutUsData {
//   data: {
//     last5MinCount: number;
//     dailyData: DailyData[];
//     countryData: CountryData[];
//     monthData: MonthData[];
//   };
//   totalCount: number;
// }

// export const revalidate = 120;
// export const dynamic = "force-static";
// export const fetchCache = "default-cache";

// export default async function AboutUsPage() {
//   // Static data instead of backend API
//   const data: AboutUsData = {
//     data: {
//       last5MinCount: 128,
//       dailyData: [
//         { date: "Mon", count: 120 },
//         { date: "Tue", count: 145 },
//         { date: "Wed", count: 162 },
//         { date: "Thu", count: 180 },
//         { date: "Fri", count: 210 },
//         { date: "Sat", count: 240 },
//         { date: "Sun", count: 260 },
//       ],
//       countryData: [
//         { country: "India", count: 4500 },
//         { country: "USA", count: 2200 },
//         { country: "UK", count: 1400 },
//         { country: "Singapore", count: 900 },
//         { country: "Canada", count: 700 },
//       ],
//       monthData: [
//         { month: "01", monthName: "Jan", count: 1200 },
//         { month: "02", monthName: "Feb", count: 1800 },
//         { month: "03", monthName: "Mar", count: 2600 },
//         { month: "04", monthName: "Apr", count: 3400 },
//         { month: "05", monthName: "May", count: 4200 },
//         { month: "06", monthName: "Jun", count: 5100 },
//       ],
//     },
//     totalCount: 12500,
//   };

//   function formatCompactFloor(num: number): string {
//     if (num >= 1_000_000_000) return Math.floor(num / 1_000_000_000) + "B";
//     if (num >= 1_000_000) return Math.floor(num / 1_000_000) + "M";
//     if (num >= 1_000) return Math.floor(num / 1_000) + "K";
//     return num.toString();
//   }

//   return (
//     <section className="w-full min-h-screen flex flex-col items-center">
//       <div className="relative z-50 w-full">
//         <Header />
//       </div>

//       <div className="absolute top-0 left-0 w-full h-[35vh] xs:h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[50vh] min-[1060px]:h-[70dvh] min-[1160px]:h-[70dvh] xl:h-[60vh] min-[1360px]:min-h-[70dvh] min-[1580px]:min-h-[60dvh] z-0">
//         <Image
//           src={AboutUsBackground}
//           alt="Background"
//           fill
//           className="object-cover"
//           priority
//         />

//         <CustomFloatableIcons
//           icons={techIcons}
//           overlayMode={true}
//           showContent={false}
//         />
//       </div>

//       <div className="relative z-10 w-full max-w-7xl mx-auto space-y-4 sm:space-y-8 p-4 lg:p-2">
//         <div className="flex flex-col items-center justify-center gap-3 xs:gap-4 pt-0 pb-0 xs:pt-8 xs:pb-8 sm:pt-10 sm:pb-10 md:pt-14 md:pb-14 lg:pt-16 lg:pb-16 xl:pt-28 xl:pb-20">
//           <h1 className="text-white font-semibold text-lg md:text-xl lg:text-2xl text-center leading-tight">
//             Welcome to <span className="text-brand-600">HYI.AI</span>
//           </h1>

//           <div className="text-[#D2D0DD] text-sm xs:text-base md:text-lg lg:text-lg text-center max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl px-2 xs:px-4 leading-relaxed">
//             Empowering businesses with smart solutions, expert talent, and
//             cutting-edge technology.
//           </div>

//           <p className="text-xs xs:text-sm sm:text-base bg-gradient-to-r from-[#FCCB90] to-[#D57EEB] bg-clip-text text-transparent text-center flex justify-center items-center gap-1">
//             Instant Talent Access
//             <Image src={MiddleIcon} alt="Middle Icon" width={14} height={14} />
//             Smart Growth.
//           </p>
//         </div>

//         <RealTimeDataProvider initialData={data}>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-8 gap-3 xs:gap-4 md:gap-6">
//             <TalentsCard totalCount={data.totalCount} />

//             <ActiveUsersCard
//               last5MinCount={data.data.last5MinCount}
//               dailyData={data.data.dailyData}
//               countryData={data.data.countryData}
//             />
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-10 gap-3 xs:gap-4 md:gap-6">
//             <UserStatsCard
//               monthData={data.data.monthData}
//               totalCount={data.totalCount}
//             />

//             <div className="col-span-1 lg:col-span-4 relative rounded-xl sm:rounded-2xl p-4 xs:p-5 sm:p-6 overflow-hidden min-h-[300px] xs:min-h-[320px] sm:min-h-[350px]">
//               <div className="relative z-10 space-y-3 xs:space-y-4 sm:space-y-6 h-full flex flex-col">
//                 <h3 className="text-white text-sm xs:text-base sm:text-lg lg:text-xl font-semibold leading-tight">
//                   Total Registered Talents Worldwide
//                 </h3>

//                 <div className="flex items-end gap-2">
//                   <span className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
//                     {formatCompactFloor(data.totalCount)} +
//                   </span>
//                 </div>

//                 <div className="flex-1">
//                   <CountryStats countryData={data.data.countryData} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </RealTimeDataProvider>
//       </div>

//       <div className="relative z-10 w-full max-w-7xl mx-auto space-y-6 sm:space-y-8 p-4 lg:p-2">
//         <div className="relative w-full mt-12 mb-12">
//           <div className="absolute inset-0 flex flex-col">
//             {Array.from({ length: 4 }).map((_, i) => (
//               <div
//                 key={i}
//                 className="flex-1 bg-[url('/bg-talent.svg')] bg-no-repeat bg-center bg-[length:125%_150%] sm:bg-none"
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* <div className="relative z-10 w-full max-w-7xl mx-auto space-y-6 sm:space-y-8 p-4 lg:p-2"> */}
//         {/* <MissionAndVision /> */}

//         {/* <div className="mt-8 xs:mt-12 sm:mt-16">
//           <CoreValues />
//         </div> */}

//         {/* <div>
//           <AboutUsStrategicMinds />
//         </div> */}

//         {/* <Technologies /> */}
//       {/* </div> */}

//       {/* <Footer /> */}
//     </section>
//   );
// }

