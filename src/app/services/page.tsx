/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Services() {
  const [items, session] = await Promise.all([
    prisma.offering.findMany({ where: { active: true }, orderBy: { createdAt: "desc" } }),
    getServerSession(authOptions),
  ]);
  const isAdmin = (session?.user as any)?.role === "ADMIN";
  const isLoggedIn = !!session?.user;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Послуги та товари</h1>
        {isAdmin && <Link href="/admin/offerings/new" className="px-3 py-1 border rounded">+ Додати пропозицію</Link>}
      </div>

      {items.map(i => (
        <div key={i.id} className="p-4 border rounded">
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <div>
              <div className="font-medium text-lg">{i.title}</div>
              <div className="opacity-70 text-sm">{i.type} · {i.price.toString()}₴</div>
            </div>

            <div className="flex gap-2">
              {/* кнопка для користувачів */}
              <Link href={`/orders/new?offeringId=${i.id}`} className="px-3 py-1 border rounded">
                  Замовити
              </Link>


              {/* швидке редагування для адміна */}
              {isAdmin && (
                <Link
                  href={`/admin/offerings/${i.id}/edit`}
                  className="px-3 py-1 border rounded"
                >
                  Редагувати
                </Link>
              )}
            </div>
          </div>

          {!isLoggedIn && (
            <div className="mt-2 text-sm opacity-70">
              Щоб оформити замовлення, <Link href="/login" className="underline">увійдіть</Link> або <Link href="/register" className="underline">зареєструйтесь</Link>.
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
