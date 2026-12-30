/*
  Warnings:

  - Added the required column `departureDate` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `departureTime` to the `Reservation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Reservation` ADD COLUMN `departureDate` DATETIME(3) NOT NULL,
    ADD COLUMN `departureTime` VARCHAR(191) NOT NULL;
