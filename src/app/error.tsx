"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Что-то пошло не так</h2>
      <p className="text-gray-600 mb-4">
        Не удалось загрузить данные. Попробуйте ещё раз.
      </p>
      <button
        onClick={() => reset()}
        className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
      >
        Попробовать снова
      </button>
    </main>
  );
}
