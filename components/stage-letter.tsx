"use client";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FinalStage() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Card className="border-rose-400 shadow-2xl bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-3xl text-center text-rose-600 font-serif">
            To My Love
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-700 leading-relaxed font-medium">
          <p>
            Happy 6 months! ❤️
          </p>
          <p>
            These past 180 days have been the best of my life. From our first date to 
            [Specific Memory], every moment with you is a treasure.
          </p>
          <p>
            I created this site to show you how much I care. You are my best friend, 
            my partner, and my favorite person.
          </p>
          <p>
            Here is to many more months and years together.
          </p>
          
          <div className="mt-8 p-4 bg-rose-50 border border-rose-200 rounded-lg text-center">
            <p className="font-bold text-rose-700 uppercase text-sm">Your Gift</p>
            <p className="text-2xl font-bold text-slate-800 mt-2">Dinner at [Restaurant Name]</p>
            <p className="text-sm text-slate-500">November 25th, 8:00 PM</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}