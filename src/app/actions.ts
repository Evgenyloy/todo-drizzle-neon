"use server";

import { db } from "../db/index";
import { todo } from "../db/schema";
import { asc, count, eq, ilike, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

export async function getTodos() {
  return await db.select().from(todo).orderBy(todo.id);
}

const TodoSchema = z.object({
  text: z
    .string()
    .min(1, "Текст не может быть пустым")
    .max(500, "Слишком длинно"),
});

export async function addTodo(formData: FormData) {
  const parsed = TodoSchema.safeParse({ text: formData.get("text") });
  if (!parsed.success) {
    return;
  }
  await db.insert(todo).values({ text: parsed.data.text });
  revalidatePath("/");
  revalidatePath("/done");
}

export async function toggleTodo(id: number) {
  const current = await db.select().from(todo).where(eq(todo.id, id));
  if (current.length === 0) return;
  await db.update(todo).set({ done: !current[0].done }).where(eq(todo.id, id));
  revalidatePath("/");
}

export async function deleteTodo(id: number) {
  await db.delete(todo).where(eq(todo.id, id));
  revalidatePath("/");
}

export async function updateTodo(id: number, formData: FormData) {
  const text = formData.get("text") as string;
  if (!text) return;

  await db.update(todo).set({ text }).where(eq(todo.id, id));
  revalidatePath("/");
  revalidatePath("/done");
  redirect("/");
}

export async function getDoneCount(): Promise<number> {
  const [result] = await db
    .select({ value: count() })
    .from(todo)
    .where(eq(todo.done, true));
  return result?.value ?? 0;
}

export async function getDoneTodos() {
  return await db
    .select()
    .from(todo)
    .where(eq(todo.done, true))
    .orderBy(todo.id);
}

const PAGE_SIZE = 5;

export async function getTodosPaginated(page: number, query: string = "") {
  const where = query ? ilike(todo.text, `%${query}%`) : undefined;

  return await db
    .select()
    .from(todo)
    .where(where)
    .orderBy(asc(todo.id))
    .limit(PAGE_SIZE)
    .offset((page - 1) * PAGE_SIZE);
}

export async function getTodosCount(query: string = ""): Promise<number> {
  const where = query ? ilike(todo.text, `%${query}%`) : undefined;
  const [result] = await db.select({ value: count() }).from(todo).where(where);
  return result?.value ?? 0;
}
