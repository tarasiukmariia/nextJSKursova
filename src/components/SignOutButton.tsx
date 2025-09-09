"use client";
import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      className="px-3 py-1 border rounded"
      onClick={() => signOut({ callbackUrl: "/" })} // ✅ після виходу → на головну
    >
      Вийти
    </button>
  );
}
