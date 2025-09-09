/* eslint-disable @typescript-eslint/no-explicit-any */
import "./globals.css";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const metadata = { title: "Блог косметолога" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;

  return (
    <html lang="uk" className="no-touch" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-gray-900">
        <nav className="border-b">
          <div className="container mx-auto p-4 flex flex-wrap items-center gap-3">
            <Link href="/" className="font-semibold">Блог косметолога</Link>
            <Link href="/posts">Пости</Link>
            <Link href="/services">Послуги/Товари</Link>
            {session && <Link href="/profile/orders" className="ml-auto">Мої замовлення</Link>}
            {role === "ADMIN" && (
              <>
                <Link href="/admin" className="px-3 py-1 border rounded">Адмін</Link>
                <Link href="/admin/posts/new" className="px-3 py-1 border rounded">+ Пост</Link>
                <Link href="/admin/offerings/new" className="px-3 py-1 border rounded">+ Пропозиція</Link>
              </>
            )}
            {!session ? (
              <>
                <Link href="/login" className="px-3 py-1 border rounded">Увійти</Link>
                <Link href="/register" className="px-3 py-1 border rounded">Реєстрація</Link>
              </>
            ) : (
              <form action="/api/auth/signout" method="post">
                <button className="px-3 py-1 border rounded">Вийти</button>
              </form>
            )}
          </div>
        </nav>
        <main className="container mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
