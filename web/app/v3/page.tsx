"use client";

import { useState } from "react";

export default function V3() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Nav */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-slate-100 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-black tracking-tight">
            <span className="text-indigo-600">Shift</span>ly
          </span>
          <a href="#waitlist" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
            Early Access
          </a>
        </div>
      </nav>

      {/* Hero — full bleed indigo */}
      <section className="bg-indigo-600 pt-36 pb-32 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-white/15 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm">
            WhatsApp · iOS · Google Calendar
          </div>
          <h1 className="text-6xl sm:text-7xl font-black leading-tight mb-6">
            Your shift<br />assistant.<br />Sorted.
          </h1>
          <p className="text-indigo-200 text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Track your work schedule, plan your lifestyle, and keep your family in the loop — all from a WhatsApp chat.
          </p>
          <a href="#waitlist" className="inline-block bg-white text-indigo-700 font-bold px-10 py-4 rounded-xl text-lg hover:bg-indigo-50 transition-colors">
            Join the Waitlist
          </a>
        </div>
      </section>

      {/* Curved transition + stat bar */}
      <section className="bg-slate-900 py-14 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            { value: "0", label: "Apps to download" },
            { value: "1", label: "WhatsApp chat" },
            { value: "5s", label: "Roster synced" },
            { value: "24/7", label: "Always up to date" },
          ].map(item => (
            <div key={item.label}>
              <div className="text-4xl font-black text-indigo-400 mb-1">{item.value}</div>
              <div className="text-slate-400 text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Core benefits — alternating layout */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-20">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-indigo-600 text-sm font-bold tracking-widest uppercase">Track</span>
              <h2 className="text-4xl font-black text-slate-900 mt-2 mb-4">All your rosters. One place.</h2>
              <p className="text-slate-500 text-lg leading-relaxed">
                Send a photo of your roster — Shiftly reads it and syncs every shift straight to your Apple or Google calendar. Base rosters, weekly updates, swaps, annual leave — all handled.
              </p>
            </div>
            <div className="bg-indigo-50 rounded-3xl p-8 space-y-3">
              {[
                { label: "Mon", shift: "Early · 05:45", color: "bg-blue-400" },
                { label: "Tue", shift: "Rest day", color: "bg-slate-200" },
                { label: "Wed", shift: "Late · 14:00", color: "bg-amber-400" },
                { label: "Thu", shift: "Night · 22:30", color: "bg-indigo-400" },
                { label: "Fri", shift: "Rest day", color: "bg-slate-200" },
              ].map(day => (
                <div key={day.label} className="flex items-center gap-4 bg-white rounded-xl p-3 shadow-sm">
                  <div className={`w-3 h-10 rounded-full ${day.color} shrink-0`}></div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">{day.label}</p>
                    <p className="text-sm font-semibold text-slate-800">{day.shift}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center">
            <div className="bg-slate-900 rounded-3xl p-8 order-2 sm:order-1">
              <div className="space-y-4">
                {[
                  { q: "What am I working this week?", a: "You've got a late on Wednesday at 14:00 and a night shift Friday at 22:30. Rest days Monday, Tuesday, Thursday." },
                  { q: "Best weeks for leave in June?", a: "Week of 9th June — you have 3 rest days that week. Adding 2 days leave gives you a 9-day break." },
                ].map((msg, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-end">
                      <div className="bg-indigo-500 text-white text-sm px-4 py-2.5 rounded-2xl rounded-br-sm max-w-xs">{msg.q}</div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-slate-800 text-slate-200 text-sm px-4 py-2.5 rounded-2xl rounded-bl-sm max-w-xs leading-relaxed">{msg.a}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 sm:order-2">
              <span className="text-indigo-600 text-sm font-bold tracking-widest uppercase">Plan</span>
              <h2 className="text-4xl font-black text-slate-900 mt-2 mb-4">Make the most of your time off.</h2>
              <p className="text-slate-500 text-lg leading-relaxed">
                Ask Shiftly anything. When do I start tomorrow? Best weeks for leave? How many nights this month? Get instant answers — no app to open, no roster to dig out.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-indigo-600 text-sm font-bold tracking-widest uppercase">Share</span>
              <h2 className="text-4xl font-black text-slate-900 mt-2 mb-4">Everyone around you stays in the loop.</h2>
              <p className="text-slate-500 text-lg leading-relaxed">
                Give your partner view-only access to your shift calendar. No more "what are you working?" conversations. They can plan family life around your roster, independently.
              </p>
            </div>
            <div className="bg-indigo-50 rounded-3xl p-8 text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">👨‍👩‍👧</div>
              <h3 className="font-bold text-slate-900 mb-2">Family view — read only</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Your partner sees your shifts. They can&apos;t change anything. You stay in control.</p>
              <div className="mt-6 bg-white rounded-xl p-4 border border-indigo-100 text-left space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Saturday</span>
                  <span className="text-indigo-600 font-semibold">Rest day ✓</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Sunday</span>
                  <span className="text-amber-600 font-semibold">Late · 14:00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Monday</span>
                  <span className="text-indigo-600 font-semibold">Rest day ✓</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Pricing that makes sense</h2>
          <p className="text-slate-500 text-lg">Less than a coffee a month. Try it free first.</p>
        </div>
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              name: "Free",
              price: "£0",
              note: "Forever",
              features: ["Weekly roster sync", "Apple & Google Calendar", "WhatsApp interface"],
              cta: "Start Free",
              highlight: false,
            },
            {
              name: "Pro",
              price: "£4.99",
              note: "per month",
              features: ["Everything in Free", "Base roster upload", "Notifications & reminders", "Swaps, leave, voice notes", "Family sharing"],
              cta: "Get Pro",
              highlight: true,
            },
            {
              name: "Annual",
              price: "£49.99",
              note: "per year · save £10",
              features: ["Everything in Pro", "Best value", "Priority support", "Early feature access"],
              cta: "Get Annual",
              highlight: false,
            },
          ].map(tier => (
            <div key={tier.name} className={`rounded-2xl p-7 flex flex-col ${tier.highlight ? "bg-indigo-600 text-white" : "bg-white border border-slate-200 text-slate-900"}`}>
              <div className="mb-5">
                <h3 className={`font-bold mb-1 ${tier.highlight ? "text-indigo-200" : "text-slate-500"} text-sm`}>{tier.name}</h3>
                <div className="text-3xl font-black">{tier.price}</div>
                <p className={`text-sm mt-1 ${tier.highlight ? "text-indigo-300" : "text-slate-400"}`}>{tier.note}</p>
              </div>
              <ul className="space-y-2 text-sm flex-1 mb-6">
                {tier.features.map(f => (
                  <li key={f} className={`flex gap-2 items-start ${tier.highlight ? "text-indigo-100" : "text-slate-600"}`}>
                    <span className={tier.highlight ? "text-indigo-300" : "text-indigo-500"}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href="#waitlist" className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                tier.highlight
                  ? "bg-white text-indigo-700 hover:bg-indigo-50"
                  : "border border-slate-200 hover:border-slate-300 text-slate-700"
              }`}>
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-24 px-6 bg-indigo-600 text-white text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-black mb-4">Get early access</h2>
          <p className="text-indigo-200 text-lg mb-10">Train drivers first. Leave your email and we&apos;ll let you know when you&apos;re in.</p>
          {submitted ? (
            <p className="text-white text-lg font-semibold bg-white/20 rounded-2xl py-5 px-8">
              You&apos;re on the list. We&apos;ll be in touch.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder-indigo-300 px-5 py-4 rounded-xl outline-none focus:border-white text-base"
              />
              <button type="submit" className="bg-white text-indigo-700 font-bold px-6 py-4 rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap">
                Join Waitlist
              </button>
            </form>
          )}
          <p className="text-indigo-300 text-sm mt-6">No spam. Just one message when you&apos;re in.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-100 text-center">
        <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Shiftly · getshiftly.co.uk</p>
      </footer>

    </div>
  );
}
