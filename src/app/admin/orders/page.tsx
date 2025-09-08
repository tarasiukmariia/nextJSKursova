/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function AdminOrders() {
  const { data: orders, mutate } = useSWR("/api/admin/orders", fetcher);

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/admin/orders/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    mutate();
  }

  if (!orders) return <div>Завантаження…</div>;

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Замовлення</h1>
      {orders.map((o: any) => (
        <div key={o.id} className="p-4 border rounded">
          <div className="font-medium">{o.offering.title} — {o.user.email}</div>
          <div className="text-sm opacity-70">к-сть: {o.quantity} · статус: {o.status} · створено: {new Date(o.createdAt).toLocaleString()}</div>
          <div className="flex gap-2 mt-2">
            {["PENDING","APPROVED","REJECTED","COMPLETED"].map(s => (
              <button key={s} onClick={()=>updateStatus(o.id,s)} className="px-3 py-1 border rounded">{s}</button>
            ))}
          </div>
          {o.note && <div className="mt-2 text-sm">Коментар: {o.note}</div>}
        </div>
      ))}
    </div>
  );
}
