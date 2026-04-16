import { Monitor, Globe, Users, RefreshCw, MessageCircle } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import WhyChooseUs from '../components/WhyChooseUs'
import FAQ from '../components/FAQ'

const featureCards = [
  {
    icon: Monitor,
    title: 'Desktop integration',
    desc: 'Your AI companion waits, interacts, and assists directly on your desktop.',
    large: true,
  },
  {
    icon: Globe,
    title: 'Instant Web search',
    desc: 'Ask your AI companion to search the internet and get quick answers with trusted links.',
    large: true,
  },
]

const smallCards = [
  { icon: Users, title: 'Stay oriented', desc: 'Structure your thoughts and stay on course, even with complex tasks.', green: true },
  { icon: RefreshCw, title: 'Thought clarity loop', desc: 'Organize your thoughts and clarify complex ideas with guided prompts.', green: true },
  { icon: MessageCircle, title: 'Friendly chat', desc: 'Have a casual conversation whenever you need company or a quick mental break.', green: true },
]

export default function Home() {
  return (
    <main>
      <HeroSection
        title={
          <>
            Your personal{' '}
            <span className="text-green-400">AI Companion</span>
            <br />
            here to assist and guide you
          </>
        }
        subtitle="Discover a new kind of digital partner — one that listens, learns, and grows with you. Whether you need a thoughtful chat, a productivity boost, or just a friend to talk to."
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

      {/* Features Section */}
      <section className="py-16 px-8 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-green-500 text-xs font-semibold tracking-widest uppercase mb-3">FEATURES</p>
          <h2 className="text-4xl font-bold text-white mb-4">
            Unleash the full Potential of<br />your AI Companion
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Experience personalized, interactive support with our AI companion. From voice search to customized conversations.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          {featureCards.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 min-h-[200px]">
              <div className="flex-1 flex items-center justify-center">
                <div className="w-16 h-16 border border-white/10 rounded-xl flex items-center justify-center">
                  <Icon size={28} className="text-gray-400" />
                </div>
              </div>
              <div>
                <h3 className="text-white text-sm font-semibold mb-1">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {smallCards.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 min-h-[180px]">
              <div className="w-10 h-10 bg-green-500/20 border border-green-500/30 rounded-xl flex items-center justify-center">
                <Icon size={20} className="text-green-400" />
              </div>
              <div>
                <h3 className="text-white text-sm font-semibold mb-1">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FAQ />
    </main>
  )
}
