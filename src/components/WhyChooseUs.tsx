import { Sparkles, Zap, Monitor, Heart, LayoutGrid, Shield } from 'lucide-react'

const features = [
  { icon: Sparkles, title: 'Truly personalized experience', desc: 'Our AI adapts to your needs, offering support that\'s tailored just for you.' },
  { icon: Zap, title: 'Quick setup', desc: 'Get started quickly with an easy-to-follow setup process — no complicated configurations.' },
  { icon: Monitor, title: 'User-Friendly Interface', desc: 'No tech skills needed. Our companion is designed for simplicity and ease of use.' },
  { icon: Heart, title: 'Built with care and innovation', desc: 'Behind our AI is a passionate team focused on building helpful technology.' },
  { icon: LayoutGrid, title: 'Comprehensive features', desc: 'From task management to smart suggestions, our AI is packed with a wide range of features.' },
  { icon: Shield, title: 'Secure and Private', desc: 'We value your privacy. Your data is secure, and we make sure it stays confidential.' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-8 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-green-500 text-xs font-semibold tracking-widest uppercase mb-3">WHY CHOOSE US</p>
        <h2 className="text-4xl font-bold text-white mb-4">Experience the<br />Future of AI</h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          Discover what sets us apart. From intelligent personalization to uncompromising privacy.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-8">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex flex-col gap-3">
            <Icon size={20} className="text-gray-400" />
            <h3 className="text-white text-sm font-semibold">{title}</h3>
            <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
