import { int, sqliteTable, text, SQLiteBoolean } from "drizzle-orm/sqlite-core";

export const tasksTable = sqliteTable("tasks", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  description: text().notNull(),
  completed: int().notNull().default(0),
});
