import { kv } from '@vercel/kv';
import { v4 as uuidv4 } from 'uuid';

export interface DownloadToken {
  token: string;
  transactionId: string;
  presignedUrl: string;
  createdAt: number;
  expiresAt: number;
  used: boolean;
}

export interface TokenMetadata {
  transactionId: string;
  email?: string;
  productId?: string;
  amount?: string;
  currency?: string;
}

/**
 * Create a one-time download token for a transaction
 */
export async function createDownloadToken(
  transactionId: string,
  presignedUrl: string,
  metadata: Partial<TokenMetadata> = {},
  ttlMinutes: number = 20
): Promise<string> {
  try {
    const token = uuidv4();
    const now = Date.now();
    const expiresAt = now + (ttlMinutes * 60 * 1000);

    const tokenData: DownloadToken = {
      token,
      transactionId,
      presignedUrl,
      createdAt: now,
      expiresAt,
      used: false,
    };

    // Store token with TTL in seconds
    const ttlSeconds = ttlMinutes * 60;
    await kv.setex(`token:${token}`, ttlSeconds, JSON.stringify(tokenData));

    // Also create a mapping from transaction ID to token for lookups
    const transactionData = {
      token,
      createdAt: now,
      ...metadata,
    };
    await kv.setex(`txn:${transactionId}`, ttlSeconds, JSON.stringify(transactionData));

    console.log(`Created download token for transaction ${transactionId}:`, {
      token: token.substring(0, 8) + '...',
      expiresAt: new Date(expiresAt).toISOString(),
      ttlMinutes,
    });

    return token;
  } catch (error) {
    console.error('Error creating download token:', error);
    throw new Error('Failed to create download token');
  }
}

/**
 * Retrieve and consume a download token (one-time use)
 */
export async function consumeDownloadToken(token: string): Promise<DownloadToken | null> {
  try {
    const tokenKey = `token:${token}`;
    const tokenDataStr = await kv.get(tokenKey);

    if (!tokenDataStr) {
      console.log(`Token not found: ${token.substring(0, 8)}...`);
      return null;
    }

    const tokenData: DownloadToken = JSON.parse(tokenDataStr as string);

    // Check if token has expired
    if (Date.now() > tokenData.expiresAt) {
      console.log(`Token expired: ${token.substring(0, 8)}...`);
      await kv.del(tokenKey);
      return null;
    }

    // Check if token has already been used
    if (tokenData.used) {
      console.log(`Token already used: ${token.substring(0, 8)}...`);
      return null;
    }

    // Mark token as used and delete it (one-time use)
    await kv.del(tokenKey);

    console.log(`Token consumed successfully: ${token.substring(0, 8)}...`);
    return tokenData;
  } catch (error) {
    console.error('Error consuming download token:', error);
    return null;
  }
}

/**
 * Get download token by transaction ID (without consuming it)
 */
export async function getTokenByTransactionId(transactionId: string): Promise<string | null> {
  try {
    const transactionKey = `txn:${transactionId}`;
    const transactionDataStr = await kv.get(transactionKey);

    if (!transactionDataStr) {
      return null;
    }

    const transactionData = JSON.parse(transactionDataStr as string);
    return transactionData.token || null;
  } catch (error) {
    console.error('Error getting token by transaction ID:', error);
    return null;
  }
}

/**
 * Check if a transaction has already been processed (idempotency)
 */
export async function isTransactionProcessed(transactionId: string): Promise<boolean> {
  try {
    const exists = await kv.exists(`txn:${transactionId}`);
    return exists === 1;
  } catch (error) {
    console.error('Error checking transaction processing status:', error);
    return false;
  }
}

/**
 * Store webhook processing status to prevent duplicate processing
 */
export async function markWebhookProcessed(
  webhookId: string,
  transactionId: string,
  ttlMinutes: number = 60
): Promise<void> {
  try {
    const webhookKey = `webhook:${webhookId}`;
    const ttlSeconds = ttlMinutes * 60;
    
    await kv.setex(webhookKey, ttlSeconds, JSON.stringify({
      transactionId,
      processedAt: Date.now(),
    }));

    console.log(`Marked webhook ${webhookId} as processed for transaction ${transactionId}`);
  } catch (error) {
    console.error('Error marking webhook as processed:', error);
    throw error;
  }
}

/**
 * Check if webhook has already been processed (idempotency)
 */
export async function isWebhookProcessed(webhookId: string): Promise<boolean> {
  try {
    const exists = await kv.exists(`webhook:${webhookId}`);
    return exists === 1;
  } catch (error) {
    console.error('Error checking webhook processing status:', error);
    return false;
  }
}

/**
 * Clean up expired tokens and transactions (maintenance function)
 */
export async function cleanupExpiredTokens(): Promise<number> {
  const cleanedCount = 0;
  
  try {
    // This is a simple implementation - in a real-world scenario,
    // you might want to use a more sophisticated cleanup strategy
    console.log('Cleanup function called - tokens are cleaned up automatically by TTL');
    
    // Since we're using TTL on keys, they should be automatically cleaned up by Redis
    // This function could be used for additional cleanup logic if needed
    
    return cleanedCount;
  } catch (error) {
    console.error('Error during token cleanup:', error);
    return cleanedCount;
  }
}

/**
 * Get statistics about token usage (useful for monitoring)
 */
export async function getTokenStats(): Promise<{
  activeTokens: number;
  activeTransactions: number;
}> {
  try {
    // Count keys with token: prefix
    const tokenKeys = await kv.keys('token:*');
    const transactionKeys = await kv.keys('txn:*');
    
    return {
      activeTokens: tokenKeys.length,
      activeTransactions: transactionKeys.length,
    };
  } catch (error) {
    console.error('Error getting token stats:', error);
    return {
      activeTokens: 0,
      activeTransactions: 0,
    };
  }
}

/**
 * Validate KV store configuration
 */
export function validateKVConfig(): void {
  const required = [
    'KV_REST_API_URL',
    'KV_REST_API_TOKEN',
  ];

  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required KV environment variables: ${missing.join(', ')}`);
  }
}