"use client";

import { useState } from "react";

export default function V1() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Nav */}
      <nav className="fixed top-0 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-sm z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-green-400">Shiftly</span>
          <a href="#waitlist" className="text-sm font-medium text-green-400 border border-green-400/40 hover:border-green-400 px-4 py-2 rounded-lg transition-colors">
            Get Early Access
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-28 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-green-400 text-sm font-medium tracking-widest uppercase mb-6">WhatsApp Shift Assistant</p>
          <h1 className="text-6xl sm:text-7xl font-bold leading-none mb-6 tracking-tight">
            All your rosters.<br />One place.
          </h1>
          <p className="text-xl text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Less manual input. No more checking the work app. Shiftly keeps your schedule organised so you can focus on everything else.
          </p>
          <a href="#waitlist" className="inline-block bg-green-500 hover:bg-green-400 text-slate-950 font-bold px-10 py-4 rounded-xl text-lg transition-colors">
            Join the Waitlist
          </a>
        </div>
      </section>

      {/* Three pillars */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {[
            {
              label: "Track",
              title: "Your schedule, always up to date",
              body: "Send a photo of your roster. Shiftly reads it and syncs every shift to your calendar — automatically, every week.",
            },
            {
              label: "Plan",
              title: "Make the most of your time off",
              body: "Spot the best weeks for leave. Identify long weekends. Plan your life around your shifts, not the other way round.",
            },
            {
              label: "Share",
              title: "Keep those around you in the loop",
              body: "Give your partner view-only access to your calendar. No more 'what are you working this week?' conversations.",
            },
          ].map((item) => (
            <div key={item.label} className="bg-slate-900 p-8">
              <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-4">{item.label}</p>
              <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How simple it is */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-4 text-center">How it works</p>
          <h2 className="text-4xl font-bold text-center mb-14">Three messages. That&apos;s it.</h2>
          <div className="space-y-4">
            {[
              { from: "you", text: "📸 [photo of weekly roster]" },
              { from: "shiftly", text: "Got it. I've added 5 shifts to your calendar this week — 2 earlies, 2 lates, 1 night. Rest days Wednesday and Saturday. Does that look right?" },
              { from: "you", text: "Perfect, thanks." },
            ].map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "you" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-md px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                  msg.from === "you"
                    ? "bg-green-500 text-slate-950 font-medium rounded-br-sm"
                    : "bg-slate-800 text-slate-200 rounded-bl-sm"
                }`}>
                  {msg.from === "shiftly" && (
                    <p className="text-green-400 text-xs font-semibold mb-1">Shiftly</p>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Swap Matching */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-4 text-center">Shift swaps</p>
          <h2 className="text-4xl font-bold text-center mb-4">Your perfect swap is already out there</h2>
          <p className="text-slate-400 text-center text-lg max-w-xl mx-auto mb-14">
            No more group chat broadcasts. Shiftly learns what you prefer — and finds a driver at your depot looking for the opposite.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 items-start">

            <div className="space-y-7">
              {[
                {
                  step: "1",
                  title: "Shiftly learns your preferences",
                  body: "It tracks your patterns over time — if you keep giving away nights and picking up earlies, it works it out. Or just tell it directly: \"I want fewer nights.\"",
                },
                {
                  step: "2",
                  title: "You opt in to matching",
                  body: "Choose to make your preferences visible to other Shiftly drivers at your depot. Name, duty number, and depot only — nothing else is shared.",
                },
                {
                  step: "3",
                  title: "Shiftly finds the match",
                  body: "When a driver at your depot with the opposite preference is available, you both get a message. No broadcasting, no awkward group chats — just a quiet, targeted match.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-800 rounded-2xl p-6 space-y-4">
              <p className="text-slate-500 text-xs font-medium mb-3">Shiftly · WhatsApp</p>
              {[
                {
                  from: "shiftly",
                  text: "Based on your last few rosters, it looks like you prefer earlies. Want me to keep that in mind for swaps?",
                },
                { from: "you", text: "Yes — and I want to get rid of my Thursday night next week if possible." },
                {
                  from: "shiftly",
                  text: "Got it. I've found a driver at your depot with an early that Thursday — they're after a night. Interested?",
                },
                { from: "you", text: "That works perfectly." },
                {
                  from: "shiftly",
                  text: "I'll let them know. Once you're both confirmed, go through the roster department as normal and I'll update your calendar when it's approved.",
                },
              ].map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "you" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-xs px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.from === "you"
                      ? "bg-green-500 text-slate-950 font-medium rounded-br-sm"
                      : "bg-slate-700 text-slate-200 rounded-bl-sm"
                  }`}>
                    {msg.from === "shiftly" && (
                      <p className="text-green-400 text-xs font-semibold mb-1">Shiftly</p>
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

          </div>
          <p className="text-slate-600 text-sm text-center mt-10">
            Opt-in only. Your preferences are only visible to other drivers when you choose to share them.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Simple pricing</h2>
          <p className="text-slate-400">Start free. Upgrade when it becomes indispensable.</p>
        </div>
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-8">
            <h3 className="font-semibold text-white mb-1">Free</h3>
            <div className="text-4xl font-bold text-white mb-4">£0</div>
            <ul className="space-y-2 text-sm text-slate-400 mb-8">
              {["Weekly roster → calendar sync", "Apple & Google Calendar", "WhatsApp interface"].map(f => (
                <li key={f} className="flex gap-2"><span className="text-green-400">✓</span>{f}</li>
              ))}
            </ul>
            <a href="#waitlist" className="block w-full text-center border border-white/20 hover:border-white/40 text-white py-3 rounded-xl transition-colors text-sm font-medium">
              Start Free
            </a>
          </div>
          <div className="bg-green-500 rounded-2xl p-8">
            <h3 className="font-semibold text-slate-950 mb-1">Pro</h3>
            <div className="text-4xl font-bold text-slate-950 mb-4">£4.99<span className="text-lg font-normal">/mo</span></div>
            <ul className="space-y-2 text-sm text-slate-800 mb-8">
              {[
                "Everything in Free",
                "Base roster (30–100 weeks)",
                "Smart notifications",
                "Annual leave & swaps",
                "Voice note input",
                "Family sharing",
                "Lifestyle assistant",
              ].map(f => (
                <li key={f} className="flex gap-2"><span>✓</span>{f}</li>
              ))}
            </ul>
            <a href="#waitlist" className="block w-full text-center bg-slate-950 hover:bg-slate-800 text-white py-3 rounded-xl transition-colors text-sm font-semibold">
              Get Pro
            </a>
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-24 px-6 text-center border-t border-white/5">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Be first in.</h2>
          <p className="text-slate-400 text-lg mb-10">Train drivers first. Join the waitlist and we&apos;ll let you know when you&apos;re in.</p>
          {submitted ? (
            <p className="text-green-400 text-lg font-medium">You&apos;re on the list. We&apos;ll be in touch.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 bg-slate-800 border border-white/10 text-white placeholder-slate-500 px-5 py-4 rounded-xl outline-none focus:border-green-400 text-base"
              />
              <button type="submit" className="bg-green-500 hover:bg-green-400 text-slate-950 font-semibold px-6 py-4 rounded-xl transition-colors whitespace-nowrap">
                Join Waitlist
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5 text-center">
        <p className="text-slate-600 text-sm">© {new Date().getFullYear()} Shiftly · getshiftly.co.uk</p>
      </footer>

    </div>
  );
}
