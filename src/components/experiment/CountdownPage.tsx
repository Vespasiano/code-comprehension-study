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
    <div className="flex flex-col items-center justify-center min-h-screen space-y-12">
      {isPractice && (
        <div className="px-6 py-2 rounded-full bg-yellow-100 text-yellow-700 text-sm font-bold uppercase tracking-wider animate-pulse border border-yellow-200">
          Practice Mode
        </div>
      )}

      <div className="text-center space-y-4">
        <h2 className="text-lg font-medium text-muted-foreground uppercase tracking-[0.3em]">
          Prepare to Analyze
        </h2>
        
        <div className="relative flex items-center justify-center">
          <span 
            key={count} 
            className="text-9xl font-black text-primary animate-in zoom-in fade-in duration-300"
          >
            {count}
          </span>
        </div>

        <p className="text-muted-foreground text-base max-w-xs mx-auto leading-relaxed">
          Keep your eyes on the <span className="text-foreground font-bold">center</span> of the screen.
        </p>
      </div>
    </div>
  );
}