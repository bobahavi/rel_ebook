import Link from 'next/link';
import CheckoutButton from '@/components/CheckoutButton';

export default function CancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Cancel Icon */}
        <div className="mx-auto w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.856-.833-2.626 0L3.228 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Purchase Cancelled
        </h1>

        <p className="text-gray-600 mb-8">
          No worries! Your payment was not processed. You can try again whenever you're ready 
          to transform your relationship.
        </p>

        {/* Reassurance */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Still interested? Here's what you get:
          </h2>
          
          <div className="space-y-3 text-left">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">7-step system for deeper connection</span>
            </div>
            <div className="flex items-start">
              <svg className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">Practical exercises and worksheets</span>
            </div>
            <div className="flex items-start">
              <svg className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">30-day money-back guarantee</span>
            </div>
            <div className="flex items-start">
              <svg className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">Instant PDF download</span>
            </div>
          </div>
        </div>

        {/* Limited Time Offer Reminder */}
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-8">
          <p className="text-primary-800 font-medium mb-2">
            ⏰ Limited Time Offer
          </p>
          <p className="text-primary-700 text-sm">
            Get the complete toolkit for just <span className="font-bold">$47</span> instead of $97. 
            This special price won't last long!
          </p>
        </div>

        {/* CTA to try again */}
        <div className="space-y-4">
          <CheckoutButton className="w-full" />
          
          <div className="text-center">
            <Link 
              href="/"
              className="text-gray-500 hover:text-gray-700 underline text-sm"
            >
              ← Back to main page
            </Link>
          </div>
        </div>

        {/* Support */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-gray-500 text-sm">
            Questions or concerns?
          </p>
          <a 
            href="mailto:support@relationshipreset.com" 
            className="text-primary-600 hover:text-primary-700 underline text-sm"
          >
            Contact our support team
          </a>
        </div>
      </div>
    </div>
  );
}