import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    const blob = await put(`share-${Date.now()}-${file.name}`, file, {
      access: 'public',
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });

    // Instead of using a KV store, we can just encode the blob URL directly into the ID,
    // or return the blob URL. The easiest way without KV is to just pass the blob URL's
    // pathname as the ID, or a base64 encoded URL.
    // Let's pass the base64 encoded blob URL to avoid KV setup.
    const id = Buffer.from(blob.url).toString('base64url');

    return NextResponse.json({ id, url: blob.url });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 }
    );
  }
}
