CREATE TABLE IF NOT EXISTS `muse_drawing_game_tasks` (
  `id` text PRIMARY KEY NOT NULL,
  `kind` text NOT NULL,
  `round_id` text NOT NULL,
  `sequence` integer NOT NULL,
  `route` text NOT NULL,
  `status` text NOT NULL,
  `attempt` integer NOT NULL,
  `strikes` integer NOT NULL,
  `picture` text,
  `mime` text,
  `words` text,
  `result` text,
  `problem` text,
  `asked_at` integer NOT NULL,
  `opened_at` integer,
  `answered_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `muse_drawing_game_tasks_slot` ON `muse_drawing_game_tasks` (`round_id`, `kind`, `sequence`);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `muse_drawing_game_rounds` (
  `id` text PRIMARY KEY NOT NULL,
  `game_id` text NOT NULL,
  `position` integer NOT NULL,
  `drawer` text NOT NULL,
  `word` text NOT NULL,
  `outcome` text NOT NULL,
  `picture` text,
  `picture_size` integer NOT NULL,
  `guesses` text NOT NULL,
  `calls` text NOT NULL,
  `finished_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `muse_drawing_game_rounds_place` ON `muse_drawing_game_rounds` (`game_id`, `position`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `muse_drawing_game_rounds_finished` ON `muse_drawing_game_rounds` (`finished_at`);
