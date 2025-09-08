import Link from "next/link";
export default function AdminHome() {
return (
<div className="space-y-3">
<h1 className="text-2xl font-semibold">Адмін-панель</h1>
<ul className="list-disc pl-5">
<li><Link href="/admin/posts">Пости</Link></li>
<li><Link href="/admin/offerings">Послуги/Товари</Link></li>
<li><Link href="/admin/orders">Замовлення</Link></li>
</ul>
</div>
);
}