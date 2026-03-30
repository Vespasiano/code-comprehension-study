"use client";

import { useEffect, useState } from "react";
import { useExperiment } from "@/hooks/use-experiment";

export function CountdownPage() {
  const [count, setCount] = useState(3);
  const { setPhase, isPractice } = useExperiment();

  useEffect(() => {
    if (count === 0) {
      setPhase("FLASH");
      return;
    }

    const timer = setTimeout(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, setPhase]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen space-y-8">
      {isPractice && (
        <div className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold uppercase tracking-wider animate-pulse">
          Practice Mode
        </div>
      )}

      <div className="text-center space-y-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-[0.2em]">
          Prepare to Analyze
        </h2>
        
        <div className="relative flex items-center justify-center">
          <span 
            key={count} 
            className="text-8xl font-black text-primary animate-in zoom-in fade-in duration-300"
          >
            {count}
          </span>
        </div>

        <p className="text-muted-foreground text-sm">
          Keep your eyes on the center of the screen.
        </p>
      </div>
    </div>
  );
}