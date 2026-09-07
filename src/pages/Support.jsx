import React from 'react';
import { auth, provider, db } from "./firebase-config";

import ChatButton from "./chatButton"; 


export default function Support() {
  return (
<<<<<<< HEAD
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-[#004B6E]">Հաճախորդների սպասարկում</h1>
        <p className="text-gray-600">Հարցեր ունե՞ք կամ դժվարությունների հանդիպո՞ւմ եք։ Կապ հաստատեք մեզ հետ՝ օգտվելով ձեզ հարմար եղանակից։</p>
        <div className="p-4 bg-white border rounded-xl shadow-sm space-y-2">
          <p className="font-bold text-slate-800">📞 Միասնական համար։</p>
          <p className="text-xl font-bold text-[#FF4B4B]">100 (Բջջային հեռախոսներից անվճար)</p>
=======
    <div className="w-full min-h-screen bg-[#01415f] flex items-center justify-center p-10">
      <div className="w-full max-w-3xl bg-white text-[#01415f] flex flex-col items-center gap-6 p-10 rounded-2xl shadow-2xl">
        
        {/* Header */}
        <h2 className="text-3xl font-bold text-center">
          Տեղափոխվե՛ք Team Ձեր համարով
        </h2>
        <p className="text-lg text-center max-w-xl leading-relaxed">
          Դարձե՛ք Team բաժանորդ, օգտվեք ցանցի առավելություններից՝ պահելով Ձեր բջջային հեռախոսի համարը:
        </p>

        {/* Form */}
        <div className="flex flex-col gap-4 w-full max-w-md">
          <input type="text" placeholder="Տեղափոխվող համար (0XXYYYYYY ֆորմատով)*" 
            className="p-3 rounded-lg border border-gray-300 shadow-sm outline-none focus:ring-2 focus:ring-[#01415f]" />
          <input type="text" placeholder="Անուն Ազգանուն*" 
            className="p-3 rounded-lg border border-gray-300 shadow-sm outline-none focus:ring-2 focus:ring-[#01415f]" />
          <input type="text" placeholder="Կազմակերպություն*" 
            className="p-3 rounded-lg border border-gray-300 shadow-sm outline-none focus:ring-2 focus:ring-[#01415f]" />
          <input type="text" placeholder="Կոնտակտային համար*" 
            className="p-3 rounded-lg border border-gray-300 shadow-sm outline-none focus:ring-2 focus:ring-[#01415f]" />
>>>>>>> 19b1fc3375855d49d40309b135e39a6d0c41302b
        </div>

        {/* Join Button */}
        <button className="bg-[#01415f] text-white px-8 py-3 rounded-lg shadow-lg hover:bg-[#01364d] transition transform hover:scale-105">
          Միանալ
        </button>

        <span className="text-sm italic text-gray-600">Վիրտուալ ԱՀԿ</span>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mt-6">
          <div className="bg-[#f0f8fa] p-4 rounded-lg shadow">
            <p className="text-lg">📞 Զանգերի բաշխում</p>
            <span className="text-sm text-gray-600">Ոչ մի բաց թողնված զանգ</span>
          </div>
          <div className="bg-[#f0f8fa] p-4 rounded-lg shadow">
            <p className="text-lg">🎙 Զանգերի ձայնագրություն</p>
            <span className="text-sm text-gray-600">Վիճակագրություն և վերլուծություն</span>
          </div>
          <div className="bg-[#f0f8fa] p-4 rounded-lg shadow">
            <p className="text-lg">🤖 Ձայնային օգնական</p>
            <span className="text-sm text-gray-600">Հաճախորդների սպասարկման համար</span>
          </div>
        </div>

        {/* Details Button */}
        <button className="mt-6 bg-[#ff4d4d] text-white px-6 py-2 rounded-lg shadow hover:bg-[#e63939] transition">
          Մանրամասն
        </button>
      </div>

      {/* Chat icon + popup */}
      <ChatButton />
    </div>
  );
}
<<<<<<< HEAD
=======

>>>>>>> 19b1fc3375855d49d40309b135e39a6d0c41302b
