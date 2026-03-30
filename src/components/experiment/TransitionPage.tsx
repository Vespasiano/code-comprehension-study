"use client";

import { Button } from "@/components/ui/button";
import { useExperiment } from "@/hooks/use-experiment";
import { GitCompare } from "lucide-react";

export function TransitionPage() {
  const { startPhase2 } = useExperiment();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-slate-50 p-8">
      <div className="max-w-md w-full flex flex-col items-center text-center gap-8">

        <div className="flex items-center justify-center size-16 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <GitCompare className="size-7 text-slate-500" />
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Phase 2 of 2
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            The first part of the experiment is complete. In this next phase,
            each trial will show you{" "}
            <span className="font-medium text-slate-700">
              two versions of the same code
            </span>{" "}
            side by side — an original and a modified version.
          </p>
          <p className="text-sm text-slate-500 leading-relaxed">
            As before, the snippets will be shown briefly. Try to take in both
            panels and answer based on your overall impression of what you saw.
          </p>
        </div>

        <Button size="lg" className="px-10" onClick={startPhase2}>
          Continue to Phase 2
        </Button>

      </div>
    </div>
  );
}