import { NextRequest, NextResponse } from 'next/server';
import { 
  parsePaddleWebhook, 
  verifyPaddleWebhook,
  isSuccessfulPayment,
  isWebhookTimestampValid,
  extractTransactionId,
  logWebhookEvent,
  type PaddleWebhookEvent 
} from '@/lib/paddle';
import { generateEbookDownloadUrl } from '@/lib/aws';
import { 
  createDownloadToken, 
  isWebhookProcessed, 
  markWebhookProcessed 
} from '@/lib/kv';

export async function POST(request: NextRequest) {
  console.log('Paddle webhook received');
  
  try {
    // Get the raw body
    const body = await request.text();
    const signature = request.headers.get('paddle-signature') || '';

    console.log('Webhook body length:', body.length);
    console.log('Signature present:', !!signature);

    // Parse the webhook payload
    let webhookEvent: PaddleWebhookEvent;
    try {
      webhookEvent = parsePaddleWebhook(body);
    } catch (error) {
      console.error('Failed to parse webhook payload:', error);
      return NextResponse.json(
        { error: 'Invalid webhook payload' },
        { status: 400 }
      );
    }

    // Log the webhook event
    logWebhookEvent(webhookEvent);

    // Verify webhook signature
    const isSignatureValid = verifyPaddleWebhook(body, signature);
    if (!isSignatureValid) {
      console.error('Invalid webhook signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    console.log('Webhook signature verified');

    // Validate timestamp to prevent replay attacks
    if (webhookEvent.event_time && !isWebhookTimestampValid(webhookEvent.event_time)) {
      console.error('Webhook timestamp is too old:', webhookEvent.event_time);
      return NextResponse.json(
        { error: 'Webhook timestamp too old' },
        { status: 400 }
      );
    }

    // Check if we've already processed this webhook (idempotency)
    const webhookId = webhookEvent.alert_id;
    if (await isWebhookProcessed(webhookId)) {
      console.log(`Webhook ${webhookId} already processed, ignoring`);
      return NextResponse.json({ status: 'already_processed' });
    }

    // Only process successful payment events
    if (!isSuccessfulPayment(webhookEvent)) {
      console.log(`Ignoring non-payment event: ${webhookEvent.alert_name}`);
      return NextResponse.json({ status: 'ignored' });
    }

    const transactionId = extractTransactionId(webhookEvent);
    if (!transactionId) {
      console.error('No transaction ID found in webhook event');
      return NextResponse.json(
        { error: 'No transaction ID found' },
        { status: 400 }
      );
    }

    console.log(`Processing successful payment for transaction: ${transactionId}`);

    // Generate presigned URL for the ebook
    let presignedUrl: string;
    try {
      presignedUrl = await generateEbookDownloadUrl(transactionId);
    } catch (error) {
      console.error('Failed to generate presigned URL:', error);
      return NextResponse.json(
        { error: 'Failed to generate download link' },
        { status: 500 }
      );
    }

    // Create download token
    const tokenMetadata = {
      transactionId,
      email: webhookEvent.email,
      productId: webhookEvent.product_id,
      amount: webhookEvent.gross || webhookEvent.sale_gross,
      currency: webhookEvent.currency,
    };

    let downloadToken: string;
    try {
      downloadToken = await createDownloadToken(
        transactionId,
        presignedUrl,
        tokenMetadata,
        20 // 20 minutes TTL
      );
    } catch (error) {
      console.error('Failed to create download token:', error);
      return NextResponse.json(
        { error: 'Failed to create download token' },
        { status: 500 }
      );
    }

    // Mark webhook as processed
    try {
      await markWebhookProcessed(webhookId, transactionId);
    } catch (error) {
      console.error('Failed to mark webhook as processed:', error);
      // Don't fail the request for this, just log it
    }

    console.log(`Successfully processed webhook for transaction ${transactionId}`);

    // Optional: Send email notification here if needed
    // await sendDownloadEmail(webhookEvent.email, downloadToken, transactionId);

    return NextResponse.json({ 
      status: 'success',
      transactionId,
      token: downloadToken.substring(0, 8) + '...', // Don't expose full token in response
    });

  } catch (error) {
    console.error('Webhook processing error:', error);
    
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
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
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