'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function SuccessPageContent() {
  const [downloadStatus, setDownloadStatus] = useState<'loading' | 'ready' | 'downloaded' | 'error' | 'expired'>('loading');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  
  const transactionId = searchParams.get('transaction_id') || searchParams.get('session_id');

  useEffect(() => {
    if (!transactionId) {
      setDownloadStatus('error');
      setError('No transaction ID found. Please check your email for the download link or contact support.');
      return;
    }

    const fetchDownloadLink = async () => {
      try {
        const response = await fetch(`/api/download?transaction_id=${transactionId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json();

        if (!response.ok) {
          if (response.status === 404) {
            setDownloadStatus('expired');
            setError('This download link has expired or been used already. Please contact support for assistance.');
          } else {
            setDownloadStatus('error');
            setError(data.error || 'Failed to fetch download link');
          }
          return;
        }

        setDownloadUrl(data.url);
        setDownloadStatus('ready');

        // Auto-download after 2 seconds
        setTimeout(() => {
          if (data.url) {
            window.location.href = data.url;
            setDownloadStatus('downloaded');
          }
        }, 2000);

      } catch (error) {
        console.error('Download fetch error:', error);
        setDownloadStatus('error');
        setError('Failed to fetch download link. Please try again or contact support.');
      }
    };

    fetchDownloadLink();
  }, [transactionId]);

  const handleManualDownload = () => {
    if (downloadUrl) {
      window.location.href = downloadUrl;
      setDownloadStatus('downloaded');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Payment Successful! 🎉
          </h1>
          <p className="text-gray-600">
            Thank you for your purchase. Your Relationship Reset Toolkit is ready for download.
          </p>
        </div>

        {/* Download Status */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          {downloadStatus === 'loading' && (
            <div className="text-center">
              <div className="animate-spin mx-auto w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full mb-4"></div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Preparing your download...
              </h2>
              <p className="text-gray-600">
                Please wait while we generate your secure download link.
              </p>
            </div>
          )}

          {downloadStatus === 'ready' && (
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Ready to download!
              </h2>
              <p className="text-gray-600 mb-4">
                Your download will start automatically in a few seconds.
              </p>
              <button
                onClick={handleManualDownload}
                className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Download Now
              </button>
            </div>
          )}

          {downloadStatus === 'downloaded' && (
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Download started! ✅
              </h2>
              <p className="text-gray-600 mb-4">
                Your Relationship Reset Toolkit should be downloading now. Check your downloads folder.
              </p>
              {downloadUrl && (
                <button
                  onClick={handleManualDownload}
                  className="text-primary-600 hover:text-primary-700 underline"
                >
                  Download again
                </button>
              )}
            </div>
          )}

          {downloadStatus === 'expired' && (
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.856-.833-2.626 0L3.228 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Download link expired
              </h2>
              <p className="text-gray-600 mb-4">
                {error}
              </p>
              <div className="space-y-2">
                <p className="text-sm text-gray-500">
                  Please contact support at:
                </p>
                <a
                  href="mailto:support@relationshipreset.com?subject=Download%20Link%20Request&body=Transaction%20ID:%20{transactionId}"
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors inline-block"
                >
                  Get new download link
                </a>
              </div>
            </div>
          )}

          {downloadStatus === 'error' && (
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Download Error
              </h2>
              <p className="text-gray-600 mb-4">
                {error}
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => window.location.reload()}
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors block w-full"
                >
                  Try Again
                </button>
                <a
                  href="mailto:support@relationshipreset.com?subject=Download%20Issue&body=Transaction%20ID:%20{transactionId}%0A%0AError:%20{error}"
                  className="text-primary-600 hover:text-primary-700 underline text-sm"
                >
                  Contact Support
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Additional Information */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-2">
            What's next?
          </h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Save the PDF to your device for offline access</li>
            <li>• Start with Chapter 1: Understanding Connection</li>
            <li>• Use the included worksheets with your partner</li>
            <li>• Join our private community (link inside the toolkit)</li>
          </ul>
        </div>

        {/* Receipt Information */}
        <div className="text-center text-gray-500 text-sm">
          <p>A receipt has been sent to your email address.</p>
          <p className="mt-2">
            Transaction ID: <code className="bg-gray-100 px-2 py-1 rounded">{transactionId}</code>
          </p>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-primary-600 hover:text-primary-700 underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin mx-auto w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    }>
      <SuccessPageContent />
    </Suspense>
  );
}