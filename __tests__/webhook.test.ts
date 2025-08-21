import { 
  verifyPaddleWebhook, 
  parsePaddleWebhook, 
  isSuccessfulPayment, 
  isWebhookTimestampValid,
  extractTransactionId 
} from '@/lib/paddle';

describe('Paddle Webhook Processing', () => {
  describe('parsePaddleWebhook', () => {
    it('should parse a valid webhook payload', () => {
      const payload = 'alert_name=transaction_completed&checkout_id=12345&email=test@example.com&product_id=67890&p_signature=abc123';
      
      const parsed = parsePaddleWebhook(payload);
      
      expect(parsed.alert_name).toBe('transaction_completed');
      expect(parsed.checkout_id).toBe('12345');
      expect(parsed.email).toBe('test@example.com');
      expect(parsed.product_id).toBe('67890');
      expect(parsed.p_signature).toBe('abc123');
    });

    it('should handle empty payload', () => {
      expect(() => parsePaddleWebhook('')).not.toThrow();
    });

    it('should handle malformed payload gracefully', () => {
      const payload = 'invalid=payload=with=extra=equals';
      expect(() => parsePaddleWebhook(payload)).not.toThrow();
    });
  });

  describe('isSuccessfulPayment', () => {
    it('should identify transaction_completed as successful payment', () => {
      const event = {
        alert_name: 'transaction_completed',
        checkout_id: '12345',
        email: 'test@example.com',
        p_signature: 'abc123'
      } as any;

      expect(isSuccessfulPayment(event)).toBe(true);
    });

    it('should identify subscription_payment_succeeded as successful payment', () => {
      const event = {
        alert_name: 'subscription_payment_succeeded',
        subscription_payment_id: '12345',
        email: 'test@example.com',
        p_signature: 'abc123'
      } as any;

      expect(isSuccessfulPayment(event)).toBe(true);
    });

    it('should not identify other events as successful payments', () => {
      const event = {
        alert_name: 'subscription_cancelled',
        subscription_id: '12345',
        email: 'test@example.com',
        p_signature: 'abc123'
      } as any;

      expect(isSuccessfulPayment(event)).toBe(false);
    });
  });

  describe('isWebhookTimestampValid', () => {
    it('should accept recent timestamps', () => {
      const recentTime = new Date(Date.now() - 60000).toISOString(); // 1 minute ago
      expect(isWebhookTimestampValid(recentTime, 5)).toBe(true);
    });

    it('should reject old timestamps', () => {
      const oldTime = new Date(Date.now() - 600000).toISOString(); // 10 minutes ago
      expect(isWebhookTimestampValid(oldTime, 5)).toBe(false);
    });

    it('should handle invalid timestamp formats', () => {
      expect(isWebhookTimestampValid('invalid-timestamp')).toBe(false);
    });

    it('should handle custom tolerance', () => {
      const oldTime = new Date(Date.now() - 600000).toISOString(); // 10 minutes ago
      expect(isWebhookTimestampValid(oldTime, 15)).toBe(true);
    });
  });

  describe('extractTransactionId', () => {
    it('should extract checkout_id when available', () => {
      const event = {
        checkout_id: '12345',
        order_id: '67890',
        alert_id: 'abcdef'
      } as any;

      expect(extractTransactionId(event)).toBe('12345');
    });

    it('should fall back to order_id when checkout_id not available', () => {
      const event = {
        order_id: '67890',
        alert_id: 'abcdef'
      } as any;

      expect(extractTransactionId(event)).toBe('67890');
    });

    it('should fall back to alert_id when others not available', () => {
      const event = {
        alert_id: 'abcdef'
      } as any;

      expect(extractTransactionId(event)).toBe('abcdef');
    });

    it('should return null when no transaction ID available', () => {
      const event = {} as any;
      expect(extractTransactionId(event)).toBe(null);
    });
  });

  describe('verifyPaddleWebhook', () => {
    // Note: This is a simplified test. In a real implementation,
    // you would need to mock the crypto functions properly
    it('should handle missing signature', () => {
      const payload = 'alert_name=test';
      const signature = '';
      
      // Should fail when no signature provided
      expect(verifyPaddleWebhook(payload, signature)).toBe(false);
    });

    it('should handle missing p_signature in payload', () => {
      const payload = 'alert_name=test';
      const signature = 'some-signature';
      
      // Should fail when no p_signature in payload
      expect(verifyPaddleWebhook(payload, signature)).toBe(false);
    });

    it('should not throw errors with invalid input', () => {
      expect(() => verifyPaddleWebhook('', '', '')).not.toThrow();
      expect(() => verifyPaddleWebhook('invalid', 'signature', 'key')).not.toThrow();
    });
  });
});