import { 
  createDownloadToken, 
  consumeDownloadToken, 
  getTokenByTransactionId,
  isTransactionProcessed,
  isWebhookProcessed,
  markWebhookProcessed
} from '@/lib/kv';

// Mock Vercel KV
jest.mock('@vercel/kv', () => ({
  kv: {
    setex: jest.fn(),
    get: jest.fn(),
    del: jest.fn(),
    exists: jest.fn(),
    keys: jest.fn(),
  },
}));

const { kv } = require('@vercel/kv');

describe('Download Token Management', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createDownloadToken', () => {
    it('should create a download token with correct structure', async () => {
      kv.setex.mockResolvedValue('OK');

      const token = await createDownloadToken(
        'txn-12345',
        'https://s3.amazonaws.com/bucket/file.pdf?signature=abc123',
        { email: 'test@example.com' },
        20
      );

      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.length).toBe(36); // UUID length
      expect(kv.setex).toHaveBeenCalledTimes(2); // token and transaction mapping
    });

    it('should use default TTL when not specified', async () => {
      kv.setex.mockResolvedValue('OK');

      await createDownloadToken(
        'txn-12345',
        'https://s3.amazonaws.com/bucket/file.pdf'
      );

      // Should use default 20 minutes (1200 seconds)
      expect(kv.setex).toHaveBeenCalledWith(
        expect.stringMatching(/^token:/),
        1200,
        expect.any(String)
      );
    });

    it('should handle KV storage errors', async () => {
      kv.setex.mockRejectedValue(new Error('KV storage failed'));

      await expect(createDownloadToken(
        'txn-12345',
        'https://s3.amazonaws.com/bucket/file.pdf'
      )).rejects.toThrow('Failed to create download token');
    });
  });

  describe('consumeDownloadToken', () => {
    it('should return token data and delete token on success', async () => {
      const tokenData = {
        token: 'test-token-123',
        transactionId: 'txn-12345',
        presignedUrl: 'https://s3.amazonaws.com/bucket/file.pdf',
        createdAt: Date.now() - 60000, // 1 minute ago
        expiresAt: Date.now() + 600000, // 10 minutes from now
        used: false,
      };

      kv.get.mockResolvedValue(JSON.stringify(tokenData));
      kv.del.mockResolvedValue(1);

      const result = await consumeDownloadToken('test-token-123');

      expect(result).toEqual(tokenData);
      expect(kv.del).toHaveBeenCalledWith('token:test-token-123');
    });

    it('should return null for non-existent token', async () => {
      kv.get.mockResolvedValue(null);

      const result = await consumeDownloadToken('non-existent-token');

      expect(result).toBeNull();
      expect(kv.del).not.toHaveBeenCalled();
    });

    it('should return null for expired token', async () => {
      const expiredTokenData = {
        token: 'test-token-123',
        transactionId: 'txn-12345',
        presignedUrl: 'https://s3.amazonaws.com/bucket/file.pdf',
        createdAt: Date.now() - 3600000, // 1 hour ago
        expiresAt: Date.now() - 60000, // Expired 1 minute ago
        used: false,
      };

      kv.get.mockResolvedValue(JSON.stringify(expiredTokenData));
      kv.del.mockResolvedValue(1);

      const result = await consumeDownloadToken('test-token-123');

      expect(result).toBeNull();
      expect(kv.del).toHaveBeenCalledWith('token:test-token-123'); // Should clean up expired token
    });

    it('should return null for already used token', async () => {
      const usedTokenData = {
        token: 'test-token-123',
        transactionId: 'txn-12345',
        presignedUrl: 'https://s3.amazonaws.com/bucket/file.pdf',
        createdAt: Date.now() - 60000,
        expiresAt: Date.now() + 600000,
        used: true, // Already used
      };

      kv.get.mockResolvedValue(JSON.stringify(usedTokenData));

      const result = await consumeDownloadToken('test-token-123');

      expect(result).toBeNull();
      expect(kv.del).not.toHaveBeenCalled(); // Don't delete if already used
    });

    it('should handle malformed token data', async () => {
      kv.get.mockResolvedValue('invalid-json');

      const result = await consumeDownloadToken('test-token-123');

      expect(result).toBeNull();
    });
  });

  describe('getTokenByTransactionId', () => {
    it('should return token for valid transaction ID', async () => {
      const transactionData = {
        token: 'test-token-123',
        createdAt: Date.now(),
        email: 'test@example.com',
      };

      kv.get.mockResolvedValue(JSON.stringify(transactionData));

      const result = await getTokenByTransactionId('txn-12345');

      expect(result).toBe('test-token-123');
      expect(kv.get).toHaveBeenCalledWith('txn:txn-12345');
    });

    it('should return null for non-existent transaction', async () => {
      kv.get.mockResolvedValue(null);

      const result = await getTokenByTransactionId('non-existent-txn');

      expect(result).toBeNull();
    });
  });

  describe('isTransactionProcessed', () => {
    it('should return true for processed transaction', async () => {
      kv.exists.mockResolvedValue(1);

      const result = await isTransactionProcessed('txn-12345');

      expect(result).toBe(true);
      expect(kv.exists).toHaveBeenCalledWith('txn:txn-12345');
    });

    it('should return false for unprocessed transaction', async () => {
      kv.exists.mockResolvedValue(0);

      const result = await isTransactionProcessed('txn-12345');

      expect(result).toBe(false);
    });

    it('should handle KV errors gracefully', async () => {
      kv.exists.mockRejectedValue(new Error('KV error'));

      const result = await isTransactionProcessed('txn-12345');

      expect(result).toBe(false);
    });
  });

  describe('webhook processing idempotency', () => {
    it('should mark webhook as processed', async () => {
      kv.setex.mockResolvedValue('OK');

      await markWebhookProcessed('webhook-123', 'txn-456');

      expect(kv.setex).toHaveBeenCalledWith(
        'webhook:webhook-123',
        3600, // 1 hour default TTL
        expect.stringContaining('"transactionId":"txn-456"')
      );
    });

    it('should check if webhook is already processed', async () => {
      kv.exists.mockResolvedValue(1);

      const result = await isWebhookProcessed('webhook-123');

      expect(result).toBe(true);
      expect(kv.exists).toHaveBeenCalledWith('webhook:webhook-123');
    });

    it('should return false for unprocessed webhook', async () => {
      kv.exists.mockResolvedValue(0);

      const result = await isWebhookProcessed('webhook-123');

      expect(result).toBe(false);
    });
  });
});

describe('Token Lifecycle Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should complete full token lifecycle', async () => {
    // Setup mocks
    kv.setex.mockResolvedValue('OK');
    kv.exists.mockResolvedValue(0); // Transaction not processed yet
    
    // Create token
    const token = await createDownloadToken(
      'txn-12345',
      'https://s3.amazonaws.com/bucket/file.pdf',
      { email: 'test@example.com' }
    );

    expect(token).toBeDefined();

    // Mock token data for consumption
    const tokenData = {
      token,
      transactionId: 'txn-12345',
      presignedUrl: 'https://s3.amazonaws.com/bucket/file.pdf',
      createdAt: Date.now() - 60000,
      expiresAt: Date.now() + 600000,
      used: false,
    };

    kv.get.mockResolvedValue(JSON.stringify(tokenData));
    kv.del.mockResolvedValue(1);

    // Consume token
    const result = await consumeDownloadToken(token);

    expect(result).toEqual(tokenData);
    expect(kv.del).toHaveBeenCalledWith(`token:${token}`);
  });
});