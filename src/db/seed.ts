import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { todo, users } from "./schema";
import bcrypt from "bcryptjs";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

async function seed() {
  console.log("Очищаю таблицы...");
  await db.delete(todo);
  await db.delete(users);

  console.log("Создаю демо-пользователя...");
  const passwordHash = await bcrypt.hash("password123", 10);
  const [user] = await db
    .insert(users)
    .values({
      email: "demo@example.com",
      name: "Demo User",
      passwordHash,
    })
    .returning();

  console.log("Добавляю задачи...");
  await db.insert(todo).values([
    { text: "Разобраться с Drizzle ORM", done: true, userId: user.id },
    { text: "Сделать страницу редактирования", done: true, userId: user.id },
    { text: "Добавить сидирование", done: false, userId: user.id },
    { text: "Пройти главу 14: Authentication", done: false, userId: user.id },
  ]);

  console.log("Готово. Демо-пользователь: demo@example.com / password123");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Ошибка сидирования:", err);
  process.exit(1);
});