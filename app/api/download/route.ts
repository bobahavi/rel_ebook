import { NextRequest, NextResponse } from 'next/server';
import { consumeDownloadToken, getTokenByTransactionId } from '@/lib/kv';

export async function GET(request: NextRequest) {
  console.log('Download API endpoint called');
  
  try {
    const { searchParams } = new URL(request.url);
    const transactionId = searchParams.get('transaction_id');
    const token = searchParams.get('token');

    // Must have either transaction_id or token
    if (!transactionId && !token) {
      console.log('No transaction_id or token provided');
      return NextResponse.json(
        { error: 'Missing transaction_id or token parameter' },
        { status: 400 }
      );
    }

    let downloadToken: string;

    // If transaction_id provided, look up the token
    if (transactionId && !token) {
      console.log(`Looking up token for transaction: ${transactionId}`);
      
      const foundToken = await getTokenByTransactionId(transactionId);
      if (!foundToken) {
        console.log(`No token found for transaction: ${transactionId}`);
        return NextResponse.json(
          { error: 'Download link not found or has expired' },
          { status: 404 }
        );
      }
      
      downloadToken = foundToken;
    } else if (token) {
      downloadToken = token;
    } else {
      downloadToken = transactionId!; // Fallback if transactionId is actually the token
    }

    console.log(`Attempting to consume token: ${downloadToken.substring(0, 8)}...`);

    // Consume the download token (one-time use)
    const tokenData = await consumeDownloadToken(downloadToken);
    
    if (!tokenData) {
      console.log(`Token not found, expired, or already used: ${downloadToken.substring(0, 8)}...`);
      return NextResponse.json(
        { 
          error: 'Download link not found, has expired, or has already been used',
          code: 'TOKEN_INVALID'
        },
        { status: 404 }
      );
    }

    console.log(`Successfully consumed token for transaction: ${tokenData.transactionId}`);

    // Return the presigned URL
    return NextResponse.json({
      url: tokenData.presignedUrl,
      transactionId: tokenData.transactionId,
      expiresAt: new Date(tokenData.expiresAt).toISOString(),
    });

  } catch (error) {
    console.error('Download API error:', error);
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? String(error) : undefined
      },
      { status: 500 }
    );
  }
}

// Handle other HTTP methods
export async function POST() {
  return NextResponse.json(
    { error: 'Method not allowed. Use GET with transaction_id parameter.' },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}