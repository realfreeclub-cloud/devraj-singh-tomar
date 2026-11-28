import type { Metadata } from "next";
import ProjectEstimatorClient from "@/components/estimator/ProjectEstimatorClient";
import { getCmsStore } from "@/lib/cms/store";

export const metadata: Metadata = {
  title: "Interactive Project Budget & Scope Estimator | Devraj Singh Tomar",
  description:
    "Calculate transparent project budget ranges, feature scopes, and sprint delivery timelines in INR and USD. Plan your next digital product with Technology Strategist Devraj Singh Tomar.",
  openGraph: {
    title: "Project Scope & Cost Estimator | Devraj Singh Tomar",
    description:
      "Interactive scope and cost calculator for web platforms, EdTech systems, healthcare software, legal SaaS, and custom web applications.",
    url: "https://devrajsinghtomar.com/project-estimator",
  },
};

export default async function ProjectEstimatorPage() {
  const store = getCmsStore();
  const config = await store.getEstimatorConfig();

  return (
    <div className="min-h-screen bg-background pt-[100px] lg:pt-[120px] pb-24 px-4 sm:px-6 lg:px-20 overflow-x-hidden">
      <ProjectEstimatorClient initialConfig={config} />
    </div>
  );
}
