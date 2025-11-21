"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner"; // Make sure toast is installed

export default function QuizStage({ onComplete }: { onComplete: () => void }) {
  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {
    // CHANGE THIS TO YOUR REAL ANSWER
    const correctAnswers = ["pasta", "sushi", "pizza"]; 
    
    if (correctAnswers.includes(answer.toLowerCase().trim())) {
      toast("Correct! 🎉", {
        description: "You know me so well!",
        className: "bg-green-500 text-white"
      });
      onComplete();
    } else {
      toast("Wrong! 😅", {
        description: "Hint: It's what we ate on our first date.",
        className: "bg-red-500 text-white"
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <Card className="border-rose-200 shadow-lg">
        <CardHeader>
          <CardTitle>Level 1: The Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-lg font-medium text-slate-700">
            What was the first meal we ever ate together?
          </p>
          <Input 
            placeholder="Type your answer..." 
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="border-rose-200 focus-visible:ring-rose-500"
          />
          <Button onClick={handleSubmit} className="w-full bg-rose-500 hover:bg-rose-600">
            Submit Answer
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}