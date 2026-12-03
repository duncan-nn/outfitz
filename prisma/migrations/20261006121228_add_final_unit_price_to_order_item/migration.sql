/*
  Warnings:

  - Added the required column `finalUnitPrice` to the `OrderItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "finalUnitPrice" DECIMAL(12,2) NOT NULL;
