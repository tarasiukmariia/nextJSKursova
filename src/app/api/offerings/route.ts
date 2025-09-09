import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.offering.findMany({
    where: { active: true },
    select: { id: true, title: true, price: true, type: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(items);
}
