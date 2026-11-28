import type { Metadata } from "next";
import ProjectBriefWizard from "@/components/brief/ProjectBriefWizard";

export const metadata: Metadata = {
  title: "Start a Project | Guided Architecture Intake | Devraj Singh Tomar",
  description:
    "Submit a structured project brief directly to Technology Strategist Devraj Singh Tomar. Outline your platform type, strategic goals, feature capabilities, and launch timeline.",
  openGraph: {
    title: "Start a Project | Devraj Singh Tomar",
    description:
      "Interactive 5-step project intake wizard for startups, enterprises, and institutions seeking high-performance web systems.",
    url: "https://devrajsinghtomar.com/start-a-project",
  },
};

export default function StartAProjectPage() {
  return (
    <div className="min-h-screen bg-background pt-[100px] lg:pt-[120px] pb-24 px-4 sm:px-6 lg:px-20 overflow-x-hidden">
      {/* HERO SECTION */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <span>Confidential Intake Pipeline</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-title uppercase tracking-tight">
          Start a <span className="text-primary">Project</span>
        </h1>

        <p className="text-sm sm:text-base text-foreground/70 leading-relaxed max-w-2xl mx-auto">
          Translate your business objectives into clear architectural specifications. Complete this 5-step intake to generate a structured brief directly reviewed by Devraj.
        </p>
      </div>

      {/* INTERACTIVE WIZARD */}
      <ProjectBriefWizard />
    </div>
  );
}
