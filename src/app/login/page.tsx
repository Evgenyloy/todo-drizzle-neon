import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "../../lib/session";
import { LoginForm } from "./LoginForm";

async function LoginContent() {
  const session = await getSession();
  if (session) {
    redirect("/");
  }

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Вход</h1>
      <LoginForm />
      <p className="mt-4 text-sm text-gray-500">
        Демо-доступ: demo@example.com / password123
      </p>
    </>
  );
}

export default function LoginPage() {
  return (
    <main className="p-8 max-w-xl mx-auto">
      <Suspense fallback={<p className="text-gray-500">Загрузка...</p>}>
        <LoginContent />
      </Suspense>
      <Link href="/" className="block mt-4 text-blue-500 hover:underline">
        ← На главную
      </Link>
    </main>
  );
}
