"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";

export default function WelcomeStage({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full border-rose-200 shadow-xl">
        <CardHeader className="text-center space-y-4">
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="mx-auto bg-rose-100 p-4 rounded-full w-fit"
          >
            <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
          </motion.div>
          <CardTitle className="text-3xl font-bold text-slate-800">
            Happy 6 Months!
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <p className="text-slate-600 text-lg">
            I made a little game for us. Are you ready to unlock your present?
          </p>
          <Button 
            onClick={onStart} 
            size="lg" 
            className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold text-lg h-14"
          >
            Let's Play ❤️
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}