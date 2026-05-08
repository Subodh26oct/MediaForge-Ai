-- CreateTable
CREATE TABLE "BackgroundRemoval" (
    "id" TEXT NOT NULL,
    "publicId" TEXT NOT NULL,
    "originalUrl" TEXT NOT NULL,
    "processedUrl" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BackgroundRemoval_pkey" PRIMARY KEY ("id")
);
