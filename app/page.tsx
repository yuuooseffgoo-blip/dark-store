"use client";
import React, { useState, useEffect } from "react";

export default function StoreFront() {
  const [products, setProducts] = useState<any[]>([]);
  const [cat, setCat] = useState("الكل");
  const [cart, setCart] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [taps, setTaps] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const def = [
      { id: 1, name: "DARK Essential Hoodie", price: 850, size: "L / XL", cat: "هوديز", img: "" },
      { id: 2, name: "DARK Oversized Tee", price: 450, size: "M / L / XL", cat: "تيشيرتات", img: "" },
      { id: 3, name: "DARK Cargo Pants", price: 950, size: "32 / 34", cat: "بناطيل", img: "" }
    ];
    const saved = localStorage.getItem("dark_v15");
    if (saved) setProducts(JSON.parse(saved));
    else { setProducts(def); localStorage.setItem("dark_v15", JSON.stringify(def)); }
  }, []);

  const handleLogoTap = () => {
    const next = taps + 1;
    setTaps(next);
    if (next >= 5) { setTaps(0); window.location.href = "/admin"; }
  };

  const filtered = cat === "الكل" ? products : products.filter(p => p.cat === cat);
  const add = (p: any) => { setCart([...cart, p]); setOpen(true); };
  const total = cart.reduce((s, i) => s + Number(i.price), 0);

  const order = (e: any) => {
    e.preventDefault();
    const old = JSON.parse(localStorage.getItem("dark_ord") || "[]");
    localStorage.setItem("dark_ord", JSON.stringify([{ id: Date.now(), name, phone, address, total, items: cart.map(c => c.name).join(", ") }, ...old]));
    setCart([]); setName(""); setPhone(""); setAddress(""); setOpen(false);
    alert("تم إرسال طلبك بنجاح!");
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col justify-between" dir="rtl">
      <div>
        <header className="flex justify-between items-center p-5 border-b border-neutral-800">
          <h1 onClick={handleLogoTap} className="text-3xl font-black tracking-widest cursor-pointer select-none">DARK</h1>
          <button onClick={() => setOpen(true)} className="bg-white text-black font-bold px-4 py-2 rounded-full text-sm">السلة ({cart.length})</button>
        </header>
        <section className="text-center py-12 px-4 bg-neutral-900">
          <h2 className="text-4xl font-extrabold mb-2">أسلوب الشارع الفاخر</h2>
          <p className="text-neutral-400 text-sm">تشكيلة DARK الجديدة — الدفع عند الاستلام</p>
        </section>

        <div className="max-w-5xl mx-auto px-6 pt-8 flex flex-wrap justify-center gap-3">
          {("الكل,هوديز,تيشيرتات,بناطيل").split(",").map(c => (
            <button key={c} onClick={() => setCat(c)} className={`px-5 py-2 rounded-full text-sm font-bold transition ${cat === c ? "bg-emerald-500 text-black" : "bg-neutral-900 text-neutral-300 border border-neutral-800"}`}>
              {c}
            </button>
          ))}
        </div>

        <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.id} className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
              {p.img ? (
                <img src={p.img} alt={p.name} className="w-full h-72 object-cover" />
              ) : (
                <div className="w-full h-72 bg-gradient-to-b from-neutral-800 to-neutral-950 flex flex-col items-center justify-center border-b border-neutral-800">
                  <span className="text-4xl font-black tracking-widest text-white">DARK</span>
                  <span className="text-xs text-emerald-400 mt-2">{p.name}</span>
                </div>
              )}
              <div className="p-4">
                <span className="text-[10px] bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded">{p.cat}</span>
                <div className="flex justify-between font-bold mt-2 mb-1"><span>{p.name}</span><span className="text-emerald-400">{p.price} ج.م</span></div>
                <p className="text-xs text-neutral-400 mb-3">المقاسات: {p.size}</p>
                <button onClick={() => add(p)} className="w-full bg-white text-black font-bold py-2.5 rounded-lg">أضف للسلة</button>
              </div>
            </div>
          ))}
        </main>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/80 flex justify-end z-50">
          <div className="w-full max-w-md bg-neutral-900 p-6 h-full overflow-y-auto">
            <div className="flex justify-between border-b border-neutral-800 pb-3 mb-4">
              <h3 className="font-bold text-lg">سلة المشتريات ({total} ج.م)</h3>
              <button onClick={() => setOpen(false)} className="text-2xl">&times;</button>
            </div>
            {cart.map((c, i) => <div key={i} className="flex justify-between bg-neutral-950 p-2 rounded mb-2 text-sm"><span>{c.name}</span><span>{c.price} ج.م</span></div>)}
            {cart.length > 0 && (
              <form onSubmit={order} className="space-y-3 mt-4">
                <input placeholder="الاسم" value={name} onChange={e => setName(e.target.value)} className="w-full bg-neutral-950 border border-neutral-700 p-2.5 rounded text-sm" required />
                <input placeholder="الموبايل" value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-neutral-950 border border-neutral-700 p-2.5 rounded text-sm" required />
                <input placeholder="العنوان" value={address} onChange={e => setAddress(e.target.value)} className="w-full bg-neutral-950 border border-neutral-700 p-2.5 rounded text-sm" required />
                <button type="submit" className="w-full bg-emerald-500 text-black font-bold py-3 rounded-lg">تأكيد الطلب</button>
              </form>
            )}
          </div>
        </div>
      )}

      <footer className="bg-neutral-900 border-t border-neutral-800 p-6 mt-12 text-center space-y-3">
        <p className="font-bold">DARK BRAND — تواصل معنا</p>
        <div className="flex justify-center gap-3 text-xs">
          <a href="https://wa.me" target="_blank" className="bg-emerald-600 px-4 py-2 rounded">واتساب</a>
          <a href="https://instagram.com" target="_blank" className="bg-neutral-800 px-4 py-2 rounded">إنستجرام</a>
        </div>
        <p className="text-xs text-neutral-500 pt-3 border-t border-neutral-800/60">
          تم التصميم والتطوير بواسطة: <span className="text-emerald-400 font-bold">Youssef JOKES</span>
        </p>
      </footer>
    </div>
  );
}
