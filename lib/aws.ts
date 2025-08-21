import { S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { GetObjectCommand } from '@aws-sdk/client-s3';

// Initialize S3 client
const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

export interface PresignedUrlOptions {
  bucket: string;
  key: string;
  expiresIn?: number; // seconds, default 900 (15 minutes)
}

/**
 * Generate a presigned URL for downloading a file from S3
 */
export async function generatePresignedUrl({
  bucket,
  key,
  expiresIn = 900, // 15 minutes default
}: PresignedUrlOptions): Promise<string> {
  try {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    });

    const presignedUrl = await getSignedUrl(s3Client, command, {
      expiresIn,
    });

    return presignedUrl;
  } catch (error) {
    console.error('Error generating presigned URL:', error);
    throw new Error('Failed to generate download link');
  }
}

/**
 * Generate presigned URL specifically for the ebook
 */
export async function generateEbookDownloadUrl(transactionId: string): Promise<string> {
  const bucket = process.env.S3_BUCKET;
  if (!bucket) {
    throw new Error('S3_BUCKET environment variable not set');
  }

  // Use the actual filename of your uploaded ebook
  const key = 'ebooks/relationship_reset_toolkit.pdf';
  
  try {
    const url = await generatePresignedUrl({
      bucket,
      key,
      expiresIn: 900, // 15 minutes
    });

    console.log(`Generated presigned URL for transaction ${transactionId}:`, {
      bucket,
      key,
      expiresIn: 900,
      urlLength: url.length,
    });

    return url;
  } catch (error) {
    console.error(`Failed to generate ebook download URL for transaction ${transactionId}:`, error);
    throw error;
  }
}

/**
 * Validate that required AWS environment variables are set
 */
export function validateAWSConfig(): void {
  const required = [
    'AWS_ACCESS_KEY_ID',
    'AWS_SECRET_ACCESS_KEY',
    'AWS_REGION',
    'S3_BUCKET',
  ];

  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required AWS environment variables: ${missing.join(', ')}`);
  }
}

/**
 * Test S3 connectivity (useful for debugging)
 */
export async function testS3Connection(): Promise<boolean> {
  try {
    validateAWSConfig();
    
    // Try to generate a presigned URL as a connectivity test
    const testUrl = await generatePresignedUrl({
      bucket: process.env.S3_BUCKET!,
      key: 'ebooks/relationship_reset_toolkit.pdf',
      expiresIn: 60, // 1 minute for test
    });

    return !!testUrl;
  } catch (error) {
    console.error('S3 connectivity test failed:', error);
    return false;
  }
}