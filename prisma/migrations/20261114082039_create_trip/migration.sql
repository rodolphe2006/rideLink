/*
  Warnings:

  - You are about to drop the `Comment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `File` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Organization` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `OrganizationMember` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Project` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Task` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `session` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `Comment` DROP FOREIGN KEY `Comment_taskId_fkey`;

-- DropForeignKey
ALTER TABLE `Comment` DROP FOREIGN KEY `Comment_writtenById_fkey`;

-- DropForeignKey
ALTER TABLE `File` DROP FOREIGN KEY `File_projectId_fkey`;

-- DropForeignKey
ALTER TABLE `File` DROP FOREIGN KEY `File_uploadedById_fkey`;

-- DropForeignKey
ALTER TABLE `Organization` DROP FOREIGN KEY `Organization_creatorId_fkey`;

-- DropForeignKey
ALTER TABLE `OrganizationMember` DROP FOREIGN KEY `OrganizationMember_organizationId_fkey`;

-- DropForeignKey
ALTER TABLE `OrganizationMember` DROP FOREIGN KEY `OrganizationMember_userId_fkey`;

-- DropForeignKey
ALTER TABLE `Project` DROP FOREIGN KEY `Project_createdById_fkey`;

-- DropForeignKey
ALTER TABLE `Project` DROP FOREIGN KEY `Project_organizationId_fkey`;

-- DropForeignKey
ALTER TABLE `Project` DROP FOREIGN KEY `Project_projectManagerId_fkey`;

-- DropForeignKey
ALTER TABLE `Task` DROP FOREIGN KEY `Task_assignedToId_fkey`;

-- DropForeignKey
ALTER TABLE `Task` DROP FOREIGN KEY `Task_projectId_fkey`;

-- DropForeignKey
ALTER TABLE `Task` DROP FOREIGN KEY `Task_userId_fkey`;

-- DropForeignKey
ALTER TABLE `session` DROP FOREIGN KEY `session_userId_fkey`;

-- DropTable
DROP TABLE `Comment`;

-- DropTable
DROP TABLE `File`;

-- DropTable
DROP TABLE `Organization`;

-- DropTable
DROP TABLE `OrganizationMember`;

-- DropTable
DROP TABLE `Project`;

-- DropTable
DROP TABLE `Task`;

-- DropTable
DROP TABLE `User`;

-- DropTable
DROP TABLE `session`;

-- CreateTable
CREATE TABLE `Trip` (
    `id` VARCHAR(191) NOT NULL,
    `from` VARCHAR(100) NOT NULL,
    `to` VARCHAR(100) NOT NULL,
    `destinationCountry` VARCHAR(100) NOT NULL,
    `departureDate` DATETIME(3) NOT NULL,
    `estimatedDuration` INTEGER NOT NULL,
    `fare` DECIMAL(65, 30) NOT NULL,
    `displayCurrency` ENUM('USD', 'UGX', 'EUR') NOT NULL,
    `status` ENUM('AVAILABLE', 'FULL', 'CANCELLED') NOT NULL,
    `availableSeats` INTEGER NOT NULL,
    `totalSeats` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
