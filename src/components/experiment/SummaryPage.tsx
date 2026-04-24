"use client";

import { useState } from "react";
import { useExperiment } from "@/hooks/use-experiment";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Download, RefreshCcw, Send } from "lucide-react";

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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getPayload = () => ({
    participantProfile: { experience, comments },
    results,
    timestamp: new Date().toISOString(),
  });

  const handleDownload = () => {
    const payload = getPayload();
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `my_results_${Date.now()}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const res = await(fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(getPayload()),
      }));
     

      if (!res.ok) throw new Error(`Server error: ${res.statusText}`);
      await new Promise((resolve) => setTimeout(resolve, 800));
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission failed", error);
      alert("The server is currently unavailable. Please click 'Download a copy' and send it to the researcher manually at up201906834@fe.up.pt");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center space-y-8 animate-in fade-in zoom-in-95 duration-500 px-6">
        <div className="flex justify-center">
          <div className="rounded-full bg-green-100 p-6 border-4 border-green-50">
            <CheckCircle2 className="size-16 text-green-600" />
          </div>
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Submission Successful</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Thank you for your participation! Your data has been securely recorded for the research project.
          </p>
        </div>

        <Card className="bg-slate-50/50 border-dashed">
          <CardContent className="pt-6 space-y-2">
            <h3 className="font-semibold text-slate-900">Questions or interest in the results?</h3>
            <p className="text-sm text-muted-foreground">
              Feel free to reach out to the researcher:
            </p>
            <p className="font-medium text-primary">
              <a href="mailto:up201906834@fe.up.pt" className="hover:underline">
                up201906834@fe.up.pt
              </a>
            </p>
          </CardContent>
        </Card>

      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-10 py-12 animate-in fade-in duration-700 px-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">Final Details</h1>
        <p className="text-xl text-muted-foreground">
          Help us contextualize your data with these last two questions.
        </p>
      </div>

      <Card className="border-2 shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary">
            1. Experience Level
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label className="text-lg font-bold">
              How would you describe your programming experience?
            </Label>
            <RadioGroup value={experience} onValueChange={setExperience} className="grid gap-3">
              {EXPERIENCE_OPTIONS.map((opt) => (
                <div 
                  key={opt.value} 
                  className={`flex items-center gap-4 p-5 rounded-xl border-2 transition-all cursor-pointer ${
                    experience === opt.value 
                      ? "border-primary bg-primary/5 ring-1 ring-primary" 
                      : "border-border hover:bg-slate-50"
                  }`}
                  onClick={() => setExperience(opt.value)}
                >
                  <RadioGroupItem value={opt.value} id={opt.value} />
                  <Label htmlFor={opt.value} className="text-lg font-medium cursor-pointer flex-1">
                    {opt.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary">
            2. Any Comments?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Label className="text-lg font-bold">
            Do you have any feedback on the experiment format or the code?
          </Label>
          <Textarea
            placeholder="Difficulties, impressions, thoughts..."
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            className="min-h-[160px] text-lg p-5 resize-none focus-visible:ring-primary border-2"
          />
        </CardContent>
      </Card>

      <div className="flex flex-col gap-6 pt-4">
        <Button 
          size="lg" 
          className="w-full py-10 text-2xl font-bold shadow-xl transition-all active:scale-[0.98]"
          onClick={handleSubmit}
          disabled={!experience || isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit My Results"}
          <Send className="ml-3 size-6" />
        </Button>

        <Button 
          variant="outline" 
          size="lg" 
          onClick={handleDownload} 
          className="w-full py-6 text-base border-2"
        >
          <Download className="mr-2 size-5" />
          Download Backup (JSON)
        </Button>
        
        <p className="text-center text-sm text-muted-foreground px-10">
          By clicking submit, your anonymized responses will be sent to the researcher for academic use.
        </p>
      </div>
    </div>
  );
}