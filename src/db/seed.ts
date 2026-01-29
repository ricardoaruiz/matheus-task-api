import "dotenv/config";
import { drizzle } from "drizzle-orm/libsql";
import { tasksTable } from "./schema";

const db = drizzle(process.env.DB_FILE_NAME!);

async function main() {
  await db.delete(tasksTable);

  for (let i = 1; i <= 10; i++) {
    const result = await db.insert(tasksTable).values({
      title: `Task ${i}`,
      description: `This is the description for task ${i}`,
      completed: i % 2 === 0 ? 1 : 0,
    });

    console.log("Inserted task:", result);
  }
}

main();
