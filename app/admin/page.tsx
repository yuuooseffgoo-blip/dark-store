"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Admin() {
  const [ok, setOk] = useState(false);
  const [pass, setPass] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cat, setCat] = useState("هوديز");
  const [img, setImg] = useState("");

  useEffect(() => {
    setProducts(JSON.parse(localStorage.getItem("dark_v15") || "[]"));
    setOrders(JSON.parse(localStorage.getItem("dark_ord") || "[]"));
  }, []);

  if (!ok) return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6" dir="rtl">
      <div className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 w-full max-w-xs space-y-3">
        <h2 className="font-bold text-center">إدارة DARK</h2>
        <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="كلمة المرور" className="w-full bg-neutral-950 border border-neutral-700 p-2.5 rounded text-sm" />
        <button onClick={() => pass === "dark123" ? setOk(true) : alert("خطأ")} className="w-full bg-emerald-500 text-black font-bold py-2.5 rounded">دخول</button>
      </div>
    </div>
  );

  const addProd = (e: any) => {
    e.preventDefault();
    const up = [{ id: Date.now(), name, price: Number(price), size: "M / L / XL", cat, img }, ...products];
    setProducts(up); localStorage.setItem("dark_v15", JSON.stringify(up));
    setName(""); setPrice(""); setImg(""); alert("تم النشر!");
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center border-b border-neutral-800 pb-4">
          <h1 className="text-xl font-bold">لوحة تحكم DARK</h1>
          <Link href="/" className="bg-neutral-800 px-3 py-1.5 rounded text-sm">المتجر &larr;</Link>
        </div>
        <form onSubmit={addProd} className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 grid grid-cols-1 sm:grid-cols-5 gap-3">
          <input placeholder="اسم المنتج" value={name} onChange={e => setName(e.target.value)} className="bg-neutral-950 border border-neutral-700 p-2 rounded text-sm" required />
          <input type="number" placeholder="السعر" value={price} onChange={e => setPrice(e.target.value)} className="bg-neutral-950 border border-neutral-700 p-2 rounded text-sm" required />
          <select value={cat} onChange={e => setCat(e.target.value)} className="bg-neutral-950 border border-neutral-700 p-2 rounded text-sm">
            <option value="هوديز">هوديز</option>
            <option value="تيشيرتات">تيشيرتات</option>
            <option value="بناطيل">بناطيل</option>
          </select>
          <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if(f){ const r = new FileReader(); r.onload = () => setImg(String(r.result)); r.readAsDataURL(f); } }} className="bg-neutral-950 border border-neutral-700 p-2 rounded text-xs" />
          <button type="submit" className="bg-emerald-500 text-black font-bold py-2 rounded text-sm">+ إضافة</button>
        </form>
        <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-2">
          <h2 className="font-bold mb-2">المنتجات وتعديل الأسعار</h2>
          {products.map(p => (
            <div key={p.id} className="flex justify-between items-center bg-neutral-950 p-3 rounded text-sm">
              <span>{p.name} <span className="text-xs text-neutral-400">({p.cat})</span></span>
              <div className="flex gap-2 items-center">
                <input type="number" value={p.price} onChange={e => { const up = products.map(x => x.id === p.id ? { ...x, price: Number(e.target.value) } : x); setProducts(up); localStorage.setItem("dark_v15", JSON.stringify(up)); }} className="w-20 bg-neutral-900 border border-neutral-700 px-2 py-1 rounded text-emerald-400" />
                <button onClick={() => { const up = products.filter(x => x.id !== p.id); setProducts(up); localStorage.setItem("dark_v15", JSON.stringify(up)); }} className="text-red-400 text-xs">حذف</button>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-2">
          <h2 className="font-bold mb-2">الطلبات الواردة ({orders.length})</h2>
          {orders.map(o => (
            <div key={o.id} className="bg-neutral-950 p-3 rounded text-xs space-y-1">
              <div className="font-bold text-emerald-400">{o.name} - {o.phone} ({o.total} ج.م)</div>
              <div>العنوان: {o.address} | الطلب: {o.items}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
