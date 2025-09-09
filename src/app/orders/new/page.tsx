// src/app/orders/new/page.tsx
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import OrderFormClient from "./OrderFormClient";

export default async function NewOrderPage({ searchParams }: { searchParams: { offeringId?: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login"); // потрібен вхід (за вашою політикою після входу перекине на головну)

  // тягнемо активні пропозиції з нашого публічного API
  const res = await fetch(`${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/offerings`, { cache: "no-store" });
  const offerings = await res.json();

  return (
    <OrderFormClient
      offerings={offerings}
      initialOfferingId={searchParams.offeringId ?? ""}
    />
  );
}
