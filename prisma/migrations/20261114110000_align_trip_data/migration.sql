ALTER TABLE `Trip`
    MODIFY `displayCurrency` ENUM('USD', 'UGX', 'EUR', 'KES', 'RWF') NOT NULL,
    DROP INDEX `Trip_image_key`;
