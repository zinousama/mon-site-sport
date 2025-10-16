import Hero from "../components/Hero.jsx"
import SportsCard from "../components/SportsCard.jsx"

import FootballImg from "../assets/sports/football.jpg"
import BasketballImg from "../assets/sports/basketball.jpg"
import FitnessImg from "../assets/sports/fitness.jpg"
import NatationImg from "../assets/sports/natation.jpg"

const sports = [
  { title: "Football", image: FootballImg },
  { title: "Basketball", image: BasketballImg },
  { title: "Fitness", image: FitnessImg },
  { title: "Natation", image: NatationImg },
]

export default function Home() {
  return (
    <div className="pt-20">
      <Hero />
      <section className="max-w-6xl mx-auto py-12 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {sports.map((sport, i) => (
          <SportsCard key={i} title={sport.title} image={sport.image} />
        ))}
      </section>
    </div>
  )
}
