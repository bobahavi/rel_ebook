import CheckoutButton from '@/components/CheckoutButton';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column - Copy */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Build deeper connection in{' '}
                <span className="text-primary-600">7 simple steps</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Transform your relationship with proven strategies that create lasting intimacy, 
                improve communication, and strengthen your emotional bond.
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <CheckoutButton />
              <p className="text-sm text-gray-500 mt-3">
                30-day money-back guarantee • Instant download
              </p>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-primary-100 border-2 border-white flex items-center justify-center text-primary-600 font-medium"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <p className="text-gray-600">
                <span className="font-semibold">2,847+</span> couples transformed
              </p>
            </div>
          </div>

          {/* Right Column - E-book Cover */}
          <div className="flex justify-center lg:justify-end animate-slide-up">
            <div className="relative">
              <div className="w-80 h-96 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="absolute inset-4 bg-white rounded-lg flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    Relationship Reset Toolkit
                  </h3>
                  <p className="text-sm text-gray-600">
                    Your complete guide to deeper connection
                  </p>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                <span className="text-white font-bold">PDF</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What you'll discover inside
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A comprehensive toolkit designed by relationship experts to help you build 
              the deep, lasting connection you've always wanted.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '💬',
                title: 'Communication Mastery',
                description: 'Learn the art of meaningful conversations that bring you closer together'
              },
              {
                icon: '🎯',
                title: 'Conflict Resolution',
                description: 'Turn disagreements into opportunities for deeper understanding'
              },
              {
                icon: '❤️',
                title: 'Emotional Intimacy',
                description: 'Create safe spaces for vulnerability and authentic connection'
              },
              {
                icon: '🔄',
                title: 'Daily Rituals',
                description: 'Simple practices that strengthen your bond every single day'
              },
              {
                icon: '🎁',
                title: 'Love Languages',
                description: 'Discover how to express and receive love in ways that matter most'
              },
              {
                icon: '🌱',
                title: 'Growth Together',
                description: 'Tools for supporting each other\'s personal development'
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What couples are saying
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah & Mike',
                text: 'This toolkit saved our marriage. The communication exercises opened up conversations we never thought possible.',
                rating: 5
              },
              {
                name: 'Jennifer & David',
                text: 'Finally, practical advice that actually works! We feel more connected than we have in years.',
                rating: 5
              },
              {
                name: 'Lisa & Tom',
                text: 'The daily rituals have become our favorite part of the day. Simple but incredibly powerful.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-gray-900">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Frequently asked questions
          </h2>

          <div className="space-y-8">
            {[
              {
                question: 'How quickly will I see results?',
                answer: 'Many couples notice improvements in their communication and connection within the first week of implementing the strategies. Deeper changes typically develop over 2-4 weeks of consistent practice.'
              },
              {
                question: 'What if my partner isn\'t interested in working on our relationship?',
                answer: 'The toolkit includes strategies for creating positive change even when only one partner is initially motivated. Many techniques help you model better communication and create an environment that naturally encourages participation.'
              },
              {
                question: 'Is this suitable for all types of relationships?',
                answer: 'Yes! The principles and exercises work for couples at any stage - whether you\'re dating, engaged, newlyweds, or married for decades. The tools are adaptable to your specific situation.'
              },
              {
                question: 'What format is the toolkit in?',
                answer: 'You\'ll receive a comprehensive PDF that you can read on any device. It includes worksheets, exercises, and practical tools you can print or fill out digitally.'
              },
              {
                question: 'Do you offer a money-back guarantee?',
                answer: 'Absolutely! We offer a 30-day money-back guarantee. If you don\'t see improvements in your relationship, simply contact us for a full refund.'
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">
            Ready to transform your relationship?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of couples who have already discovered the power of deeper connection.
          </p>
          
          <div className="mb-8">
            <CheckoutButton variant="light" />
            <p className="text-primary-100 mt-3">
              Instant download • 30-day guarantee • Secure payment
            </p>
          </div>

          <div className="text-center text-primary-200">
            <p>Questions? Email us at <a href="mailto:support@relationshipreset.com" className="text-white underline">support@relationshipreset.com</a></p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 Relationship Reset Toolkit. All rights reserved.
          </p>
          <div className="mt-4 space-x-6">
            <a href="/privacy" className="text-gray-400 hover:text-white">Privacy Policy</a>
            <a href="/terms" className="text-gray-400 hover:text-white">Terms of Service</a>
            <a href="mailto:support@relationshipreset.com" className="text-gray-400 hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}