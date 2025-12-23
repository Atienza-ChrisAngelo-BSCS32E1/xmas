import ChristmasHero from "@/components/christmas-hero"
import PhotoSlideshow from "@/components/photo-slideshow"
import HolidayGreeting from "@/components/holiday-greeting"
import MusicPlayer from "@/components/music-player"
import Snowfall from "@/components/snowfall"

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <Snowfall />
      <MusicPlayer />
      <ChristmasHero />
      <PhotoSlideshow />
      <HolidayGreeting />
    </main>
  )
}
