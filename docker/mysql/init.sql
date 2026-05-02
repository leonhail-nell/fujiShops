-- Ensures the database has the right charset/collation regardless of how
-- the MYSQL_DATABASE env was created. Re-runnable.
ALTER DATABASE `fujishops`
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

-- Make sure the app user can manage the DB (covers privilege drift).
GRANT ALL PRIVILEGES ON `fujishops`.* TO 'fujishops'@'%';
FLUSH PRIVILEGES;
