import CheckoutButton from '@/components/CheckoutButton';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-rose-100">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
                <span className="text-sm font-medium text-gray-700">Over 300 couples already using this toolkit</span>
              </div>

              {/* Main heading */}
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 tracking-tight">
                The Relationship
                <span className="block bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
                  Reset Toolkit
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Practical scripts and simple daily habits that actually work. 
                No fluff, just proven tools to reconnect with your partner.
              </p>

              {/* Features pills */}
              <div className="flex flex-wrap justify-center gap-3 text-sm">
                <span className="px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
                  📖 52 Pages of Practical Tools
                </span>
                <span className="px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
                  💬 Ready-to-Use Scripts
                </span>
                <span className="px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
                  ⏱️ 20-Min Weekly Check-ins
                </span>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <CheckoutButton />
                <p className="text-sm text-gray-500 mt-4">
                  Instant PDF download • 30-day money-back guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book Preview Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                What makes this different?
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-rose-100 to-rose-200 rounded-xl flex items-center justify-center">
                    <span className="text-xl">✨</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">No theory, just practice</h3>
                    <p className="text-gray-600">Every page has something you can use today. Real scripts, actual exercises, specific questions to ask.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
                    <span className="text-xl">⚡</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Works even if you start alone</h3>
                    <p className="text-gray-600">Many readers say their partner got curious and joined in after seeing the positive changes.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center">
                    <span className="text-xl">🎯</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Simple enough to stick with</h3>
                    <p className="text-gray-600">2-minute morning ritual. 20-minute weekly check-in. Small habits that create big changes.</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-rose-50 to-purple-50 rounded-2xl border border-rose-100">
                <p className="text-gray-700 italic mb-3">
                  "It's such a simple ebook and you wouldn't think you'd get much from it, but boy, am I glad I took the steps. 
                  The weekly check-in alone has changed everything."
                </p>
                <p className="text-sm font-medium text-gray-600">— Sarah, married 12 years</p>
              </div>
            </div>

            {/* Book mockup */}
            <div className="relative">
              <div className="relative mx-auto w-80 lg:w-96">
                <div className="bg-gradient-to-br from-rose-400 to-purple-500 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 p-8">
                  <div className="bg-white rounded-xl p-8 space-y-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-rose-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto">
                      <span className="text-4xl">💕</span>
                    </div>
                    <h3 className="text-2xl font-bold text-center text-gray-900">
                      Relationship Reset Toolkit
                    </h3>
                    <p className="text-center text-gray-600">
                      Practical Scripts & Habits to Reignite Connection
                    </p>
                    <div className="pt-4 space-y-2 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <span className="text-rose-400">✓</span>
                        <span>10 Chapters</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-rose-400">✓</span>
                        <span>52 Pages</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-rose-400">✓</span>
                        <span>Instant Download</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce">
                  PDF Format
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Here's what you'll actually get
            </h2>
            <p className="text-lg text-gray-600">
              No vague advice. Just specific tools you can use tonight.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-4">
                <span className="text-xl">💬</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Chapter 1-3</h3>
              <p className="text-sm text-gray-600 mb-3">Communication Scripts</p>
              <ul className="space-y-1 text-xs text-gray-500">
                <li>• "I feel" framework</li>
                <li>• Active listening prompts</li>
                <li>• De-escalation phrases</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center mb-4">
                <span className="text-xl">📅</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Chapter 4-5</h3>
              <p className="text-sm text-gray-600 mb-3">Weekly Rituals</p>
              <ul className="space-y-1 text-xs text-gray-500">
                <li>• 20-min check-in template</li>
                <li>• Appreciation practice</li>
                <li>• Connection dates</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center mb-4">
                <span className="text-xl">🔥</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Chapter 6-7</h3>
              <p className="text-sm text-gray-600 mb-3">Conflict Tools</p>
              <ul className="space-y-1 text-xs text-gray-500">
                <li>• Pause & reset technique</li>
                <li>• Root issue worksheet</li>
                <li>• Repair conversations</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-4">
                <span className="text-xl">🌅</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Chapter 8-10</h3>
              <p className="text-sm text-gray-600 mb-3">Daily Habits</p>
              <ul className="space-y-1 text-xs text-gray-500">
                <li>• 2-min morning ritual</li>
                <li>• Evening gratitude</li>
                <li>• Phone-free meals</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Real feedback from real couples
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Not going to lie, some of it felt obvious at first. But having the actual scripts written out? 
                That's what made the difference. I finally knew what to say when things got tense."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">James</p>
                  <p className="text-sm text-gray-500">Together 5 years</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "We were stuck in the same argument loops for years. Chapter 5 helped us realize we were 
                fighting about dishes when we were really talking about respect."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-100 to-pink-200 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">Maria & David</p>
                  <p className="text-sm text-gray-500">Married 7 years</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "The morning connection ritual is literally 2 minutes. We've done it every day for 3 months now. 
                Such a small thing but it sets the tone for the whole day."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">Alex</p>
                  <p className="text-sm text-gray-500">Together 3 years</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "My husband wasn't interested at first. But after a week of me using the communication scripts, 
                he asked to read it too. Now we do the weekly check-in together."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">Rachel</p>
                  <p className="text-sm text-gray-500">Married 9 years</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Questions? We've got answers
          </h2>

          <div className="space-y-4">
            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50">
                <h3 className="font-semibold text-gray-900">How long will it take to read?</h3>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-600">About an hour to read through. But it's designed to be used over time - the exercises and check-ins become part of your routine.</p>
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50">
                <h3 className="font-semibold text-gray-900">What if my partner won't participate?</h3>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-600">Start using the tools yourself. Many readers report their partner got curious after seeing positive changes and asked to join in.</p>
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50">
                <h3 className="font-semibold text-gray-900">Is this based on therapy?</h3>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-600">It combines evidence-based communication techniques with practical tools that have worked for real couples. Think of it as the cliff notes - just the stuff that actually helps.</p>
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50">
                <h3 className="font-semibold text-gray-900">What's your refund policy?</h3>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-600">30-day money-back guarantee. If you try the techniques and don't see improvement, just email us for a full refund. No questions asked.</p>
              </div>
            </details>

            <details className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <summary className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50">
                <h3 className="font-semibold text-gray-900">How do I access it after purchase?</h3>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-gray-600">You'll get an email immediately with a download link. The link expires after 15 minutes for security, so download it right away. It's a PDF that works on any device.</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-rose-500 to-purple-600">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-white">
            Ready to reconnect?
          </h2>
          <p className="text-xl mb-8 text-rose-100">
            Join 300+ couples who are already using these simple tools to transform their relationships.
          </p>
          
          <div className="mb-8">
            <CheckoutButton variant="light" />
            <p className="text-rose-100 mt-4 text-sm">
              One-time payment • Instant download • 30-day guarantee
            </p>
          </div>

          <div className="text-rose-100 text-sm">
            Questions? Email <a href="mailto:support@relationshipreset.com" className="text-white underline">support@relationshipreset.com</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm mb-4">
            © 2024 Relationship Reset Toolkit. All rights reserved.
          </p>
          <div className="space-x-6 text-sm">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms</a>
            <a href="mailto:support@relationshipreset.com" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}