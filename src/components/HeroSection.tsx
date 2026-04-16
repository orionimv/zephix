import { ArrowRight } from 'lucide-react'

interface HeroProps {
  title: React.ReactNode
  subtitle?: string
}

export default function HeroSection({ title, subtitle }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-16">
      {/* Green glow background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-green-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-green-400/30 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[200px] bg-green-300/20 rounded-full blur-[60px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[200px] bg-green-300/20 rounded-full blur-[60px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto">
            {subtitle}
          </p>
        )}
        <div className="flex items-center justify-center gap-4">
          <button className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black text-sm font-semibold px-6 py-3 rounded-full transition-colors">
            DOWNLOAD NOW <ArrowRight size={16} />
          </button>
          <button className="text-white text-sm font-medium hover:text-green-400 transition-colors underline-offset-2">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  )
}
