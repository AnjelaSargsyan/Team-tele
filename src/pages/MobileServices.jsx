// src/pages/mobileServices.jsx
import React from "react";

export default function MobileServices() {
  const services = [
    { title: "Զանգի վերահասցեավորում", desc: "Մուտքային զանգերը վերահասցեավորեք ՀՀ ցանկացած այլ համարի։" },
    { title: "30 րոպե դեպի այլ բջջային ցանցեր", desc: "Րոպեների փաթեթ կանխավճարային և հետվճարային բաժանորդների համար։" },
    { title: "Հաշվի վերծանում", desc: "Ստացեք մանրամասն տեղեկատվություն Ձեր հաշվի մասին։" },
    { title: "Mobile ID", desc: "Վճարումներ և նույնականացում բջջային հեռախոսի միջոցով։" },
    { title: "Զրուցենք", desc: "Անսահմանափակ զանգեր Team ցանցի ներսում։" },
    { title: "Զանգի արգելափակում", desc: "Խուսափեք անցանկալի զանգերից։" },
    { title: "Հեռախոսահամարի ներկայացում", desc: "Տեսեք զանգահարողի հեռախոսահամարը։" },
    { title: "Հեռախոսահամարի ներկայացման արգելափակում", desc: "Թաքցրեք ձեր համարը։" },
    { title: "Incognito", desc: "Գաղտնի պահեք ձեր համարը զանգի ընթացքում։" },
    { title: "Որտե՞ղ ես", desc: "Ստացեք այլ բաժանորդների գտնվելու վայրի մասին։" },
    { title: "Միշտ կապի մեջ", desc: "Եթե հեռախոսը անջատված է, կստանաք հաղորդագրություն։" },
    { title: "Ձայնային փոստ", desc: "Զանգահարողը կարող է թողնել հաղորդագրություն։" },
  ];

  return (
    <div className="p-8 bg-[#004B6E] min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">Mobile Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <div key={i} className="bg-blue-500 rounded-lg shadow p-4 hover:bg-blue-600 transition">
            <h2 className="text-xl font-semibold mb-2">{s.title}</h2>
            <p className="mb-4">{s.desc}</p>
            <button className="bg-white text-blue-700 px-4 py-2 rounded hover:bg-gray-200">
              Ավելին
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
