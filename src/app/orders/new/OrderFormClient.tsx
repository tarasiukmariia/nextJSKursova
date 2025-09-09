/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Offering = { id: string; title: string; price: any; type: "SERVICE" | "PRODUCT" };

export default function OrderFormClient({
  offerings,
  initialOfferingId,
}: {
  offerings: Offering[];
  initialOfferingId?: string;
}) {
  const [offeringId, setOfferingId] = useState(
    initialOfferingId && offerings.some(o => o.id === initialOfferingId)
      ? initialOfferingId
      : offerings[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [note, setNote] = useState("");
  const router = useRouter();

  const selected = useMemo(
    () => offerings.find(o => o.id === offeringId),
    [offerings, offeringId]
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!offeringId) { alert("Оберіть послугу або товар"); return; }

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ offeringId, quantity, note }),
    });

    if (res.ok) {
      router.push("/profile/orders");
      return;
    }

    // Показуємо детальну помилку з API
    let msg = "Помилка створення замовлення";
    try {
      const data = await res.json();
      if (data?.error) msg = typeof data.error === "string" ? data.error : JSON.stringify(data.error);
    } catch {}
    alert(msg);
  }

  return (
    <form onSubmit={submit} className="max-w-md space-y-3">
      <h1 className="text-2xl font-semibold">Створити замовлення</h1>

      <select
        className="w-full border p-2 rounded"
        value={offeringId}
        onChange={e => setOfferingId(e.target.value)}
      >
        {offerings.map(o => (
          <option key={o.id} value={o.id}>{o.title}</option>
        ))}
      </select>

      {selected && (
        <div className="text-sm opacity-70">
          {selected.type} · {selected.price?.toString?.() ?? selected.price}₴
        </div>
      )}

      <input
        className="w-full border p-2 rounded"
        type="number"
        min={1}
        step={1}
        value={quantity}
        onChange={e => setQuantity(parseInt(e.target.value || "1", 10))}
      />

      <textarea
        className="w-full border p-2 rounded"
        placeholder="Коментар (опційно)"
        value={note}
        onChange={e => setNote(e.target.value)}
      />

      <button className="px-4 py-2 border rounded">Замовити</button>
    </form>
  );
}
