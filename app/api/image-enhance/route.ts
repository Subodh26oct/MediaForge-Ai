import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  [key: string]: any;
}

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload original image to Cloudinary
    const result = await new Promise<CloudinaryUploadResult>(
      (resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: "MediaForge_cloudinary/enhanced-images",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result as CloudinaryUploadResult);
          }
        );
        uploadStream.end(buffer);
      }
    );

    const publicId = result.public_id;

    // Build the enhanced URL using Cloudinary AI enhancement
    const enhancedUrl = cloudinary.url(publicId, {
      transformation: [{ effect: "gen_restore" }, { effect: "enhance" }], // Applies AI restoration and standard enhancement
      secure: true,
    });

    // Save record to NeonDB
    const record = await prisma.imageEnhancement.create({
      data: {
        publicId,
        originalUrl: result.secure_url,
        enhancedUrl: enhancedUrl,
        fileName: file.name,
      },
    });

    return NextResponse.json({
      id: record.id,
      publicId,
      originalUrl: result.secure_url,
      enhancedUrl,
    });
  } catch (error) {
    console.error("Image enhancement failed:", error);
    const message =
      error instanceof Error ? error.message : "Image enhancement failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
