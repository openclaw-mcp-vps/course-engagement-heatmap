export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          For Teachable &amp; Thinkific Creators
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          See Exactly Where Students{' '}
          <span className="text-[#58a6ff]">Drop Off</span> in Your Courses
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Course Engagement Heatmap turns raw video-watch data into vivid visual heatmaps — so you know which lessons lose students and why.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $17 / mo
        </a>
        {/* Fake heatmap visual */}
        <div className="mt-14 rounded-xl border border-[#30363d] overflow-hidden">
          <div className="bg-[#161b22] px-4 py-3 text-left text-xs text-[#8b949e] border-b border-[#30363d]">Module 3 — Lesson 7: Advanced Editing</div>
          <div className="p-4 grid grid-cols-20 gap-0.5" style={{gridTemplateColumns:'repeat(40,1fr)'}}>
            {Array.from({length: 200}).map((_, i) => {
              const heat = Math.max(0, Math.min(1, Math.sin(i / 8) * 0.5 + 0.5 - (i > 140 ? (i - 140) / 60 : 0)))
              const r = Math.round(heat * 220)
              const g = Math.round((1 - heat) * 80 + 20)
              return (
                <div
                  key={i}
                  className="h-5 rounded-sm"
                  style={{backgroundColor: `rgb(${r},${g},40)`, opacity: 0.7 + heat * 0.3}}
                />
              )
            })}
          </div>
          <div className="bg-[#161b22] px-4 py-2 flex justify-between text-xs text-[#8b949e] border-t border-[#30363d]">
            <span>0:00</span><span className="text-[#f85149] font-medium">68% drop-off at 4:32</span><span>8:14</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#58a6ff]/40 bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold mb-2">All-Inclusive Plan</p>
          <div className="text-5xl font-extrabold text-white mb-1">$17</div>
          <div className="text-[#8b949e] text-sm mb-6">per month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited courses &amp; videos',
              'Real-time engagement heatmaps',
              'Pause, rewind &amp; quit analytics',
              'Teachable &amp; Thinkific webhooks',
              'CSV export &amp; email digests',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span dangerouslySetInnerHTML={{__html: f}} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Which course platforms are supported?',
              a: 'We currently support Teachable and Thinkific via their webhook and API integrations. More platforms are on the roadmap.',
            },
            {
              q: 'How is engagement data collected?',
              a: 'You add a lightweight JavaScript snippet to your course pages. It captures play, pause, seek, and quit events and sends them to our secure pipeline.',
            },
            {
              q: 'Can I cancel my subscription at any time?',
              a: 'Yes. Cancel from your billing portal with one click. You keep access until the end of your billing period — no questions asked.',
            },
          ].map(({q, a}) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        © {new Date().getFullYear()} Course Engagement Heatmap. All rights reserved.
      </footer>
    </main>
  )
}
