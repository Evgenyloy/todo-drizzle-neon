import { Inter } from "next/font/google";
import { logout } from "./actions";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Todo App",
  description: "Next.js + Drizzle + Neon",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <form action={logout}>
          <button
            type="submit"
            className="text-sm text-gray-500 hover:text-gray-900"
          >
            Выйти
          </button>
        </form>
        {children}
      </body>
    </html>
  );
}
