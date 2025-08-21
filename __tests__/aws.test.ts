import { generatePresignedUrl, validateAWSConfig } from '@/lib/aws';

// Mock AWS SDK
jest.mock('@aws-sdk/client-s3', () => ({
  S3Client: jest.fn().mockImplementation(() => ({})),
  GetObjectCommand: jest.fn().mockImplementation((params) => params),
}));

jest.mock('@aws-sdk/s3-request-presigner', () => ({
  getSignedUrl: jest.fn().mockImplementation(() => 
    Promise.resolve('https://test-bucket.s3.amazonaws.com/test-object?signature=abc123')
  ),
}));

describe('AWS S3 Integration', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = {
      ...originalEnv,
      AWS_ACCESS_KEY_ID: 'test-access-key',
      AWS_SECRET_ACCESS_KEY: 'test-secret-key',
      AWS_REGION: 'us-east-1',
      S3_BUCKET: 'test-bucket',
    };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  describe('generatePresignedUrl', () => {
    it('should generate a presigned URL with default expiration', async () => {
      const url = await generatePresignedUrl({
        bucket: 'test-bucket',
        key: 'test-file.pdf',
      });

      expect(url).toBe('https://test-bucket.s3.amazonaws.com/test-object?signature=abc123');
    });

    it('should generate a presigned URL with custom expiration', async () => {
      const url = await generatePresignedUrl({
        bucket: 'test-bucket',
        key: 'test-file.pdf',
        expiresIn: 3600, // 1 hour
      });

      expect(url).toBe('https://test-bucket.s3.amazonaws.com/test-object?signature=abc123');
    });

    it('should handle missing bucket parameter', async () => {
      await expect(generatePresignedUrl({
        bucket: '',
        key: 'test-file.pdf',
      })).rejects.toThrow();
    });

    it('should handle missing key parameter', async () => {
      await expect(generatePresignedUrl({
        bucket: 'test-bucket',
        key: '',
      })).rejects.toThrow();
    });
  });

  describe('validateAWSConfig', () => {
    it('should pass validation with all required env vars', () => {
      expect(() => validateAWSConfig()).not.toThrow();
    });

    it('should fail validation with missing AWS_ACCESS_KEY_ID', () => {
      delete process.env.AWS_ACCESS_KEY_ID;
      
      expect(() => validateAWSConfig()).toThrow('Missing required AWS environment variables: AWS_ACCESS_KEY_ID');
    });

    it('should fail validation with missing multiple env vars', () => {
      delete process.env.AWS_ACCESS_KEY_ID;
      delete process.env.AWS_SECRET_ACCESS_KEY;
      
      expect(() => validateAWSConfig()).toThrow('Missing required AWS environment variables: AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY');
    });

    it('should fail validation with missing S3_BUCKET', () => {
      delete process.env.S3_BUCKET;
      
      expect(() => validateAWSConfig()).toThrow('Missing required AWS environment variables: S3_BUCKET');
    });
  });
});

describe('AWS Error Handling', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('should handle S3 client errors gracefully', async () => {
    // Mock S3 client to throw an error
    jest.doMock('@aws-sdk/s3-request-presigner', () => ({
      getSignedUrl: jest.fn().mockImplementation(() => 
        Promise.reject(new Error('S3 connection failed'))
      ),
    }));

    const { generatePresignedUrl } = await import('@/lib/aws');

    await expect(generatePresignedUrl({
      bucket: 'test-bucket',
      key: 'test-file.pdf',
    })).rejects.toThrow('Failed to generate download link');
  });
});