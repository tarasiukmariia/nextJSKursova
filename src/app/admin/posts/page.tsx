import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminPosts() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Пости</h1>
        <Link href="/admin/posts/new" className="px-3 py-1 border rounded">Новий</Link>
      </div>
      {posts.map((p) => (
        <div key={p.id} className="p-4 border rounded flex items-center justify-between">
          <div>
            <div className="font-medium">{p.title}</div>
            <div className="opacity-70 text-sm">{p.slug} · {p.published ? "опубліковано" : "чернетка"}</div>
          </div>
          <Link href={`/admin/posts/${p.id}/edit`} className="px-3 py-1 border rounded">Редагувати</Link>
        </div>
      ))}
    </div>
  );
}
