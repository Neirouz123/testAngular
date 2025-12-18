-- MySQL dump (compatible with XAMPP)
-- Import this file in phpMyAdmin or with `mysql -u root -p suggestions_db < mysql_dump.sql`

DROP DATABASE IF EXISTS `suggestions_db`;
CREATE DATABASE `suggestions_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `suggestion_db`;

-- ----------------------------
-- Table structure for `users`
-- ----------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `role` VARCHAR(50) NOT NULL DEFAULT 'user',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `status` TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------
-- Table structure for `tags`
-- ----------------------------
DROP TABLE IF EXISTS `tags`;
CREATE TABLE `tags` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `description` TEXT NULL,
  `color` VARCHAR(20) NULL,
  `status` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_tag_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------
-- Table structure for `suggestions`
-- ----------------------------
DROP TABLE IF EXISTS `suggestions`;
CREATE TABLE `suggestions` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT NULL,
  `category` VARCHAR(100) NULL,
  `date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `status` VARCHAR(50) NOT NULL DEFAULT 'open',
  `nbLikes` INT NOT NULL DEFAULT 0,
  `favorited` TINYINT(1) NOT NULL DEFAULT 0,
  `user_id` INT UNSIGNED NULL,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  CONSTRAINT `fk_suggestions_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------
-- Junction table for suggestions <> tags (many-to-many)
-- ----------------------------
DROP TABLE IF EXISTS `suggestion_tags`;
CREATE TABLE `suggestion_tags` (
  `suggestion_id` INT UNSIGNED NOT NULL,
  `tag_id` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`suggestion_id`,`tag_id`),
  KEY `idx_tag_id` (`tag_id`),
  CONSTRAINT `fk_sugg_tag_suggestion` FOREIGN KEY (`suggestion_id`) REFERENCES `suggestions` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_sugg_tag_tag` FOREIGN KEY (`tag_id`) REFERENCES `tags` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------
-- Sample data
-- ----------------------------
INSERT INTO `users` (`name`, `email`, `role`, `status`) VALUES
('Alice Example', 'alice@example.com', 'admin', 1),
('Bob Demo', 'bob@example.com', 'user', 1);

INSERT INTO `tags` (`name`, `description`, `color`, `status`) VALUES
('ui', 'User interface related', '#ffcc00', 1),
('backend', 'Server and API', '#00ccff', 1),
('bug', 'Reported bugs', '#ff3300', 1);

INSERT INTO `suggestions` (`title`, `description`, `category`, `status`, `nbLikes`, `favorited`, `user_id`) VALUES
('Improve homepage', 'Add clearer call-to-action and hero image', 'enhancement', 'open', 5, 0, 1),
('Fix login error', 'Users are unable to login with certain emails', 'bug', 'open', 12, 1, 2);

INSERT INTO `suggestion_tags` (`suggestion_id`, `tag_id`) VALUES
(1, 1),
(1, 2),
(2, 3);

-- ----------------------------
-- Done
-- ----------------------------
