import React from 'react';

export default function Support() {
  return (
   <div className="w-full bg-gradient-to-br from-[#004B6E] to-[#0077A2] text-white flex flex-col items-center justify-center gap-6 p-8 rounded-lg shadow-lg">
  {/* Header */}
  <h2 className="text-3xl font-bold text-center">
    Տեղափոխվե՛ք Team Ձեր համարով
  </h2>
  <p className="text-lg text-center max-w-xl leading-relaxed">
    Դարձե՛ք Team բաժանորդ, օգտվեք ցանցի առավելություններից՝ պահելով Ձեր բջջային հեռախոսի համարը:
  </p>

  {/* Form */}
  <div className="flex flex-col gap-3 w-80">
    <input type="text" placeholder="Տեղափոխվող համար (0XXYYYYYY ֆորմատով)*" 
      className="p-2 rounded-md text-black outline-none transition" />
    <input type="text" placeholder="Անուն Ազգանուն*" 
      className="p-2 rounded-md text-black outline-none transition" />
    <input type="text" placeholder="Կազմակերպություն*" 
      className="p-2 rounded-md text-black outline-none transition" />
    <input type="text" placeholder="Կոնտակտային համար*" 
      className="p-2 rounded-md text-black outline-none transition" />
  </div>

  <button className="bg-red-600 text-white px-6 py-2 rounded-md shadow hover:bg-red-700 transition">
    Միանալ
  </button>

  <span className="text-sm italic">Վիրտուալ ԱՀԿ</span>

  {/* Features */}
  <div className="flex flex-col gap-2 text-center leading-relaxed">
    <p>📞 Զանգերի բաշխում․ ոչ մի բաց թողնված զանգ</p>
    <p>🎙 Հեռախոսազանգերի ձայնագրություն և վիճակագրություն</p>
    <p>🤖 Ձայնային օգնական հաճախորդների համար</p>
  </div>

  <button className="bg-white text-[#004B6E] px-5 py-2 rounded-md shadow hover:bg-gray-200 transition">
    Մանրամասն
  </button>
</div>

  );
}