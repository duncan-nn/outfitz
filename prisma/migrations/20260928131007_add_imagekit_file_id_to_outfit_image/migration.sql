-- AlterTable
ALTER TABLE "OutfitImage" ADD COLUMN     "imageKitFileId" TEXT;

-- CreateIndex
CREATE INDEX "OutfitImage_imageKitFileId_idx" ON "OutfitImage"("imageKitFileId");
