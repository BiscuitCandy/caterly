/*
  Warnings:

  - The `status` column on the `QuoteRequest` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "Status" AS ENUM ('PENDING', 'RESPONDED', 'CLOSED');

-- AlterTable
ALTER TABLE "QuoteRequest" DROP COLUMN "status",
ADD COLUMN     "status" "Status" NOT NULL DEFAULT 'PENDING';

-- DropEnum
DROP TYPE "QuoteStatus";

-- CreateTable
CREATE TABLE "VendorRequest" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "contactName" TEXT NOT NULL,
    "contactNo" TEXT NOT NULL,
    "contactEmail" TEXT NOT NULL,
    "vendorType" TEXT NOT NULL,
    "cuisines" TEXT NOT NULL,
    "dailyCapacity" INTEGER,
    "eventCapacity" INTEGER,
    "hasFssai" BOOLEAN NOT NULL DEFAULT false,
    "hasDeliverySupport" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VendorRequest_pkey" PRIMARY KEY ("id")
);
