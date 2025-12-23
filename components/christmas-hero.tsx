import { Snowflake, Gift, Star } from "lucide-react"

export default function ChristmasHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-secondary to-primary px-6 py-20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 animate-pulse">
          <Snowflake className="h-16 w-16 text-accent" />
        </div>
        <div className="absolute top-32 right-20 animate-pulse delay-300">
          <Star className="h-12 w-12 text-accent" />
        </div>
        <div className="absolute bottom-32 left-32 animate-pulse delay-700">
          <Gift className="h-14 w-14 text-accent" />
        </div>
        <div className="absolute bottom-20 right-16 animate-pulse delay-500">
          <Snowflake className="h-20 w-20 text-accent" />
        </div>
      </div>

      <div className="relative text-center max-w-4xl mx-auto">
        <div className="mb-8 animate-bounce">
          <Star className="h-20 w-20 mx-auto text-accent" />
        </div>
        <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl font-bold mb-6 text-primary-foreground text-balance">
          Merry Christmas
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-primary-foreground/90 font-light mb-8 text-pretty">
          Wishing you joy, peace, and love this holiday season
        </p>
        <div className="flex items-center justify-center gap-4 text-primary-foreground/80">
          <Snowflake className="h-6 w-6 animate-spin" style={{ animationDuration: "10s" }} />
          <span className="text-lg">Season&apos;s Greetings</span>
          <Snowflake className="h-6 w-6 animate-spin" style={{ animationDuration: "10s" }} />
        </div>
      </div>
    </section>
  )
}
