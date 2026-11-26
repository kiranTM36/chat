/*
  Warnings:

  - The primary key for the `message` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `conversationId` on the `message` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `message` table. All the data in the column will be lost.
  - You are about to drop the `conversation` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `conversationmember` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `mId` to the `Message` table without a default value. This is not possible if the table is not empty.
  - Added the required column `receiverId` to the `Message` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `conversationmember` DROP FOREIGN KEY `ConversationMember_ConversationId_fkey`;

-- DropForeignKey
ALTER TABLE `conversationmember` DROP FOREIGN KEY `ConversationMember_userId_fkey`;

-- DropForeignKey
ALTER TABLE `message` DROP FOREIGN KEY `Message_conversationId_fkey`;

-- DropIndex
DROP INDEX `Message_conversationId_fkey` ON `message`;

-- AlterTable
ALTER TABLE `message` DROP PRIMARY KEY,
    DROP COLUMN `conversationId`,
    DROP COLUMN `id`,
    ADD COLUMN `mId` INTEGER NOT NULL AUTO_INCREMENT,
    ADD COLUMN `receiverId` INTEGER NOT NULL,
    ADD PRIMARY KEY (`mId`);

-- DropTable
DROP TABLE `conversation`;

-- DropTable
DROP TABLE `conversationmember`;

-- AddForeignKey
ALTER TABLE `Message` ADD CONSTRAINT `Message_receiverId_fkey` FOREIGN KEY (`receiverId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
