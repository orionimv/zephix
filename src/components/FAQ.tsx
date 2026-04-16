import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'What exactly is this AI companion?',
    a: 'Our AI companion is an advanced virtual assistant designed to enhance your daily tasks. It helps you brainstorm, organize thoughts, draft documents, and even manage complex projects — all with minimal effort from your side. Think of it as a versatile partner who adapts to your workflow.',
  },
  { q: 'Do I need to install anything to start using it?', a: '' },
  { q: 'How can this AI help with creative work?', a: '' },
  { q: 'Can I customize how the AI interacts with me?', a: '' },
  { q: 'Is the AI companion available in multiple languages?', a: '' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="py-24 px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-2 gap-16">
        <div>
          <p className="text-green-500 text-xs font-semibold tracking-widest uppercase mb-3">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="text-3xl font-bold text-white leading-tight mb-4">
            Find quick answers to your questions
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Experience personalized, interactive support with our AI companion. From voice search to customized conversations.
          </p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-xl border transition-colors cursor-pointer ${
                open === i
                  ? 'bg-green-500 border-green-500'
                  : 'bg-[#161616] border-white/5 hover:border-white/10'
              }`}
              onClick={() => setOpen(i)}
            >
              <div className="flex items-center justify-between px-5 py-4">
                <span className={`text-sm font-medium ${open === i ? 'text-black' : 'text-white'}`}>
                  {faq.q}
                </span>
                {open === i ? (
                  <Minus size={16} className="text-black shrink-0" />
                ) : (
                  <Plus size={16} className="text-gray-400 shrink-0" />
                )}
              </div>
              {open === i && faq.a && (
                <div className="px-5 pb-4">
                  <p className="text-black/80 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
