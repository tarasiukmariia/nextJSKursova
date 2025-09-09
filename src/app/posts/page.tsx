/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function PostsList() {
  const [posts, session] = await Promise.all([
    prisma.post.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } }),
    getServerSession(authOptions),
  ]);
  const isAdmin = (session?.user as any)?.role === "ADMIN";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Пости</h1>
        {isAdmin && (
          <Link href="/admin/posts/new" className="px-3 py-1 border rounded">
            + Створити пост
          </Link>
        )}
      </div>

      {posts.map(p => (
        <div key={p.id} className="p-4 border rounded">
          <div className="flex items-center justify-between">
            <Link href={`/posts/${p.slug}`} className="font-medium text-lg">{p.title}</Link>
            {isAdmin && <Link href={`/admin/posts/${p.id}/edit`} className="text-sm opacity-70">Редагувати</Link>}
          </div>
        </div>
      ))}
    </div>
  );
}
