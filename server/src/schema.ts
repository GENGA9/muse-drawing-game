import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const drawingTasks = sqliteTable(
  "muse_drawing_game_tasks",
  {
    id: text("id").primaryKey(),
    kind: text("kind", { enum: ["guess", "pictures"] }).notNull(),
    roundId: text("round_id").notNull(),
    sequence: integer("sequence").notNull(),
    route: text("route", { enum: ["agent", "inference"] }).notNull(),
    status: text("status", { enum: ["waiting", "answered", "failed", "closed"] }).notNull(),
    attempt: integer("attempt").notNull(),
    strikes: integer("strikes").notNull(),
    picture: text("picture"),
    mime: text("mime"),
    words: text("words"),
    result: text("result"),
    problem: text("problem"),
    askedAt: integer("asked_at").notNull(),
    openedAt: integer("opened_at"),
    answeredAt: integer("answered_at"),
  },
  (table) => [uniqueIndex("muse_drawing_game_tasks_slot").on(table.roundId, table.kind, table.sequence)],
);

export const drawingRounds = sqliteTable(
  "muse_drawing_game_rounds",
  {
    id: text("id").primaryKey(),
    gameId: text("game_id").notNull(),
    position: integer("position").notNull(),
    drawer: text("drawer", { enum: ["user", "muse"] }).notNull(),
    word: text("word").notNull(),
    outcome: text("outcome", { enum: ["hit", "miss", "void"] }).notNull(),
    picture: text("picture"),
    pictureSize: integer("picture_size").notNull(),
    guesses: text("guesses").notNull(),
    calls: text("calls").notNull(),
    finishedAt: integer("finished_at").notNull(),
  },
  (table) => [
    uniqueIndex("muse_drawing_game_rounds_place").on(table.gameId, table.position),
    index("muse_drawing_game_rounds_finished").on(table.finishedAt),
  ],
);
