'use client';

import { useState } from 'react';

interface CheckoutButtonProps {
  variant?: 'primary' | 'light';
  className?: string;
}

export default function CheckoutButton({ variant = 'primary', className = '' }: CheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    
    try {
      // Initialize Paddle Checkout
      if (typeof window !== 'undefined' && window.Paddle) {
        window.Paddle.Checkout.open({
          items: [{
            priceId: process.env.NEXT_PUBLIC_PADDLE_PRICE_ID!,
            quantity: 1
          }],
          settings: {
            displayMode: 'overlay',
            theme: 'light',
            locale: 'en'
          },
          customData: {
            source: 'landing_page'
          },
          successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/success?session_id={checkout.id}`,
          customer: {
            email: undefined // Let customer enter their email
          }
        });
      } else {
        // Fallback: redirect to Paddle hosted checkout
        const checkoutUrl = `https://checkout.paddle.com/checkout?product=${process.env.NEXT_PUBLIC_PADDLE_PRODUCT_ID}`;
        window.location.href = checkoutUrl;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('There was an error starting the checkout process. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const baseClasses = "inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none";
  
  const variantClasses = {
    primary: "bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl",
    light: "bg-white text-primary-600 hover:bg-gray-50 shadow-lg hover:shadow-xl border-2 border-white"
  };

  return (
    <>
      {/* Load Paddle.js */}
      <script
        src="https://cdn.paddle.com/paddle/v2/paddle.js"
        onLoad={() => {
          if (typeof window !== 'undefined' && window.Paddle) {
            window.Paddle.Setup({
              vendor: parseInt(process.env.NEXT_PUBLIC_PADDLE_VENDOR_ID!),
              eventCallback: function(data: any) {
                if (data.event === 'Checkout.Complete') {
                  // Redirect to success page with transaction ID
                  window.location.href = `${process.env.NEXT_PUBLIC_APP_URL}/success?transaction_id=${data.eventData.checkout.id}`;
                } else if (data.event === 'Checkout.Close') {
                  // Redirect to cancel page
                  window.location.href = `${process.env.NEXT_PUBLIC_APP_URL}/cancel`;
                }
              }
            });
          }
        }}
      />
      
      <button
        onClick={handleCheckout}
        disabled={isLoading}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        type="button"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </>
        ) : (
          <>
            <span>Buy & Download Now</span>
            <span className="ml-2 text-2xl">→</span>
          </>
        )}
      </button>

      {/* Price display */}
      <div className="mt-3">
        <span className={`text-2xl font-bold ${variant === 'light' ? 'text-white' : 'text-gray-900'}`}>
          $47
        </span>
        <span className={`text-sm ml-2 line-through ${variant === 'light' ? 'text-primary-200' : 'text-gray-500'}`}>
          $97
        </span>
        <span className={`text-sm ml-2 ${variant === 'light' ? 'text-primary-100' : 'text-primary-600'}`}>
          Limited time offer!
        </span>
      </div>
    </>
  );
}

// Extend Window interface for Paddle
declare global {
  interface Window {
    Paddle: any;
  }
}