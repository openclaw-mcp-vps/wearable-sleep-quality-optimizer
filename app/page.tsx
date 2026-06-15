export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full">
          Fitbit · Garmin · Apple Health
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
          Sleep Smarter with <span className="text-[#58a6ff]">SleepSync</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl">
          Connect your wearable, analyze your sleep patterns, and get personalized recommendations for bedtime, room temperature, and your ideal sleep environment.
        </p>
        <a
          href={checkoutUrl}
          className="mt-2 inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Optimizing Sleep — $12/mo
        </a>
        <div className="flex gap-8 mt-4 text-sm text-[#8b949e]">
          <span>✓ ML-powered analysis</span>
          <span>✓ Nightly insights</span>
          <span>✓ Cancel anytime</span>
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center gap-6">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="w-full max-w-sm border border-[#30363d] rounded-2xl p-8 flex flex-col gap-5 bg-[#161b22]">
          <div className="flex items-end gap-2">
            <span className="text-5xl font-extrabold text-white">$12</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm">Everything you need to optimize your sleep quality.</p>
          <ul className="flex flex-col gap-3 text-sm">
            {[
              "Connect Fitbit, Garmin, or Apple Health",
              "Nightly sleep stage analysis",
              "Personalized bedtime recommendations",
              "Room temperature & environment tips",
              "Weekly trend reports",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="mt-2 block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
          <p className="text-center text-xs text-[#8b949e]">No contracts. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "Which wearables are supported?",
              a: "SleepSync connects with Fitbit, Garmin, and Apple Health. More integrations are added regularly."
            },
            {
              q: "How does the sleep analysis work?",
              a: "We pull your sleep stage data via official APIs and run it through ML models to identify patterns and generate personalized recommendations."
            },
            {
              q: "Can I cancel my subscription?",
              a: "Yes, you can cancel anytime from your account dashboard. You keep access until the end of your billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-5 bg-[#161b22]">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-4">
        © {new Date().getFullYear()} SleepSync. All rights reserved.
      </footer>
    </main>
  );
}
