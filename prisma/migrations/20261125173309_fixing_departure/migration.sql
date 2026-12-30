/*
  Warnings:

  - You are about to alter the column `departureTime` on the `Reservation` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(2))`.

*/
-- AlterTable
ALTER TABLE `Reservation` MODIFY `departureDate` VARCHAR(191) NOT NULL,
    MODIFY `departureTime` ENUM('SEVEN_PM', 'TEN_PM') NOT NULL;
