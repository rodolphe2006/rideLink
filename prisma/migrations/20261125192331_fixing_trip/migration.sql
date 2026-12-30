/*
  Warnings:

  - You are about to drop the column `departureDate` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the `Seat` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[tripId,seatNumber,departureDate,departureTime]` on the table `Reservation` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `Reservation` DROP FOREIGN KEY `Reservation_seatId_fkey`;

-- DropForeignKey
ALTER TABLE `Reservation` DROP FOREIGN KEY `Reservation_tripId_fkey`;

-- DropForeignKey
ALTER TABLE `Seat` DROP FOREIGN KEY `Seat_tripId_fkey`;

-- DropIndex
DROP INDEX `Reservation_seatId_fkey` ON `Reservation`;

-- DropIndex
DROP INDEX `Reservation_tripId_seatNumber_key` ON `Reservation`;

-- AlterTable
ALTER TABLE `Trip` DROP COLUMN `departureDate`;

-- DropTable
DROP TABLE `Seat`;

-- CreateIndex
CREATE UNIQUE INDEX `Reservation_tripId_seatNumber_departureDate_departureTime_key` ON `Reservation`(`tripId`, `seatNumber`, `departureDate`, `departureTime`);


