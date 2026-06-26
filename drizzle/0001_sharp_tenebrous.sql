CREATE TABLE `examRecords` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`examId` varchar(64) NOT NULL,
	`examName` varchar(255) NOT NULL,
	`totalScore` int NOT NULL,
	`maxScore` int NOT NULL DEFAULT 100,
	`answers` text NOT NULL,
	`scoreDetails` text NOT NULL,
	`timeSpent` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `examRecords_id` PRIMARY KEY(`id`)
);
