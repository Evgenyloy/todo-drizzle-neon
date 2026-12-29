"use server";

import { db } from "../db";
import { todo } from "../db/schema";
import { asc, count, eq, ilike, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUserId } from "../lib/session";
import { users } from "../db/schema";
import bcrypt from "bcryptjs";
import { createSession } from "../lib/session";
import { cookies } from "next/headers";

const PAGE_SIZE = 5;

async function requireUserId(): Promise<number> {
  const userId = await getCurrentUserId();
  if (!userId) {
    redirect("/login");
  }
  return userId;
}

export async function getTodosPaginated(page: number, query: string = "") {
  const userId = await requireUserId();
  const where = and(
    eq(todo.userId, userId),
    query ? ilike(todo.text, `%${query}%`) : undefined,
  );

  return await db
    .select()
    .from(todo)
    .where(where)
    .orderBy(asc(todo.id))
    .limit(PAGE_SIZE)
    .offset((page - 1) * PAGE_SIZE);
}

export async function getTodosCount(query: string = ""): Promise<number> {
  const userId = await requireUserId();
  const where = and(
    eq(todo.userId, userId),
    query ? ilike(todo.text, `%${query}%`) : undefined,
  );
  const [result] = await db.select({ value: count() }).from(todo).where(where);
  return result?.value ?? 0;
}

export async function getDoneCount(): Promise<number> {
  const userId = await requireUserId();
  const [result] = await db
    .select({ value: count() })
    .from(todo)
    .where(and(eq(todo.userId, userId), eq(todo.done, true)));
  return result?.value ?? 0;
}

export async function getDoneTodos() {
  const userId = await requireUserId();
  return await db
    .select()
    .from(todo)
    .where(and(eq(todo.userId, userId), eq(todo.done, true)))
    .orderBy(asc(todo.id));
}

export async function addTodo(formData: FormData) {
  const userId = await requireUserId();
  const text = formData.get("text") as string;
  if (!text) return;

  await db.insert(todo).values({ text, userId });
  revalidatePath("/");
  revalidatePath("/done");
}

export async function toggleTodo(id: number) {
  const userId = await requireUserId();
  const [current] = await db
    .select()
    .from(todo)
    .where(and(eq(todo.id, id), eq(todo.userId, userId)));

  if (!current) return;

  await db.update(todo).set({ done: !current.done }).where(eq(todo.id, id));
  revalidatePath("/");
  revalidatePath("/done");
}

export async function deleteTodo(id: number) {
  const userId = await requireUserId();
  await db.delete(todo).where(and(eq(todo.id, id), eq(todo.userId, userId)));
  revalidatePath("/");
  revalidatePath("/done");
}

export async function updateTodo(id: number, formData: FormData) {
  const userId = await requireUserId();
  const text = formData.get("text") as string;
  if (!text) return;

  await db
    .update(todo)
    .set({ text })
    .where(and(eq(todo.id, id), eq(todo.userId, userId)));
  revalidatePath("/");
  revalidatePath("/done");
  redirect("/");
}

export async function login(
  prevState: { error: string } | null,
  formData: FormData,
): Promise<{ error: string } | null> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Заполните все поля" };
  }

  const [user] = await db.select().from(users).where(eq(users.email, email));
  if (!user) {
    return { error: "Неверный email или пароль" };
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return { error: "Неверный email или пароль" };
  }

  await createSession(user.id);
  redirect("/");
}

export async function logout() {
  (await cookies()).delete("session");
  redirect("/login");
}
