import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"
import { useExperiment } from "@/hooks/use-experiment";
import { Info } from "lucide-react"
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

const steps = [
  {
    id: "step-1",
    number: "01",
    title: "The Two Phases",
    content:
      "The experiment has two phases. In trials 1–4 you will see a single code snippet displayed briefly on screen. In trials 5–8 you will see two versions of a snippet side by side — an original and a modified version. Your task in both phases is the same: absorb as much as you can in the time given, then answer a few short questions."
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
]

export function InstructionsPage() {
    const setPhase = useExperiment((state) => state.setPhase);
    
    const [isFlashing, setIsFlashing] = useState(false);
    const [countdown, setCountdown] = useState<number | null>(null);

    useEffect(() => {
        if (countdown === null) return;

        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setCountdown(null);
            setIsFlashing(true);
            setTimeout(() => setIsFlashing(false), 100);
            }
    }, [countdown]);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground text-balance">
          How to Complete This Experiment
        </h2>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-xl">
          Follow each step below sequentially. Expand any step for a detailed
          explanation of what to do.
        </p>
      </div>

      <Card className="border border-border">
        <CardContent className="pt-6">
          <Accordion type="single" collapsible defaultValue="step-1">
            {steps.map((step, index) => (
              <AccordionItem key={step.id} value={step.id}>
                <AccordionTrigger className="gap-4 text-left">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center justify-center size-8 rounded-md bg-secondary text-xs font-mono font-semibold text-muted-foreground shrink-0">
                      {step.number}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {step.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="ml-12 text-sm text-muted-foreground leading-relaxed">
                    {step.content}
                    {index === steps.length - 1 && (
                      <p className="mt-3 text-foreground font-medium">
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

      <div className="mt-8 rounded-lg bg-secondary p-4 flex items-start gap-3">
        <Info className="size-5 text-accent shrink-0 mt-0.5" />
        <div className="text-sm text-muted-foreground leading-relaxed">
          <p className="font-medium text-foreground">A note on timing</p>
          <p className="mt-1">
            The short exposure times are intentional. This study is specifically
            interested in your gut reaction to code — not your ability to fully
            analyse it. Do not worry if you feel you did not see enough. That
            feeling is part of what we are measuring.
          </p>
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <Button 
          size="lg"
          onClick={() => setPhase("COUNTDOWN")}
          className="px-8">
          Accept & Continue to Countdown
        </Button>
      </div>
    </div>


  )
}
