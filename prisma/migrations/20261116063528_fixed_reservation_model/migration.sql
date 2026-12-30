/*
  Warnings:

  - Added the required column `createdby` to the `Reservation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Reservation` ADD COLUMN `createdby` VARCHAR(191) NOT NULL;
