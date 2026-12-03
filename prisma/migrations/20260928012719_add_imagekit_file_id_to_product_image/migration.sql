-- AlterTable
ALTER TABLE "ProductImage" ADD COLUMN     "imageKitFileId" TEXT;

-- CreateIndex
CREATE INDEX "ProductImage_imageKitFileId_idx" ON "ProductImage"("imageKitFileId");
