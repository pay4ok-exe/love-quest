"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image"; // Put images in public/ folder

export default function MemoryStage({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-rose-600">Level 2: Our Journey</h2>
        <p className="text-slate-500">Swipe through our best moments...</p>
      </div>

      <Carousel className="w-full max-w-xs mx-auto">
        <CarouselContent>
          {/* Add your photos here */}
          {[1, 2, 3].map((_, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6 bg-rose-50">
                    <span className="text-4xl font-semibold">Photo {index + 1}</span>
                    {/* <Image src={`/photo-${index}.jpg`} alt="us" width={300} height={300} className="rounded-md object-cover" /> */}
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      <Button 
        onClick={onComplete} 
        className="w-full bg-rose-500 hover:bg-rose-600 animate-pulse"
      >
        I love these memories (Next) &gt;&gt;
      </Button>
    </motion.div>
  );
}