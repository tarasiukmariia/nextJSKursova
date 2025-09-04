import { prisma } from "@/lib/prisma";
import Link from "next/link";
export default async function Services() {
const items = await prisma.offering.findMany({ where: { active: true }, orderBy: { createdAt: "desc" } });
return (
<div className="space-y-3">
<h1 className="text-2xl font-semibold">Послуги та товари</h1>
{items.map(i => (
<div key={i.id} className="p-4 border rounded">
<div className="flex justify-between items-center">
<div>
<div className="font-medium text-lg">{i.title}</div>
<div className="opacity-70 text-sm">{i.type} · {i.price.toString()}₴</div>
</div>
<Link href={`/orders/new?offeringId=${i.id}`} className="px-3 py-1 border rounded">Замовити</Link>
</div>
</div>
))}
</div>
);
}