import { useNavigate } from 'react-router-dom'
import HeroImage from '../assets/hero.jpg'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <div
      className="h-screen relative bg-cover bg-center"
      style={{ backgroundImage: `url(${HeroImage})` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 flex flex-col justify-center items-center text-white text-center h-full px-4">
        <h1 className="text-5xl font-bold mb-4 animate-fadeInUp">Bienvenue sur SportZone</h1>
        <p className="text-xl mb-6 animate-fadeInUp animation-delay-200">
          Tout pour ton entraînement et fitness
        </p>
        <button
          onClick={() => navigate('/login', { state: { fromHero: true } })}
          className="px-6 py-3 bg-white text-green-500 font-bold rounded hover:bg-gray-200 transition transform hover:scale-105"
        >
          Commencer
        </button>
      </div>
    </div>
  )
}
