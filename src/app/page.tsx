/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Home() {
  const [posts, offerings, session] = await Promise.all([
    prisma.post.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.offering.findMany({ where: { active: true }, orderBy: { createdAt: "desc" }, take: 3 }),
    getServerSession(authOptions),
  ]);
  const isAdmin = (session?.user as any)?.role === "ADMIN";

  return (
    <div className="space-y-6">
      {isAdmin && (
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/posts/new" className="px-3 py-1 border rounded">+ Новий пост</Link>
          <Link href="/admin/offerings/new" className="px-3 py-1 border rounded">+ Нова пропозиція</Link>
          <Link href="/admin/orders" className="px-3 py-1 border rounded">Модерація замовлень</Link>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <section>
          <h2 className="text-xl font-semibold mb-2">Останні пости</h2>
          <ul className="space-y-2">
            {posts.map(p => (
              <li key={p.id} className="p-3 border rounded">
                <Link href={`/posts/${p.slug}`} className="font-medium">{p.title}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-2"><Link href="/posts" className="underline">Усі пости →</Link></div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Нові послуги/товари</h2>
          <ul className="space-y-2">
            {offerings.map(o => (
              <li key={o.id} className="p-3 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">{o.title}</div>
                  <div className="text-sm opacity-70">{o.price.toString()}₴</div>
                </div>
                <Link href={`/orders/new?offeringId=${o.id}`} className="px-3 py-1 border rounded">Замовити</Link>
              </li>
            ))}
          </ul>
          <div className="mt-2"><Link href="/services" className="underline">Увесь каталог →</Link></div>
        </section>
      </div>
    </div>
  );
}
