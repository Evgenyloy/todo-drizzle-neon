import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { todo } from "./schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

async function seed() {
  console.log("Очищаю таблицу todo...");
  await db.delete(todo);

  console.log("Добавляю задачи...");
  await db.insert(todo).values([
    { text: "Разобраться с Drizzle ORM", done: true },
    { text: "Сделать страницу редактирования", done: true },
    { text: "Добавить сидирование", done: false },
    { text: "Пройти главу 7: Fetching Data", done: false },
    { text: "Задеплоить на Vercel", done: false },
  ]);

  console.log("Готово. Добавлено 5 задач.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Ошибка сидирования:", err);
  process.exit(1);
});
