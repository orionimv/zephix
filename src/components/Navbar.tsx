import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-3 bg-[#111111]/90 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-green-500 rounded-sm flex items-center justify-center">
          <span className="text-black text-xs font-bold">Z</span>
        </div>
        <span className="font-semibold text-sm tracking-wide">ZEPHIX AI</span>
      </div>
      <div className="flex items-center gap-8 text-sm text-gray-400">
        <NavLink to="/" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white transition-colors'}>Home</NavLink>
        <NavLink to="/assets" className="hover:text-white transition-colors">Assets</NavLink>
        <NavLink to="/download" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white transition-colors'}>Download</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'text-white' : 'hover:text-white transition-colors'}>About us</NavLink>
      </div>
      <button className="bg-green-500 hover:bg-green-400 text-black text-xs font-bold px-4 py-2 rounded-full transition-colors">
        BUY PREMIUM
      </button>
    </nav>
  )
}
