/*
Warnings:

- Added the required column `companionId` to the `Message` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Message" ADD COLUMN "companionId" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "Message_companionId_idx" ON "Message" ("companionId");

-- AddForeignKey
ALTER TABLE "Message"
ADD CONSTRAINT "Message_companionId_fkey" FOREIGN KEY ("companionId") REFERENCES "Companion" ("id") ON DELETE CASCADE ON UPDATE CASCADE;