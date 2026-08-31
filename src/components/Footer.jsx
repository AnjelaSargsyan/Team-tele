import { Link } from "react-router-dom";

export default function Footer({ setCurrentPage }) 
{
  return (
    <footer className="bg-slate-900 text-white mt-auto py-12 px-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        
        {/* Ընկերության մասին */}
        <div>
          <h5 className="font-bold text-gray-400 mb-3 text-sm uppercase">Ընկերության մասին</h5>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer">
  <Link to="/about">Մեր մասին</Link>
</li>

            <li className="hover:text-white cursor-pointer">Կապի թանգարան</li>
            <li className="hover:text-white cursor-pointer">Նորություններ</li>
            <li className="hover:text-white cursor-pointer">Աշխատանք Տելեկոմ Արմենիայում</li>
            <li className="hover:text-white cursor-pointer">Արդյունքներ և հաշվետվություններ</li>
            <li className="hover:text-white cursor-pointer">Գործարար Էթիկա և Կոմպլայենս</li>
            <li className="hover:text-white cursor-pointer">Կայուն զարգացում</li>
            <li className="hover:text-white cursor-pointer">Բաժնետերերին</li>
          </ul>
        </div>

        {/* Տեղեկատվություն */}
        <div>
          <h5 className="font-bold text-gray-400 mb-3 text-sm uppercase">Տեղեկատվություն</h5>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer">Ընդհանուր դրույթներ և պայմաններ</li>
            <li className="hover:text-white cursor-pointer">Անվտանգություն</li>
            <li className="hover:text-white cursor-pointer">E-shop պայմաններ</li>
            <li className="hover:text-white cursor-pointer">Ապառիկ վաճառքի պայմաններ</li>
            <li className="hover:text-white cursor-pointer">Առաքման պայմաններ</li>
            <li className="hover:text-white cursor-pointer">Վաճառքի և սպասարկման կենտրոններ</li>
            <li className="hover:text-white cursor-pointer">Ծածկույթ</li>
            <li className="hover:text-white cursor-pointer">Բջջային ցանցի ծածկույթ</li>
            <li className="hover:text-white cursor-pointer">Team ինտերնետի հասանելիության ծածկույթ</li>
            <li className="hover:text-white cursor-pointer">Օգտակար փաստաթղթեր</li>
            <li className="hover:text-white cursor-pointer">Գործընկերներին և մատակարարներին</li>
            <li className="hover:text-white cursor-pointer">Գաղտնիության քաղաքականություն</li>
            <li className="hover:text-white cursor-pointer">ՀՀ մարզերի կոդեր</li>
          </ul>
        </div>

        {/* Team հավելվածներ */}
        <div>
          <h5 className="font-bold text-gray-400 mb-3 text-sm uppercase">Team հավելվածներ</h5>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer">TeamTV</li>
            <li className="hover:text-white cursor-pointer">My Team</li>
            <li className="hover:text-white cursor-pointer">TeamPay</li>
            <li className="hover:text-white cursor-pointer">Team Energy</li>
          </ul>
        </div>

        {/* Կոնտակտ */}
        <div>
          <h5 className="font-bold text-gray-400 mb-3 text-sm uppercase">Կոնտակտ</h5>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer">info@telecomarmenia.am</li>
            <li className="hover:text-white cursor-pointer">100</li>
            <li className="hover:text-white cursor-pointer">QR կոդեր</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-800 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Telecom Armenia. Բոլոր իրավունքները պաշտպանված են։
      </div>
    </footer>
  );
}