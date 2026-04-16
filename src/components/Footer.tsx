import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/5 px-8 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 bg-green-500 rounded-sm flex items-center justify-center">
              <span className="text-black text-xs font-bold">Z</span>
            </div>
            <span className="font-semibold text-sm">ZEPHIX AI</span>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed">
            Your digital companion for productivity, learning, and daily inspiration. Experience a new level of support and interaction right on your desktop.
          </p>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Navigation</h4>
          <ul className="space-y-2 text-gray-500 text-xs">
            <li><NavLink to="/" className="hover:text-white transition-colors">Home</NavLink></li>
            <li><NavLink to="/" className="hover:text-white transition-colors">Features</NavLink></li>
            <li><NavLink to="/" className="hover:text-white transition-colors">Avatar</NavLink></li>
            <li><NavLink to="/download" className="hover:text-white transition-colors">Download</NavLink></li>
            <li><NavLink to="/" className="hover:text-white transition-colors">Support</NavLink></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Features</h4>
          <ul className="space-y-2 text-gray-500 text-xs">
            <li className="hover:text-white transition-colors cursor-pointer">Personalized AI</li>
            <li className="hover:text-white transition-colors cursor-pointer">Web search</li>
            <li className="hover:text-white transition-colors cursor-pointer">Custom avatars</li>
            <li className="hover:text-white transition-colors cursor-pointer">Friendly chat</li>
            <li className="hover:text-white transition-colors cursor-pointer">Voice commands</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Follow us</h4>
          <div className="flex gap-3">
            {['IG', 'TW', 'TK'].map((label) => (
              <a key={label} href="#" className="w-8 h-8 bg-[#1a1a1a] border border-white/10 rounded-full flex items-center justify-center hover:border-green-500/50 transition-colors">
                <span className="text-gray-400 text-[10px] font-bold">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
