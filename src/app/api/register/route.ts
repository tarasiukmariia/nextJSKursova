import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";


export async function POST(req: Request) {
const { name, email, password } = await req.json();
if (!email || !password) return NextResponse.json({ error: "Email and password required" }, { status: 400 });
const exists = await prisma.user.findUnique({ where: { email } });
if (exists) return NextResponse.json({ error: "Email already used" }, { status: 400 });
const passwordHash = bcrypt.hashSync(password, 10);
const user = await prisma.user.create({ data: { name, email, passwordHash, role: "USER" } });
return NextResponse.json({ id: user.id, email: user.email });
}