"use client";

import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import WelcomeStage from "@/components/stage-welcome";
import QuizStage from "@/components/stage-quiz";
import MemoryStage from "@/components/stage-memories";
import FinalStage from "@/components/stage-letter";
import { Progress } from "@/components/ui/progress";

export default function Home() {
  const [stage, setStage] = useState(0); // 0: Welcome, 1: Quiz, 2: Memories, 3: Letter

  // Calculate progress for the progress bar
  const progressValue = (stage / 3) * 100;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-rose-50 dark:bg-slate-950 transition-colors duration-500">
      {/* Confetti only shows on the final stage */}
      {stage === 3 && <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={500} recycle={false} />}
      
      <div className="w-full max-w-md space-y-8">
        {/* Progress Bar */}
        <div className="w-full space-y-2">
          <div className="flex justify-between text-xs font-medium text-rose-600 uppercase tracking-wider">
            <span>Start</span>
            <span>6 Months</span>
          </div>
          <Progress value={progressValue} className="h-2 bg-rose-200" />
        </div>

        {/* Game Stages */}
        <div className="min-h-[400px]">
            {stage === 0 && <WelcomeStage onStart={() => setStage(1)} />}
            {stage === 1 && <QuizStage onComplete={() => setStage(2)} />}
            {stage === 2 && <MemoryStage onComplete={() => setStage(3)} />}
            {stage === 3 && <FinalStage />}
        </div>
      </div>
    </main>
  );
}