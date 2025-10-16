import { useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Login() {
  const location = useLocation()
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    if (location.state?.fromHero) {
      setShowMessage(true)
      const timer = setTimeout(() => setShowMessage(false), 4000)
      return () => clearTimeout(timer)
    }
  }, [location.state])

  return (
    <div className="pt-20 flex justify-center items-center h-screen bg-gray-100 relative overflow-hidden">
      {showMessage && (
        <div className="absolute top-24 bg-green-500 text-white px-6 py-2 rounded shadow-lg animate-fadeInUp">
          👋 Bienvenue sur SportZone ! Connecte-toi pour continuer.
        </div>
      )}

      <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-full max-w-md animate-fadeInUp">
        <h1 className="text-2xl font-bold mb-6 text-green-500 text-center">Se connecter</h1>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
            Email
          </label>
          <input
            className="shadow border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
            id="email"
            type="email"
            placeholder="Votre email"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
            Mot de passe
          </label>
          <input
            className="shadow border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
            id="password"
            type="password"
            placeholder="Votre mot de passe"
          />
        </div>

        <button
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded w-full transition transform hover:scale-105"
          type="submit"
        >
          Se connecter
        </button>
      </form>
    </div>
  )
}
