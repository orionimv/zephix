import { Shield, RefreshCw, MessageCircle } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import WhyChooseUs from '../components/WhyChooseUs'
import FAQ from '../components/FAQ'

const values = [
  {
    icon: Shield,
    title: 'Privacy First',
    desc: 'Protect your data with secure end-to-end encryption systems.',
  },
  {
    icon: RefreshCw,
    title: 'Thought clarity loop',
    desc: 'Get instant, accurate and context-aware answers to every query.',
  },
  {
    icon: MessageCircle,
    title: 'Friendly chat',
    desc: 'ZEPHIX learns your style to provide personalized help every day.',
  },
]

export default function AboutUs() {
  return (
    <main>
      <HeroSection
        title={
          <>
            <span className="text-green-400">ZEPHIX AI</span>: Redefining the
            <br />Future of Interaction
          </>
        }
        subtitle="We don't just build software. We create a seamless bridge between human intuition and artificial intelligence."
      />

      {/* AI icon divider */}
      <div className="flex justify-center py-8">
        <div className="w-14 h-14 bg-[#1a1a1a] border border-white/10 rounded-xl flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
          </svg>
        </div>
      </div>

      <WhyChooseUs />

      {/* Core Values */}
      <section className="py-16 px-8 max-w-6xl mx-auto text-center">
        <p className="text-green-500 text-xs font-semibold tracking-widest uppercase mb-3">CORE VALUES</p>
        <h2 className="text-4xl font-bold text-white mb-4">
          The Foundation of Our<br />Intelligence
        </h2>
        <p className="text-gray-500 text-sm mb-12 max-w-md mx-auto">
          Discover the principles that drive our AI. We are committed to ethical development and absolute privacy.
        </p>

        <div className="grid grid-cols-3 gap-4 mb-4">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-[#141414] border border-white/5 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-green-500/20 border border-green-500/30 rounded-xl flex items-center justify-center mb-4">
                <Icon size={20} className="text-green-400" />
              </div>
              <h3 className="text-white text-sm font-semibold mb-2">{title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Large placeholder card */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-12 flex items-center justify-center min-h-[200px]">
          <div className="w-16 h-16 border border-white/10 rounded-xl flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="12" cy="12" r="4" />
              <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
            </svg>
          </div>
        </div>
      </section>

      <FAQ />
    </main>
  )
}
