"use client";
import { useState } from "react";
import { useExperiment } from "@/hooks/use-experiment";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Download, RefreshCcw } from "lucide-react";

const EXPERIENCE_OPTIONS = [
  { value: "student", label: "Student (currently studying programming)" },
  { value: "0-2", label: "0–2 years of professional experience" },
  { value: "3-5", label: "3–5 years of professional experience" },
  { value: "6-10", label: "6–10 years of professional experience" },
  { value: "10+", label: "More than 10 years of professional experience" },
];

export function SummaryPage() {
  const { results, reset } = useExperiment();
  const [experience, setExperience] = useState("");
  const [comments, setComments] = useState("");

  const downloadResults = () => {
    const payload = {
      participantProfile: { experience, comments },
      results,
    };
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "experiment_results.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-12 animate-in fade-in zoom-in-95 duration-700">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="rounded-full bg-green-100 p-3">
            <CheckCircle2 className="size-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Experiment Complete</h1>
        <p className="text-muted-foreground">
          Thank you for your contribution to this thesis. Before you go, please
          answer one short question and leave any comments you may have.
        </p>
      </div>

      {/* Experience Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            About You
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-semibold text-slate-800">
              How would you describe your programming experience?
            </Label>
            <p className="text-xs text-muted-foreground mt-1 mb-4">
              Select the option that best describes your current level. This
              helps contextualise your responses — there is no right answer.
            </p>
            <RadioGroup value={experience} onValueChange={setExperience} className="space-y-2">
              {EXPERIENCE_OPTIONS.map((opt) => (
                <div key={opt.value} className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-slate-50 cursor-pointer">
                  <RadioGroupItem value={opt.value} id={opt.value} />
                  <Label htmlFor={opt.value} className="text-sm cursor-pointer">
                    {opt.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      {/* Comments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Comments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Label className="text-sm font-semibold text-slate-800">
            Do you have any comments about the experiment?
          </Label>
          <p className="text-xs text-muted-foreground mt-1 mb-3">
            Optional. Feel free to share anything — difficulties you
            encountered, thoughts on the format, or general feedback.
          </p>
          <Textarea
            placeholder="Write your comments here..."
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            className="min-h-[120px] resize-none"
          />
        </CardContent>
      </Card>

      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Data Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-muted-foreground">Trials Completed</p>
                <p className="text-2xl font-bold">{results.length}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-muted-foreground">Avg. Response Time</p>
                <p className="text-2xl font-bold">
                  {results.length > 0
                    ? Math.round(
                        results.reduce((acc, r) => acc + r.timeToAnswerMs, 0) /
                          results.length
                      )
                    : 0}
                  ms
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="outline" onClick={downloadResults}>
          <Download className="mr-2 size-4" />
          Download Results (JSON)
        </Button>
        <Button variant="ghost" onClick={reset}>
          <RefreshCcw className="mr-2 size-4" />
          Restart
        </Button>
      </div>
    </div>
  );
}