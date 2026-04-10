"use client";

import { useState, useEffect, useRef } from "react";
import { useExperiment } from "@/hooks/use-experiment";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

function LikertScale({ 
  label,
  note,
  low,
  high,
  value, 
  onChange 
}: { 
  label: string;
  note: string;
  low: string;
  high: string;
  value: string; 
  onChange: (v: string) => void 
}) {
  return (
    <div className="space-y-3 pb-6 border-b last:border-0 last:pb-0">
      <div>
        <Label className="text-base font-semibold text-slate-800">{label}</Label>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{note}</p>
      </div>
      <RadioGroup 
        value={value} 
        onValueChange={onChange} 
        className="flex justify-between items-center pt-2"
      >
        {[1, 2, 3, 4, 5, 6, 7].map((num) => (
          <div key={num} className="flex flex-col items-center gap-2">
            <RadioGroupItem value={num.toString()} id={`${label}-${num}`} className="h-5 w-5" />
            <Label htmlFor={`${label}-${num}`} className="text-xs text-muted-foreground">{num}</Label>
          </div>
        ))}
      </RadioGroup>
      <div className="flex justify-between text-[10px] text-slate-400 uppercase font-bold px-1">
        <span>{low}</span>
        <span>{high}</span>
      </div>
    </div>
  );
}


// Note: This component is currently simplified to skip the questions and move directly to the next trial for debugging purposes 
// export function QuestionsPage() {
//   const { isPractice, repeatPractice, startRealExperiment, nextTrial, saveResult, currentTrialIndex } = useExperiment();
// }

export function QuestionsPage() {
  const { isPractice, repeatPractice, startRealExperiment, nextTrial, saveResult, currentTrialIndex } = useExperiment();
  
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    startTimeRef.current = Date.now();
    setAnswers({});
  }, [currentTrialIndex]);

  const updateAnswer = (key: string, value: string) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const singleTrialKeys = ["quality", "aesthetics", "understanding", "complexity", "confidence"];
  const diffTrialKeys = ["quality_delta", "aesthetics_delta", "understanding_delta", "complexity_delta", "confidence_delta", "merge"];
  
  const isDiffTrial = currentTrialIndex >= 4;
  const expectedKeys = isDiffTrial ? diffTrialKeys : singleTrialKeys;
  const requiredCount = expectedKeys.length;

  const handleNext = () => {
    const timeToAnswerMs = Date.now() - startTimeRef.current;
    saveResult(JSON.stringify(answers), timeToAnswerMs);
    nextTrial();
  };

  if (isPractice) {
return (
      <Card className="max-w-lg mx-auto border-2 border-amber-500/20 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-amber-700">Practice Complete</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-base text-muted-foreground leading-relaxed">
            Ready to start? The real trials begin now.
          </p>
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <Button 
            variant="outline" 
            className="w-full py-6 text-base" 
            onClick={repeatPractice}
          >
            Repeat Practice
          </Button>
          <Button 
            className="w-full bg-slate-900 py-6 text-base font-bold" 
            onClick={startRealExperiment}
          >
            Start Real Experiment
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-2xl mb-10">
      <CardHeader className="bg-slate-50 border-b">
        <CardTitle className="text-xl">Questions: Trial {currentTrialIndex + 1}</CardTitle>
        <p className="text-sm text-muted-foreground italic">
          Answer based on your impression of what you just saw. There are no right or wrong answers.
        </p>
      </CardHeader>
      
      <CardContent className="space-y-8 py-8">
        {!isDiffTrial ? (
          <>
            <LikertScale
              label="How would you rate the overall quality of this code?"
              note="Consider correctness, structure, and how well-written the code appears to be overall."
              low="Very Poor"
              high="Excellent"
              value={answers.quality || ""}
              onChange={(v) => updateAnswer("quality", v)}
            />
            <LikertScale
              label="How would you rate the aesthetic appeal of this code?"
              note="Think about visual presentation — formatting, spacing, naming, and how pleasant it was to look at."
              low="Very Poor"
              high="Excellent"
              value={answers.aesthetics || ""}
              onChange={(v) => updateAnswer("aesthetics", v)}
            />
            <LikertScale
              label="How well do you feel you understood this code?"
              note="Based on what you saw, how much of the code's intent and logic did you grasp?"
              low="Not at All"
              high="Completely"
              value={answers.understanding || ""}
              onChange={(v) => updateAnswer("understanding", v)}
            />
            <LikertScale
              label="How would you rate the complexity of this code?"
              note="Consider how mentally demanding the code felt — regardless of how much time you had to look at it."
              low="Very Simple"
              high="Very Complex"
              value={answers.complexity || ""}
              onChange={(v) => updateAnswer("complexity", v)}
            />
            <LikertScale
              label="How confident are you in your answers above?"
              note="Given the brief exposure, how sure are you about the ratings you just provided?"
              low="Not Confident"
              high="Very Confident"
              value={answers.confidence || ""}
              onChange={(v) => updateAnswer("confidence", v)}
            />
          </>
        ) : (
          <>
            <LikertScale
              label="How did the quality of the modified snippet compare to the original?"
              note="Consider overall correctness, structure, and how well-written each version appeared."
              low="Much Worse"
              high="Much Better"
              value={answers.quality_delta || ""}
              onChange={(v) => updateAnswer("quality_delta", v)}
            />
            <LikertScale
              label="How did the aesthetic appeal of the modified snippet compare to the original?"
              note="Think about visual presentation — formatting, spacing, naming, and overall visual clarity."
              low="Much Worse"
              high="Much Better"
              value={answers.aesthetics_delta || ""}
              onChange={(v) => updateAnswer("aesthetics_delta", v)}
            />
                        <LikertScale
              label="How well do you feel you understood the two snippets?"
              note="Based on what you saw, how much of the intent and logic of both versions did you grasp?"
              low="Not at All"
              high="Completely"
              value={answers.understanding_delta || ""}
              onChange={(v) => updateAnswer("understanding_delta", v)}
            />
            <LikertScale
              label="How did the complexity of the modified snippet compare to the original?"
              note="Consider how mentally demanding each version felt to process, not just its length."
              low="Much Simpler"
              high="Much More Complex"
              value={answers.complexity_delta || ""}
              onChange={(v) => updateAnswer("complexity_delta", v)}
            />
            <LikertScale
              label="How confident are you in your answers above?"
              note="Given the brief exposure to both snippets, how sure are you about the ratings you just provided?"
              low="Not Confident"
              high="Very Confident"
              value={answers.confidence_delta || ""}
              onChange={(v) => updateAnswer("confidence_delta", v)}
            />
            <LikertScale
              label="How likely would you be to approve this change in a code review?"
              note="Imagine this as a pull request. Based on your impression, would you merge the modified version?"
              low="Very Unlikely"
              high="Very Likely"
              value={answers.merge || ""}
              onChange={(v) => updateAnswer("merge", v)}
            />
          </>
        )}
      </CardContent>

      <CardFooter className="bg-slate-50 border-t p-6 flex justify-between items-center">
        <span className="text-xs text-slate-400 font-medium">
          {Object.keys(answers).length} of {requiredCount} answered
        </span>
        <Button 
          onClick={handleNext} 
          disabled={expectedKeys.some(key => !answers[key])}
          className="px-10 bg-indigo-600 hover:bg-indigo-700 transition-all"
        >
          {currentTrialIndex === 7 ? "Finish Experiment" : "Next Snippet"}
        </Button>
      </CardFooter>
    </Card>
  );
}