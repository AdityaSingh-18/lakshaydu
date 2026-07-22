import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

export async function POST(req: Request) {
  try {
    // 1. Sabse pehle check karo ki .env load hua ya nahi
    if (!process.env.AWS_REGION || !process.env.AWS_BUCKET_NAME) {
      console.error("Missing AWS environment variables in .env file!");
      return NextResponse.json({ error: "Server Configuration Error" }, { status: 500 });
    }

    // 2. Client ko POST function ke andar initialize karo
    const s3Client = new S3Client({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // File ko Buffer me convert karna
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Unique file name
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const fileName = `campuses/${uniqueSuffix}-${file.name.replace(/\s+/g, '-')}`;

    // AWS S3 upload command
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: fileName,
      Body: buffer,
      ContentType: file.type,
    });

    // Send to AWS
    await s3Client.send(command);

    // CloudFront URL generate karna
    const cloudfrontUrl = process.env.CLOUDFRONT_URL;
    const imageUrl = `https://${cloudfrontUrl}/${fileName}`;

    return NextResponse.json({ success: true, url: imageUrl }, { status: 200 });

  } catch (error) {
    console.error("AWS Upload Error:", error);
    return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
  }
}