"use client";

import { useExperiment } from "@/hooks/use-experiment";
import { RequirementsPage } from "@/components/experiment/RequirementsPage";
import { InstructionsPage} from "@/components/experiment/InstructionsPage";
import { CountdownPage } from "@/components/experiment/CountdownPage";
import { TransitionPage } from "@/components/experiment/TransitionPage";
import { FlashPage } from "@/components/experiment/FlashPage";
import { QuestionsPage } from "@/components/experiment/QuestionsPage";
import { SummaryPage } from "@/components/experiment/SummaryPage";

export default function ExperimentalPage() {
  const { phase } = useExperiment();

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-6 bg-slate-50">
      <div className="w-full max-w-3-xl">
        {(() => {
          switch (phase) {
            case 'REQUIREMENTS': return <RequirementsPage />;
            case 'INSTRUCTIONS': return <InstructionsPage />;
            case 'COUNTDOWN': return <CountdownPage />;
            case 'TRANSITION': return <TransitionPage />;
            case 'FLASH': return <FlashPage />;
            case 'QUESTIONS': return <QuestionsPage />;
            case 'SUMMARY': return <SummaryPage />;
          }
        })()}
      </div>
    </main>

  )
}