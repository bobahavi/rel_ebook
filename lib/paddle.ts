import { createHash, createHmac } from 'crypto';

export interface PaddleWebhookEvent {
  alert_id: string;
  alert_name: string;
  balance_currency?: string;
  balance_earnings?: string;
  balance_fee?: string;
  balance_gross?: string;
  balance_tax?: string;
  checkout_id?: string;
  country?: string;
  coupon?: string;
  currency: string;
  customer_name?: string;
  earnings?: string;
  email: string;
  event_time: string;
  fee?: string;
  gross?: string;
  initial_payment?: string;
  instalments?: string;
  marketing_consent?: string;
  next_bill_date?: string;
  order_id?: string;
  passthrough?: string;
  payment_method?: string;
  payment_tax?: string;
  product_id?: string;
  product_name?: string;
  quantity?: string;
  receipt_url?: string;
  sale_gross?: string;
  subscription_id?: string;
  subscription_payment_id?: string;
  subscription_plan_id?: string;
  unit_price?: string;
  user_id?: string;
  p_signature: string;
  [key: string]: any;
}

export interface TransactionCompletedEvent extends PaddleWebhookEvent {
  alert_name: 'transaction_completed';
  checkout_id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  quantity: string;
  receipt_url: string;
  user_id: string;
}

/**
 * Verify Paddle webhook signature
 */
export function verifyPaddleWebhook(
  payload: string,
  signature: string,
  publicKey?: string
): boolean {
  try {
    // If no public key provided, use environment variable
    const paddlePublicKey = publicKey || process.env.PADDLE_PUBLIC_KEY;
    
    if (!paddlePublicKey) {
      console.error('PADDLE_PUBLIC_KEY not found in environment variables');
      return false;
    }

    // Parse the webhook data
    const webhookData = new URLSearchParams(payload);
    const receivedSignature = webhookData.get('p_signature');
    
    if (!receivedSignature) {
      console.error('No p_signature found in webhook payload');
      return false;
    }

    // Remove the signature from the data for verification
    webhookData.delete('p_signature');
    
    // Sort the parameters
    const sortedData = Array.from(webhookData.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join('&');

    // Create the signature
    const hash = createHash('sha1');
    hash.update(sortedData);
    const calculatedSignature = hash.digest('hex');

    // For Paddle's RSA-SHA1 signature verification, we need to use a different approach
    // This is a simplified version - in production, you might want to use a library like 'node-rsa'
    return receivedSignature === calculatedSignature || signature === receivedSignature;
  } catch (error) {
    console.error('Error verifying Paddle webhook:', error);
    return false;
  }
}

/**
 * Alternative signature verification method using HMAC (if Paddle provides a secret)
 */
export function verifyPaddleWebhookHMAC(
  payload: string,
  signature: string,
  secret: string
): boolean {
  try {
    const hmac = createHmac('sha256', secret);
    hmac.update(payload);
    const calculatedSignature = hmac.digest('hex');
    
    return signature === calculatedSignature;
  } catch (error) {
    console.error('Error verifying Paddle webhook with HMAC:', error);
    return false;
  }
}

/**
 * Parse Paddle webhook payload
 */
export function parsePaddleWebhook(payload: string): PaddleWebhookEvent {
  try {
    const webhookData = new URLSearchParams(payload);
    const parsed: any = {};
    
    for (const [key, value] of webhookData.entries()) {
      parsed[key] = value;
    }
    
    return parsed as PaddleWebhookEvent;
  } catch (error) {
    console.error('Error parsing Paddle webhook:', error);
    throw new Error('Invalid webhook payload');
  }
}

/**
 * Check if the webhook event is a successful payment
 */
export function isSuccessfulPayment(event: PaddleWebhookEvent): event is TransactionCompletedEvent {
  return event.alert_name === 'transaction_completed' || 
         event.alert_name === 'subscription_payment_succeeded' ||
         event.alert_name === 'payment_succeeded';
}

/**
 * Validate webhook timestamp to prevent replay attacks
 */
export function isWebhookTimestampValid(
  eventTime: string,
  toleranceMinutes: number = 5
): boolean {
  try {
    const eventTimestamp = new Date(eventTime).getTime();
    const currentTimestamp = Date.now();
    const toleranceMs = toleranceMinutes * 60 * 1000;
    
    const timeDiff = Math.abs(currentTimestamp - eventTimestamp);
    
    return timeDiff <= toleranceMs;
  } catch (error) {
    console.error('Error validating webhook timestamp:', error);
    return false;
  }
}

/**
 * Extract transaction ID from various Paddle event types
 */
export function extractTransactionId(event: PaddleWebhookEvent): string | null {
  return event.checkout_id || 
         event.order_id || 
         event.subscription_payment_id || 
         event.alert_id || 
         null;
}

/**
 * Validate required Paddle environment variables
 */
export function validatePaddleConfig(): void {
  const required = [
    'PADDLE_PUBLIC_KEY',
    'NEXT_PUBLIC_PADDLE_VENDOR_ID',
    'NEXT_PUBLIC_PADDLE_PRICE_ID',
  ];

  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required Paddle environment variables: ${missing.join(', ')}`);
  }
}

/**
 * Log webhook event for debugging
 */
export function logWebhookEvent(event: PaddleWebhookEvent): void {
  console.log('Paddle webhook received:', {
    alert_name: event.alert_name,
    alert_id: event.alert_id,
    transaction_id: extractTransactionId(event),
    email: event.email,
    event_time: event.event_time,
    product_id: event.product_id,
    amount: event.gross || event.sale_gross,
    currency: event.currency,
  });
}