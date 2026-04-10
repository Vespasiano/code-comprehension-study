"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { useExperiment } from "@/hooks/use-experiment";
import { Info, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";

const steps = [
  {
    id: "step-1",
    number: "01",
    title: "The Two Phases",
    content:
      "The experiment has two phases. In trials 1–4 you will see a single code snippet displayed briefly on screen. In trials 5–8 you will see two versions of a snippet side by side — an original and a modified version. Your task in both phases is the same: absorb as much as you can in the time given, then answer a few short questions.",
  },
  {
    id: "step-2",
    number: "02",
    title: "The Timing",
    content:
      "Each snippet is shown for a fixed duration that varies across trials: some will flash for as little as 100ms, others for 500ms or 1500ms. One trial per phase has no time limit — you can take as long as you need and press 'Done Reviewing' when ready. You will not know the duration in advance, so stay focused from the moment the countdown ends.",
  },
  {
    id: "step-3",
    number: "03",
    title: "The Questions",
    content:
      "After each trial you will be asked a few short questions about what you saw. Answer based on your immediate impression — there are no right or wrong answers. Once you move on to the next trial you cannot go back, so answer as best you can before continuing.",
  },
  {
    id: "step-4",
    number: "04",
    title: "Ready to Start?",
    content:
      "Before the real experiment begins, you will go through a practice trial so you can get comfortable with the format and timing. You may repeat the practice as many times as you need. When you feel ready, the real experiment starts — 8 trials in total, each preceded by a short countdown.",
  },
];

export function InstructionsPage() {
  const setPhase = useExperiment((state) => state.setPhase);

  // Track progress: Step 1 is open by default.
  const [openedSteps, setOpenedSteps] = useState<Set<string>>(new Set(["step-1"]));
  
  const allStepsRead = openedSteps.size === steps.length;

  const handleStepChange = (value: string) => {
    if (value) {
      setOpenedSteps((prev) => new Set(prev).add(value));
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-foreground text-balance">
          How to Complete This Experiment
        </h2>
        
        <div className="mt-6 p-6 rounded-lg border border-border bg-slate-50/50 italic">
          <p className="text-base text-foreground leading-relaxed">
            This study investigates the <strong>cognitive shortcuts</strong> developers use to form rapid 
            first impressions of code quality. By measuring your immediate gut reactions, we aim to 
            understand how visual patterns influence perceived quality before a line of code is even read. 
            This data will be used exclusively for a <strong>Master's thesis</strong> on developer perception.
          </p>
        </div>

        <p className="mt-10 text-base text-muted-foreground leading-relaxed max-w-2xl">
          Follow each step below sequentially. <strong>You must view all sections</strong> to enable the 
          participation button.
        </p>
      </div>

      <Card className="border border-border shadow-sm">
        <CardContent className="pt-6">
          <Accordion 
            type="single" 
            collapsible 
            defaultValue="step-1"
            onValueChange={handleStepChange}
          >
            {steps.map((step, index) => (
              <AccordionItem key={step.id} value={step.id} className="border-b last:border-0">
                <AccordionTrigger className="gap-4 text-left hover:no-underline py-5">
                  <div className="flex items-center gap-4">
                    <span className={`flex items-center justify-center size-9 rounded-md text-sm font-mono font-semibold shrink-0 transition-colors duration-300 ${
                      openedSteps.has(step.id) 
                        ? "bg-emerald-100 text-emerald-700" 
                        : "bg-secondary text-muted-foreground"
                    }`}>
                      {openedSteps.has(step.id) ? <CheckCircle2 className="size-5" /> : step.number}
                    </span>
                    <span className={`text-lg font-semibold transition-colors ${
                      openedSteps.has(step.id) ? "text-foreground" : "text-muted-foreground"
                    }`}>
                      {step.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="ml-14 text-base text-muted-foreground leading-relaxed pb-6">
                    {step.content}
                    {index === steps.length - 1 && (
                      <p className="mt-4 text-foreground font-medium">
                        That{"'"}s it. Thank you for participating.
                      </p>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <div className="mt-10 p-6 rounded-lg bg-secondary/50 flex items-start gap-4 border border-border/50">
        <Info className="size-6 text-blue-500 shrink-0 mt-0.5" />
        <div className="text-base text-muted-foreground leading-relaxed">
          <p className="font-bold text-lg text-foreground">A note on timing</p>
          <p className="mt-1">
            The short exposure times are intentional. Do not worry if you feel you did not see enough. 
            That feeling is exactly what we are measuring.
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-6">
        <Button 
          size="lg"
          disabled={!allStepsRead}
          onClick={() => setPhase("COUNTDOWN")}
          className="px-16 py-7 text-lg font-bold h-auto transition-all shadow-md"
        >
          {allStepsRead ? "Accept & Continue" : "Please read all steps"}
        </Button>
        
        {!allStepsRead && (
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
            Progress: {openedSteps.size} / {steps.length} steps viewed
          </p>
        )}
      </div>
    </div>
    
  );
}