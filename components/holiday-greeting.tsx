import { Card } from "@/components/ui/card";
import { Heart, Sparkles } from "lucide-react";

export default function HolidayGreeting() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-4xl mx-auto">
        <Card className="relative overflow-hidden bg-card shadow-2xl border-2 border-accent/20">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-accent to-secondary" />

          <div className="p-12 md:p-16 text-center">
            <div className="mb-8 flex items-center justify-center gap-3">
              <Sparkles className="h-8 w-8 text-accent animate-pulse" />
              <Heart className="h-10 w-10 text-primary animate-pulse delay-300" />
              <Sparkles className="h-8 w-8 text-accent animate-pulse delay-700" />
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-8 text-primary text-balance">
              Season&apos;s Greetings
            </h2>

            <div className="space-y-6 text-lg sm:text-xl text-card-foreground/80 leading-relaxed max-w-2xl mx-auto">
              <p className="text-pretty">
                As we gather with loved ones and reflect on the year gone by,
                we&apos;re filled with gratitude for the moments we&apos;ve
                shared and the memories we&apos;ve created together.
              </p>

              <p className="text-pretty">
                May your home be filled with warmth, your heart with joy, and
                your days with love. Here&apos;s to new beginnings, cherished
                traditions, and the magic of the holiday season.
              </p>

              <div className="pt-8">
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
                  Wishing you a Merry Christmas
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
                  & a Happy New Year!
                </p>
              </div>

              <div className="pt-6 flex items-center justify-center gap-2 text-muted-foreground italic">
                <span>With love and warm wishes</span>
                <Heart className="h-5 w-5 text-primary fill-primary" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-secondary via-accent to-primary" />
        </Card>
      </div>
    </section>
  );
}
