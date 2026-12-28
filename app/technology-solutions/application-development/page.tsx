import type { Metadata } from "next";
import ServicePageClient from "@/components/section/footer-technology-pages/ServicePageClient";

export const metadata: Metadata = {
  title: "Application Development | HYI",
  description: "Web, mobile and enterprise application development by HYI.",
};

export default function Page() {
  return <ServicePageClient pageKey="application-development" />;
}