/* eslint-disable @typescript-eslint/no-explicit-any */
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";


export default async function MyOrders() {
const session = await getServerSession(authOptions);
if (!session?.user) redirect("/login");
const orders = await prisma.order.findMany({ where: { userId: (session.user as any).id }, include: { offering: true }, orderBy: { createdAt: "desc" } });
return (
<div className="space-y-3">
<h1 className="text-2xl font-semibold">Мої замовлення</h1>
{orders.map(o => (
<div key={o.id} className="p-4 border rounded">
<div className="font-medium">{o.offering.title}</div>
<div className="text-sm opacity-70">к-сть: {o.quantity} · статус: {o.status}</div>
</div>
))}
</div>
);
}