import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center fixed w-full z-50">
      <h1 className="text-2xl font-bold text-green-500">SportZone</h1>
      <ul className="flex gap-6">
        <li className="hover:text-green-500 transition">
          <Link to="/">Accueil</Link>
        </li>
        <li className="hover:text-green-500 transition">
          <Link to="/about">À propos</Link>
        </li>
        <li className="hover:text-green-500 transition">
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  )
}
