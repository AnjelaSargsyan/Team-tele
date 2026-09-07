import React, { useState } from 'react';

export default function Devices() {
  const items = [
    { id: 1, title: '«X» ֆլագմանային սմարթֆոն', price: '450 000 ֏', priceValue: 450000, credit: '12 500 դրամ/ամիս-ից սկսած' },
    { id: 2, title: 'Y մոդելի սմարթֆոն', price: '210 000 ֏', priceValue: 210000, credit: '5 800 դրամ/ամիս-ից սկսած' },
    { id: 3, title: 'Pro 11 պլանշետ', price: '320 000 ֏', priceValue: 320000, credit: 'от 8 900 դրամ/ամիս-ից սկսած' },
  ];

  const [cart, setCart] = useState([]);
  const [bumpId, setBumpId] = useState(null);
  const [page, setPage] = useState('shop'); // 'shop' | 'cart'

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });

    setBumpId(item.id);
    setTimeout(() => setBumpId(null), 220);
  }

  function changeQty(id, delta) {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.priceValue * i.qty, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 relative">
      <style>{`
        @keyframes bump {
          0% { transform: scale(1); }
          40% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        .cart-bump { animation: bump 0.22s ease; }
      `}</style>

      <div className="flex items-center justify-between mb-8">
        <h1
          className="text-3xl font-bold text-[#004B6E] cursor-pointer"
          onClick={() => setPage('shop')}
        >
          Գաջեթների առցանց խանութ
        </h1>

        {/* Cart indicator — opens cart page */}
        <button
          onClick={() => setPage('cart')}
          className="relative flex items-center gap-2 bg-white border rounded-xl px-4 py-2 shadow-sm hover:shadow-md transition"
        >
          <span className="text-xl">🛒</span>
          <div className="text-sm text-left">
            <p className="font-bold text-slate-800 leading-none">
              {totalItems} ապրանք
            </p>
            <p className="text-xs text-gray-500 leading-tight">
              {totalPrice.toLocaleString('hy-AM')} ֏
            </p>
          </div>
        </button>
      </div>

      {page === 'shop' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div
                className={`w-full h-48 bg-gray-200 rounded-xl mb-4 flex items-center justify-center text-gray-400 ${
                  bumpId === item.id ? 'cart-bump' : ''
                }`}
              ></div>
              <div>
                <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                <p className="text-xs text-emerald-600 font-semibold mb-4">
                  Մասնաժամկետ վճարման պլան 0% - 0% - 0%
                </p>
              </div>
              <div className="border-t pt-3 flex justify-between items-center">
                <div>
                  <p className="text-lg font-black text-slate-900">{item.price}</p>
                  <p className="text-xs text-gray-500">{item.credit}</p>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-[#FF4B4B] text-white text-xs px-4 py-2 rounded-lg font-bold hover:bg-[#e63e3e] transition active:scale-95"
                >
                  Գնել
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-2xl">
          <button
            onClick={() => setPage('shop')}
            className="text-sm text-[#004B6E] font-semibold mb-6 flex items-center gap-1 hover:underline"
          >
            ← Վերադառնալ խանութ
          </button>

          <h2 className="text-2xl font-bold text-slate-800 mb-6">Զամբյուղ</h2>

          {cart.length === 0 ? (
            <div className="bg-white border rounded-2xl p-10 text-center text-gray-400">
              Զամբյուղը դատարկ է
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border rounded-2xl p-4 shadow-sm flex items-center gap-4"
                >
                  <div className="w-20 h-20 bg-gray-200 rounded-xl flex-shrink-0"></div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-800 mb-1 truncate">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">{item.price}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => changeQty(item.id, -1)}
                      className="w-7 h-7 rounded-lg border text-slate-700 font-bold hover:bg-gray-100"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold">{item.qty}</span>
                    <button
                      onClick={() => changeQty(item.id, 1)}
                      className="w-7 h-7 rounded-lg border text-slate-700 font-bold hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  <p className="w-28 text-right font-black text-slate-900">
                    {(item.priceValue * item.qty).toLocaleString('hy-AM')} ֏
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 text-lg font-bold px-1"
                    aria-label="Հեռացնել"
                  >
                    ×
                  </button>
                </div>
              ))}

              <div className="bg-white border rounded-2xl p-5 flex justify-between items-center mt-2">
                <span className="text-gray-500 font-semibold">Ընդամենը</span>
                <span className="text-2xl font-black text-slate-900">
                  {totalPrice.toLocaleString('hy-AM')} ֏
                </span>
              </div>

              <button className="bg-[#FF4B4B] text-white font-bold py-3 rounded-xl mt-2 hover:bg-[#e63e3e] transition">
                Անցնել վճարման
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}