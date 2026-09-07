import React from 'react';

export default function News() {
  return (<div className="w-full bg-gradient-to-br from-[#004B6E] to-[#0077A2] text-white p-8 rounded-lg shadow-lg flex flex-col gap-6">
  {/* Header */}
  <h1 className="text-3xl font-bold">Գլխավոր</h1>

  {/* Search */}
  <div className="flex items-center gap-2">
    <input 
      type="text" 
      placeholder="Որոնում" 
      className="flex-1 p-2 rounded-md text-black outline-none"
    />
    <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition">
      Որոնել
    </button>
  </div>

  {/* Promotions list */}
  <div className="flex flex-col gap-4">
    <div className="bg-white text-black p-4 rounded-md shadow">
      <h2 className="font-bold">Ապառիկի 0%-0%-0% պայմաններ</h2>
      <p className="text-sm">2026թ․ մայիսի 1-ից ...</p>
    </div>

    <div className="bg-white text-black p-4 rounded-md shadow">
      <h2 className="font-bold">Գնիր Honor 600 Lite 8/256GB</h2>
      <p className="text-sm">2026թ մայիսի 5-ից մինչև հունիսի 30-ը ...</p>
    </div>

    <div className="bg-white text-black p-4 rounded-md shadow">
      <h2 className="font-bold">0%-0%-0% ապառիկ iPhone</h2>
      <p className="text-sm">2026թ․ ապրիլի 17-ից մինչև մայիսի 3-ը ...</p>
    </div>

    {/* Կարող ես ավելացնել մնացած ակցիաները նույն ձևով */}
  </div>
</div>

  );
}