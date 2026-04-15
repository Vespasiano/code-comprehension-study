import {
  Monitor,
  Clock,
  Eye,
  ShieldCheck,
  Code2,
  GraduationCap,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useExperiment } from "@/hooks/use-experiment"
import { useEffect, useState } from "react"


const PREREQUISITES = [
  {
    icon: Code2,
    title: "Programming Experience",
    description:
      "At least 6 months of experience reading or writing code in any programming language.",
  },
  {
    icon: Eye,
    title: "Normal or Corrected Vision",
    description:
      "Ability to comfortably read small monospaced text on a screen. Code snippets are displayed briefly — clear vision is essential for valid responses.",
  },
  {
    icon: Monitor,
    title: "Desktop or Laptop Device",
    description:
      "A screen width of at least 1024px is required. Trials 5–8 display two code panels side by side and will not render correctly on mobile or small screens.",
  },
  {
    icon: Clock,
    title: "Estimated Duration",
    description:
      "The experiment takes approximately 10 to 15 minutes. It consists of a practice trial followed by 8 timed trials and cannot be paused once started.",
  },
]

const GUIDELINES = [
  {
    icon: ShieldCheck,
    title: "Anonymity Guaranteed",
    description:
      "No personally identifiable information is collected. All responses are stored anonymously and cannot be traced back to you.",
  },
  {
    icon: GraduationCap,
    title: "Academic Use Only",
    description:
      "Data collected will be used exclusively for a Master's thesis investigating first impressions of code quality in code review contexts.",
  },
  {
    icon: AlertTriangle,
    title: "Trust Your First Impression",
    description:
      "Code snippets are shown briefly and intentionally. Do not try to analyse every detail — respond based on your immediate gut reaction to what you saw.",
  },
]

export function RequirementsPage() {
  const setPhase = useExperiment((state) => state.setPhase);
  const [hasConsented, setHasConsented] = useState(false);
  const [isWideEnough, setIsWideEnough] = useState(true);

  useEffect(() => {
    const checkWidth = () => {
      setIsWideEnough(window.innerWidth >= 1024);
    };
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);


  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Experiment Prerequisites
        </h2>
        <p className="mt-4 text-base text-muted-foreground max-w-2xl">
          Please review the following requirements before participating. Ensure
          you meet all criteria for valid data collection.
        </p>
      </div>

      {/* Screen Width Warning */}
      {!isWideEnough && (
        <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-lg flex gap-3 text-amber-800">
          <AlertTriangle className="size-5 shrink-0" />
          <p className="text-sm font-medium">
            Your screen is currently too narrow. Please use a desktop browser expanded to at least 1024px.
          </p>
        </div>
      )}

      <section aria-labelledby="prerequisites-heading">
        <h3 id="prerequisites-heading"
          className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6"
        >
          Participant Criteria
        </h3>
        <div className="grid gap-6 sm:grid-cols-2">
          {PREREQUISITES.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.title} className="border border-border shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center size-10 rounded-md bg-secondary">
                      <Icon className="size-5 text-muted-foreground" />
                    </div>
                    <CardTitle className="text-lg font-semibold">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <Separator className="my-12" />

      <section aria-labelledby="guidelines-heading">
        <h3
          id="guidelines-heading"
          className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6"
        >
          Study Guidelines
        </h3>
        <div className="grid gap-6">
          {GUIDELINES.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.title} className="shadow-sm">
                <CardContent className="flex items-start gap-5 pt-6">
                  <div className="flex items-center justify-center size-10 shrink-0 rounded-md bg-secondary">
                    <Icon className="size-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-1 text-base text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

{/* 3. Explicit Consent Checkbox */}
      <div className="mt-12 rounded-lg bg-secondary/30 p-6 border border-border flex items-start gap-4">
        <Checkbox 
          id="consent" 
          checked={hasConsented} 
          onCheckedChange={(val) => setHasConsented(!!val)}
          className="mt-1"
        />
        <label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
          I confirm that I meet the above requirements, am participating voluntarily, 
          and consent to my anonymized responses being used for academic research.
        </label>
      </div>

      <div className="mt-12 rounded-lg bg-secondary/50 p-6 flex items-start gap-4 border border-border/50">
        <CheckCircle2 className="size-6 text-emerald-600 shrink-0 mt-0.5" />
        <p className="text-base text-muted-foreground leading-relaxed">
          By proceeding to the Instructions tab, you confirm that you meet the
          above requirements, are participating voluntarily, and consent to
          your anonymised responses being used for academic research.
        </p>
      </div>

      <div className="mt-12 flex justify-center pb-10">
        <Button 
          size="lg"
          onClick={() => setPhase("INSTRUCTIONS")}
          className="px-16 py-7 text-lg font-bold h-auto shadow-md transition-all">
          Accept & Continue to Instructions
        </Button>
      </div>
            {process.env.NODE_ENV === "development" && (
        <button 
          onClick={() => setPhase("SUMMARY")}
          className="fixed bottom-4 right-4 z-50 px-3 py-1 bg-red-500 text-white text-xs rounded opacity-50 hover:opacity-100"
        >
          DEBUG: Skip to Summary
        </button>
      )}
    </div>
  )
}