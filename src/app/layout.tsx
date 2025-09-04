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
<html lang="uk">
<body className="min-h-screen bg-white text-gray-900">
<nav className="border-b">
<div className="container mx-auto p-4 flex items-center gap-4">
<Link href="/" className="font-semibold">Блог косметолога</Link>
<Link href="/posts">Пости</Link>
<Link href="/services">Послуги/Товари</Link>
{role === "ADMIN" && <Link href="/admin" className="ml-auto">Адмін</Link>}
<div className="ml-auto" />
{session ? (
<form action="/api/auth/signout" method="post">
<button className="px-3 py-1 border rounded">Вийти</button>
</form>
) : (
<>
<Link href="/login">Увійти</Link>
<Link href="/register" className="px-3 py-1 border rounded">Реєстрація</Link>
</>
)}
</div>
</nav>
<main className="container mx-auto p-4">{children}</main>
</body>
</html>
);
}