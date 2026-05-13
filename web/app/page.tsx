"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleWaitlist(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Nav */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-slate-100 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-green-600 tracking-tight">Shiftly</span>
          <a
            href="#waitlist"
            className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Get Early Access
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
            Built for train drivers — expanding to all shift workers
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-tight mb-6">
            No more manual<br className="hidden sm:block" /> roster entry
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Send a photo of your roster to Shiftly on WhatsApp. We read it, sync it to your calendar, and keep it updated — every week, automatically.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#waitlist"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Join the Waitlist
            </a>
            <a
              href="#how-it-works"
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-14 bg-slate-50 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: "📋",
              title: "Manual entry every week",
              body: "Typing your roster into your phone calendar one shift at a time — every Thursday, every week.",
            },
            {
              icon: "📱",
              title: "Constantly checking the work app",
              body: "Opening the work app just to answer 'what time do I start?' — when you should already know.",
            },
            {
              icon: "🏠",
              title: "Family don't know your shifts",
              body: "Your partner asking what you're working this week because there's no easy way for them to see it.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl p-6 border border-slate-100">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Send a photo. We&apos;ll handle the rest.</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Three steps. No app to download. Lives inside WhatsApp.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Send your roster",
                body: "Take a photo or screenshot of your weekly roster and send it to Shiftly on WhatsApp.",
              },
              {
                step: "02",
                title: "Shiftly reads it",
                body: "We extract every shift — date, time, duty number, type — and confirm what we found before doing anything.",
              },
              {
                step: "03",
                title: "Calendar updated",
                body: "Your shifts are added to your Apple or Google calendar instantly. Colour coded, labelled, and ready.",
              },
            ].map((item) => (
              <div key={item.step}>
                <div className="text-6xl font-bold text-green-100 mb-4 leading-none">{item.step}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything shift workers actually need</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Not just a calendar sync — a proper personal assistant for your working life.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "📅",
                title: "Base roster upload",
                body: "Upload your full base roster — 30, 60, or 100 weeks — and populate your entire calendar in one go.",
              },
              {
                icon: "🔄",
                title: "Weekly override",
                body: "Every Thursday when the weekly roster drops, send a screenshot and we update the week ahead automatically.",
              },
              {
                icon: "🎨",
                title: "Colour coded shifts",
                body: "Set your own colours for earlies, lates, nights, and rest days. Personalised to you, via WhatsApp.",
              },
              {
                icon: "🔔",
                title: "Smart notifications",
                body: "Early start? Reminded the night before. Late or night shift? Reminded on the day. Always at the right time.",
              },
              {
                icon: "🏖️",
                title: "Annual leave tracking",
                body: "Tell Shiftly about your leave and it replaces the scheduled line of work in your calendar automatically.",
              },
              {
                icon: "🔁",
                title: "Shift swaps",
                body: "Log swaps via chat or voice note. We update the calendar and can watch your work email for confirmations.",
              },
              {
                icon: "🎤",
                title: "Voice note input",
                body: "No need to type — just speak. Shiftly transcribes your voice note and confirms before making any change.",
              },
              {
                icon: "👨‍👩‍👧",
                title: "Family sharing",
                body: "Give your partner view-only access to your shift calendar so they can plan family life around your roster.",
              },
              {
                icon: "🌙",
                title: "Shift pattern tracking",
                body: "Ask how many nights you have done this month and get an instant answer — all tracked conversationally.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-slate-100">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, affordable pricing</h2>
            <p className="text-slate-500 text-lg">Start free. Upgrade when you&apos;re ready.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-start">

            {/* Free */}
            <div className="rounded-2xl border border-slate-200 p-8 flex flex-col">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Free</h3>
                <div className="text-4xl font-bold text-slate-900 mb-1">£0</div>
                <p className="text-slate-500 text-sm">Forever free</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Weekly roster photo → calendar sync",
                  "Apple & Google Calendar",
                  "WhatsApp chat interface",
                  "Limited syncs per month",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#waitlist" className="w-full text-center border border-slate-200 hover:border-slate-300 text-slate-700 font-medium py-3 rounded-xl transition-colors block">
                Get Started Free
              </a>
            </div>

            {/* Pro */}
            <div className="rounded-2xl border-2 border-green-500 p-8 flex flex-col relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                Most Popular
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Pro</h3>
                <div className="text-4xl font-bold text-slate-900 mb-1">
                  £4.99<span className="text-lg font-normal text-slate-500">/mo</span>
                </div>
                <p className="text-slate-500 text-sm">Cancel anytime</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Everything in Free",
                  "Base roster upload (30/60/100 weeks)",
                  "Weekly roster override",
                  "Smart shift notifications",
                  "Annual leave & rest day tracking",
                  "Shift swaps + work email integration",
                  "Voice note input",
                  "Colour coded calendar",
                  "Family sharing (view-only)",
                  "Shift pattern tracking",
                  "Personal calendar events",
                  "Lifestyle assistant",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#waitlist" className="w-full text-center bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors block">
                Get Pro Access
              </a>
            </div>

            {/* Annual */}
            <div className="rounded-2xl border border-slate-200 p-8 flex flex-col">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Annual</h3>
                <div className="text-4xl font-bold text-slate-900 mb-1">
                  £49.99<span className="text-lg font-normal text-slate-500">/yr</span>
                </div>
                <p className="text-green-600 text-sm font-medium">Save ~£10 — 2 months free</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  "Everything in Pro",
                  "Best value",
                  "Priority support",
                  "Early access to new features",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#waitlist" className="w-full text-center border border-slate-200 hover:border-slate-300 text-slate-700 font-medium py-3 rounded-xl transition-colors block">
                Get Annual Access
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-20 bg-green-600 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Be first when we launch</h2>
          <p className="text-green-100 text-lg mb-10">
            Shiftly is in early access. Join the waitlist and we&apos;ll let you know the moment you can get started — train drivers first.
          </p>
          {submitted ? (
            <div className="bg-white/20 text-white rounded-2xl px-8 py-6 text-lg font-medium">
              You&apos;re on the list. We&apos;ll be in touch soon.
            </div>
          ) : (
            <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-4 rounded-xl text-slate-900 placeholder-slate-400 outline-none focus:ring-2 focus:ring-white text-base"
              />
              <button
                type="submit"
                className="bg-white text-green-700 font-semibold px-6 py-4 rounded-xl hover:bg-green-50 transition-colors whitespace-nowrap"
              >
                Join Waitlist
              </button>
            </form>
          )}
          <p className="text-green-200 text-sm mt-6">No spam. Just a message when you&apos;re in.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-slate-100">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-green-600 font-bold text-lg">Shiftly</span>
          <p className="text-slate-400 text-sm text-center">Built for shift workers. Starting with train drivers.</p>
          <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Shiftly. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
