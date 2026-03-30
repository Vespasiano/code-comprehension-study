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
import { useExperiment } from "@/hooks/use-experiment"


const prerequisites = [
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

const guidelines = [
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

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground text-balance">
          Experiment Prerequisites
        </h2>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-xl">
          Please review the following requirements before participating. Ensure
          you meet all criteria for valid data collection.
        </p>
      </div>

      <section aria-labelledby="prerequisites-heading">
        <h3
          id="prerequisites-heading"
          className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4"
        >
          Participant Criteria
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {prerequisites.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.title} className="border border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center size-9 rounded-md bg-secondary">
                      <Icon className="size-4 text-muted-foreground" />
                    </div>
                    <CardTitle className="text-sm">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <Separator className="my-10" />

      <section aria-labelledby="guidelines-heading">
        <h3
          id="guidelines-heading"
          className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4"
        >
          Study Guidelines
        </h3>
        <div className="grid gap-4">
          {guidelines.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.title} className="border border-border">
                <CardContent className="flex items-start gap-4 pt-6">
                  <div className="flex items-center justify-center size-9 shrink-0 rounded-md bg-secondary">
                    <Icon className="size-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <div className="mt-10 rounded-lg bg-secondary p-4 flex items-start gap-3">
        <CheckCircle2 className="size-5 text-accent shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground leading-relaxed">
          By proceeding to the Instructions tab, you confirm that you meet the
          above requirements, are participating voluntarily, and consent to
          your anonymised responses being used for academic research.
        </p>
      </div>

      <div className="mt-8 flex justify-center">
        <Button 
          size="lg"
          onClick={() => setPhase("INSTRUCTIONS")}
          className="px-8">
          Accept & Continue to Instructions
        </Button>
      </div>
    </div>
  )
}
