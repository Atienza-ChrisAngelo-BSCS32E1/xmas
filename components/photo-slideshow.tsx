"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const photos = [
  {
    url: "/1.jpg",
    caption: "Karaoke",
  },
  {
    url: "/2.jpg",
    caption: "Bike",
  },
  {
    url: "/3.jpg",
    caption: "Road Trip",
  },
  {
    url: "/4.jpg",
    caption: "Watami",
  },
  {
    url: "/5.jpg",
    caption: "Chicken",
  },
  {
    url: "/6.jpg",
    caption: "Sleeping Beauty",
  },
  {
    url: "/7.jpg",
    caption: "Traffic",
  },
  {
    url: "/8.jpg",
    caption: "Traffic Part 2",
  },
  {
    url: "/9.jpg",
    caption: "Tired",
  },
  {
    url: "/10.jpg",
    caption: "Acid Reflux",
  },
  {
    url: "/11.jpg",
    caption: "Nap",
  },
  {
    url: "/12.jpg",
    caption: "Good night",
  },
];

export default function PhotoSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section className="relative py-20 px-6">
      <div className="absolute inset-0 z-0">
        <Image
          src="/Christmas.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-12 text-white drop-shadow-lg">
          Cherished Memories
        </h2>

        <Card className="relative overflow-hidden bg-card shadow-2xl">
          <div className="relative aspect-[3/4] bg-muted">
            <Image
              src={photos[currentIndex].url || "/placeholder.svg"}
              alt={photos[currentIndex].caption}
              fill
              className="object-cover transition-opacity duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
              <p className="text-white text-xl sm:text-2xl font-medium drop-shadow-lg">
                {photos[currentIndex].caption}
              </p>
            </div>

            <Button
              onClick={goToPrevious}
              size="icon"
              variant="secondary"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg bg-white/90 hover:bg-white"
            >
              <ChevronLeft className="h-6 w-6 text-secondary" />
            </Button>

            <Button
              onClick={goToNext}
              size="icon"
              variant="secondary"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg bg-white/90 hover:bg-white"
            >
              <ChevronRight className="h-6 w-6 text-secondary" />
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 p-6 bg-card">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to photo ${index + 1}`}
              />
            ))}
          </div>
        </Card>

        <p className="text-center text-muted-foreground mt-8 text-sm">
          Click the arrows to navigate • {photos.length} photos total
        </p>
      </div>
    </section>
  );
}
