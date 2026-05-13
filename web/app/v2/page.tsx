"use client";

import { useState } from "react";

export default function V2() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div className="min-h-screen bg-amber-50 text-slate-900">

      {/* Nav */}
      <nav className="fixed top-0 w-full bg-amber-50/90 backdrop-blur-sm border-b border-amber-100 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-amber-600">Shiftly</span>
          <a href="#waitlist" className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors">
            Get Early Access
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-amber-100 text-amber-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            Your WhatsApp shift assistant
          </div>
          <h1 className="text-6xl sm:text-7xl font-black text-slate-900 leading-tight mb-6">
            Less admin.<br />More life.
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Shiftly is the assistant that keeps your roster organised, helps you plan your lifestyle, and keeps the people around you in the loop — all from a WhatsApp chat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#waitlist" className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-colors">
              Join the Waitlist
            </a>
            <a href="#features" className="text-slate-600 hover:text-slate-900 font-semibold px-8 py-4 text-lg transition-colors underline underline-offset-4">
              See what it does
            </a>
          </div>
        </div>
      </section>

      {/* Big statement */}
      <section className="py-16 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { stat: "0", label: "apps to download" },
            { stat: "1", label: "WhatsApp chat" },
            { stat: "∞", label: "time saved" },
          ].map(item => (
            <div key={item.label}>
              <div className="text-6xl font-black text-amber-400 mb-2">{item.stat}</div>
              <div className="text-slate-400 text-lg">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* For you and those around you */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">An assistant for you — and everyone around you</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Shift work affects more than just you. Shiftly helps the whole household.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                tag: "For you",
                color: "bg-amber-100 text-amber-700",
                title: "Your schedule, without the admin",
                body: "Send a photo of your roster on Thursday. Shiftly reads it and updates your calendar. No typing. No checking the work app. Just done.",
                icon: "📲",
              },
              {
                tag: "For your family",
                color: "bg-blue-100 text-blue-700",
                title: "They always know your shifts",
                body: "Give your partner view-only access to your calendar. They can plan family life around your roster without having to ask every week.",
                icon: "👨‍👩‍👧",
              },
              {
                tag: "For your lifestyle",
                color: "bg-green-100 text-green-700",
                title: "Make the most of your time off",
                body: "Ask Shiftly to find the best weeks for annual leave or flag upcoming long weekends. Plan ahead — not last minute.",
                icon: "🌴",
              },
              {
                tag: "For your wellbeing",
                color: "bg-purple-100 text-purple-700",
                title: "Know what's coming",
                body: "Smart reminders based on when you start. Early shift tomorrow? We'll remind you tonight. Night shift? We'll remind you in the afternoon.",
                icon: "🔔",
              },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-3xl p-8 border border-amber-100">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{item.icon}</span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${item.color}`}>{item.tag}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Swap Matching */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-amber-400/20 text-amber-400 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
              Smarter swaps
            </span>
            <h2 className="text-4xl font-black text-white mb-4">
              The right swap partner.<br />Without the group chat.
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Drivers have always found swaps through group chats and word of mouth — and they always will. Shiftly just makes it smarter. It already knows what you prefer, so when someone at your depot is looking for the opposite, you&apos;re the first to know.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            {/* Left — preference profile + matching visual */}
            <div className="space-y-4">
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-2">Your preference profile</p>
              <div className="bg-slate-800 rounded-2xl p-6 border border-white/5">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="font-semibold text-white">Your preferences</p>
                    <p className="text-slate-400 text-xs mt-0.5">Learned from your last 8 rosters · updated by you</p>
                  </div>
                  <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full font-medium">Matching on</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Earlies", want: "more", bar: "w-4/5", color: "bg-green-500" },
                    { label: "Lates", want: "happy with", bar: "w-1/2", color: "bg-amber-400" },
                    { label: "Nights", want: "fewer", bar: "w-1/5", color: "bg-rose-500" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-300">{item.label}</span>
                        <span className="text-xs text-slate-500">{item.want}</span>
                      </div>
                      <div className="h-1.5 bg-slate-700 rounded-full">
                        <div className={`h-1.5 rounded-full ${item.bar} ${item.color}`}></div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-slate-600 text-xs mt-5">Only visible to drivers at your depot when matching is on. Turn off at any time.</p>
              </div>

              <div className="bg-slate-800 rounded-2xl p-6 border border-white/5">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">Mutual match found</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-400 font-bold shrink-0">J</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white text-sm">Jamie · Same depot</p>
                    <p className="text-slate-400 text-xs mt-0.5">Has: Thursday night · Wants: an early</p>
                  </div>
                  <span className="text-xs bg-amber-400/20 text-amber-400 px-2.5 py-1 rounded-full font-medium shrink-0">Match</span>
                </div>
              </div>
            </div>

            {/* Right — WhatsApp conversation */}
            <div className="bg-slate-800 rounded-2xl p-6 border border-white/5 space-y-4">
              <p className="text-slate-500 text-xs font-medium mb-3">Shiftly · WhatsApp</p>
              {[
                {
                  from: "shiftly",
                  text: "Looking at your recent rosters, it seems like you prefer earlies and tend to give away nights. Want me to keep that in mind?",
                },
                { from: "you", text: "Yeah exactly. I've got a Thursday night coming up I'd love to shift." },
                {
                  from: "shiftly",
                  text: "I've found a match — a driver at your depot has an early that Thursday and is after a night shift. Interested?",
                },
                { from: "you", text: "Perfect. Yes." },
                {
                  from: "shiftly",
                  text: "I'll let them know. Once you're both happy, go through the roster department as usual — I'll update your calendar when the swap is confirmed.",
                },
              ].map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "you" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-xs px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.from === "you"
                      ? "bg-amber-400 text-slate-950 font-medium rounded-br-sm"
                      : "bg-slate-700 text-slate-200 rounded-bl-sm"
                  }`}>
                    {msg.from === "shiftly" && (
                      <p className="text-amber-400 text-xs font-semibold mb-1">Shiftly</p>
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Weather & Rail */}
      <section className="py-24 px-6 bg-amber-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-amber-200 text-amber-800 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
              Always prepared
            </span>
            <h2 className="text-4xl font-black text-slate-900 mb-4">
              Know what&apos;s waiting before you leave the house.
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Shiftly knows when you start. Before every shift it checks the forecast, your commute, and your line — so nothing catches you off guard.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            {/* Left — three briefing cards */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-amber-100 flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-xl shrink-0">🌤️</div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm mb-1">Weather — across your shift window</p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    A brief summary of what to expect from sign-on to sign-off — not just the daily high. Frost at 05:45 and clear by 13:00 tells you something a generic forecast doesn&apos;t. Especially useful in winter when ice, fog, and freezing platforms change how your shift plays out.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-amber-100 flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl shrink-0">🗺️</div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm mb-1">Your commute — train or car</p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Some drivers commute by train, others drive in. Shiftly asks which you prefer — or works it out over time. If you travel by rail, it checks for live disruptions on your route. If you drive, it flags road incidents or closures between home and the depot. Either way, you know before you leave.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-amber-100 flex items-start gap-4">
                <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center text-xl shrink-0">⚠️</div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm mb-1">Your line — live operational status</p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Real-time signal failures, incidents, and service disruptions on the routes you drive — not just planned engineering works. If something goes wrong on your line overnight or before sign-on, Shiftly picks it up and tells you before you arrive at the depot.
                  </p>
                </div>
              </div>
            </div>

            {/* Right — WhatsApp pre-shift briefing */}
            <div className="bg-slate-900 rounded-2xl p-6 space-y-4">
              <p className="text-slate-500 text-xs font-medium mb-3">Shiftly · WhatsApp · 21:00 the night before</p>
              {[
                {
                  from: "shiftly",
                  text: "Early start tomorrow — you're on at 05:45. Here's your briefing:",
                },
                {
                  from: "shiftly",
                  text: "🌤️ Shift forecast (05:45 – 14:30): Cold start at -2°C with frost and icy platforms through the morning. Fog patches lifting by 08:00. Dry and clear by midday, reaching 4°C.\n\n🗺️ Your commute (driving): No reported incidents on your route to the depot.\n\n⚠️ Your line — live status: Signal failure reported at Vauxhall — minor delays southbound. Engineers on site, no estimated resolution yet. Worth checking again before you leave.",
                },
                {
                  from: "you",
                  text: "Cheers — good to know about the signal failure.",
                },
              ].map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "you" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-xs px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.from === "you"
                      ? "bg-amber-400 text-slate-950 font-medium rounded-br-sm"
                      : "bg-slate-800 text-slate-200 rounded-bl-sm"
                  }`}>
                    {msg.from === "shiftly" && (
                      <p className="text-amber-400 text-xs font-semibold mb-1">Shiftly</p>
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Simple feature list */}
      <section className="py-20 px-6 bg-white border-y border-amber-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-slate-900 mb-10 text-center">Everything it does</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Reads your roster photo — no typing",
              "Syncs to Apple & Google Calendar",
              "Weekly roster override every Thursday",
              "Base roster for the full year",
              "Colour coded shifts — your colours",
              "Smart reminders at the right time",
              "Annual leave & rest day tracking",
              "Shift swaps via chat or voice note",
              "Smarter swap matching — same depot",
              "Shift weather — forecast across your full shift window",
              "Live commute updates — train or car",
              "Real-time signal failures & line status",
              "Family sharing — view only",
              "Voice note input",
              "Personal events alongside work",
              "Track nights, earlies, lates",
            ].map(f => (
              <div key={f} className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
                <span className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-bold">✓</span>
                </span>
                <span className="text-slate-700 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Affordable. Genuinely.</h2>
            <p className="text-slate-500 text-lg">Less than a coffee a month for something you&apos;ll use every week.</p>
          </div>
          <div className="bg-white rounded-3xl border border-amber-100 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-amber-100">
              {[
                { plan: "Free", price: "£0", sub: "Always free", features: ["Weekly roster sync", "Apple & Google Calendar", "WhatsApp interface"], cta: "Start free", style: "border border-slate-200 text-slate-700" },
                { plan: "Pro", price: "£4.99/mo", sub: "Cancel anytime", features: ["Everything in Free", "Full roster management", "Smart notifications", "Family sharing", "Voice notes + more"], cta: "Get Pro", style: "bg-amber-500 text-white" },
                { plan: "Annual", price: "£49.99/yr", sub: "~2 months free", features: ["Everything in Pro", "Best value", "Priority support", "Early features"], cta: "Get Annual", style: "border border-slate-200 text-slate-700" },
              ].map(tier => (
                <div key={tier.plan} className="p-8 flex flex-col">
                  <h3 className="font-bold text-lg mb-1">{tier.plan}</h3>
                  <div className="text-3xl font-black mb-1">{tier.price}</div>
                  <p className="text-sm opacity-70 mb-6">{tier.sub}</p>
                  <ul className="space-y-2 text-sm mb-8 flex-1">
                    {tier.features.map(f => (
                      <li key={f} className="flex gap-2 items-start opacity-80">
                        <span className="shrink-0 mt-0.5">✓</span>{f}
                      </li>
                    ))}
                  </ul>
                  <a href="#waitlist" className={`block w-full text-center py-3 rounded-2xl font-semibold text-sm transition-colors ${tier.style} hover:opacity-90`}>
                    {tier.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-24 px-6 bg-slate-900 text-white text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-black mb-4">Ready to simplify your working life?</h2>
          <p className="text-slate-400 text-lg mb-10">Join the waitlist. Train drivers first. We&apos;ll be in touch when you&apos;re in.</p>
          {submitted ? (
            <p className="text-amber-400 text-lg font-semibold">You&apos;re on the list. We&apos;ll be in touch soon.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 bg-slate-800 border border-white/10 text-white placeholder-slate-500 px-5 py-4 rounded-2xl outline-none focus:border-amber-400 text-base"
              />
              <button type="submit" className="bg-amber-500 hover:bg-amber-400 text-white font-bold px-6 py-4 rounded-2xl transition-colors whitespace-nowrap">
                Join Waitlist
              </button>
            </form>
          )}
          <p className="text-slate-600 text-sm mt-6">No spam. Just a message when you&apos;re in.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-slate-900 border-t border-white/5 text-center">
        <p className="text-slate-600 text-sm">© {new Date().getFullYear()} Shiftly · getshiftly.co.uk</p>
      </footer>

    </div>
  );
}
