import React, { useState } from "react";
import { translations } from "./translations";
import ChatWidget from "./chat";

export default function Profile() {
  const [lang, setLang] = useState("hy"); // default Armenian
  const t = translations[lang];

  return (
    <div className="w-full h-screen flex">
      {/* Left side - Login form */}
      <div className="w-1/2 bg-[#004B6E] text-white flex flex-col justify-center items-center p-8">
        
        {/* Language Switch */}
        <div className="flex gap-2 justify-center mb-6">
          <button onClick={() => setLang("hy")} className="px-3 py-1 bg-white text-black rounded">Հայ</button>
          <button onClick={() => setLang("ru")} className="px-3 py-1 bg-white text-black rounded">Рус</button>
          <button onClick={() => setLang("en")} className="px-3 py-1 bg-white text-black rounded">Eng</button>
        </div>

        <h2 className="text-3xl font-bold mb-6">{t.login}</h2>
        <input type="text" placeholder={t.username} className="w-3/4 p-2 mb-4 rounded-md text-black outline-none" />
        <input type="password" placeholder={t.password} className="w-3/4 p-2 mb-4 rounded-md text-black outline-none" />
        <button className="bg-red-600 text-white px-6 py-2 rounded-md shadow hover:bg-red-700 transition w-3/4">
          {t.login}
        </button>
        <div className="flex justify-between w-3/4 text-sm mt-4">
          <a href="#" className="underline hover:text-gray-200">{t.forgot}</a>
          <a href="#" className="underline hover:text-gray-200">{t.register}</a>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="w-1/2 h-screen">
        <img 
          src="https://www.telecomarmenia.am/myaccount/img/mobile-devices.png?v=3" 
          alt="Mobile Devices" 
          className="w-full h-full object-cover"
        />
      </div>

      <ChatWidget />
    </div>
  );
}