import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminOfferings() {
  const items = await prisma.offering.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Послуги/Товари</h1>
        <Link href="/admin/offerings/new" className="px-3 py-1 border rounded">Нова пропозиція</Link>
      </div>
      {items.map((i) => (
        <div key={i.id} className="p-4 border rounded flex items-center justify-between">
          <div>
            <div className="font-medium">{i.title}</div>
            <div className="opacity-70 text-sm">{i.type} · {i.price.toString()}₴</div>
          </div>
          <Link href={`/admin/offerings/${i.id}/edit`} className="px-3 py-1 border rounded">Редагувати</Link>
        </div>
      ))}
    </div>
  );
}
