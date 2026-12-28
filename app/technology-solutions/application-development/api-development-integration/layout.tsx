import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HYI Startup Plan - Scale with Verified Talent & Expert Support",
  description:
    "Accelerate your startup's growth with HYI's Startup Plan. Access 5M+ verified professionals, dedicated managers and flexible global hiring solutions.",
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main>{children}</main>;
}
