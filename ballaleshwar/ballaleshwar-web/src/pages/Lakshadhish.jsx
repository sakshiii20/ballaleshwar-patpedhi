// import React from "react";

// const Lakshadhish = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/periodic-melting.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Ballaleshwar Lakshadhish Dep Yojana
//           </h1>
//         </div>
//       </div>

//       {/* Main Container */}
//       <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

//         {/* Sidebar */}
//         <aside className="space-y-8">

//           <div className="border rounded-lg overflow-hidden shadow-sm">
//             <h3 className="bg-gray-100 px-5 py-3 font-semibold">
//               Deposit Types
//             </h3>
//             <ul className="text-sm">
//               {[
//                 "Savings Deposit",
//                 "Excellence Savings Deposit",
//                 "Term Deposit",
//                 "Double Deposit",
//                 "Monthly Fixed Deposit",
//                 "Periodic Melting Deposit",
//               ].map((item, index) => (
//                 <li key={index} className="border-b last:border-none">
//                   <a
//                     href="#"
//                     className={`block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition ${
//                       index === 5 ? "text-red-800 font-semibold bg-red-50" : ""
//                     }`}
//                   >
//                     {item}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Office Hours */}
//           <div className="border rounded-lg shadow-sm">
//             <h3 className="bg-gray-100 px-5 py-3 font-semibold">
//               Office Hours
//             </h3>
//             <div className="p-5 text-sm space-y-3">
//               <div className="flex justify-between">
//                 <span>Monday to Saturday</span>
//                 <span>10:00 to 6:00</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Sunday</span>
//                 <span className="text-red-600 font-semibold">Closed</span>
//               </div>
//             </div>
//           </div>

//         </aside>

//         {/* Main Content */}
//         <main>

//           <p className="mb-4 leading-relaxed text-gray-600">
//             Who doesn't want guaranteed returns on investment and good interest rates?
//             The scheme that offers all this is <strong>Ballaleshwar Lakshadhish Dep Yojana</strong>.
//           </p>

//           <p className="mb-6 leading-relaxed text-gray-600">
//             By paying a fixed monthly amount in this scheme, you can become a millionaire.
//             For this, you need to pay the monthly amount as per the table given below.
//           </p>

//           {/* Highlight Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Payment Mode:
//             <span className="text-red-800 ml-2">Monthly Installment</span>
//             <br />
//             Duration:
//             <span className="text-red-800 ml-2">24 to 84 Months</span>
//           </div>

//           {/* Table */}
//           <div className="overflow-x-auto">
//             <table className="min-w-full border border-gray-300 text-sm text-center">
//               <thead className="bg-red-800 text-white">
//                 <tr>
//                   <th className="px-4 py-3 border">A.No.</th>
//                   <th className="px-4 py-3 border">24 Months</th>
//                   <th className="px-4 py-3 border">36 Months</th>
//                   <th className="px-4 py-3 border">48 Months</th>
//                   <th className="px-4 py-3 border">60 Months</th>
//                   <th className="px-4 py-3 border">72 Months</th>
//                   <th className="px-4 py-3 border">84 Months</th>
//                   <th className="px-4 py-3 border">Amount Received</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td className="border px-4 py-3">1</td>
//                   <td className="border px-4 py-3">3850</td>
//                   <td className="border px-4 py-3">2500</td>
//                   <td className="border px-4 py-3">1800</td>
//                   <td className="border px-4 py-3">1400</td>
//                   <td className="border px-4 py-3">1100</td>
//                   <td className="border px-4 py-3">900</td>
//                   <td className="border px-4 py-3 font-semibold">100000</td>
//                 </tr>
//                 <tr>
//                   <td className="border px-4 py-3">2</td>
//                   <td className="border px-4 py-3">7700</td>
//                   <td className="border px-4 py-3">5000</td>
//                   <td className="border px-4 py-3">3600</td>
//                   <td className="border px-4 py-3">2800</td>
//                   <td className="border px-4 py-3">2200</td>
//                   <td className="border px-4 py-3">1800</td>
//                   <td className="border px-4 py-3 font-semibold">200000</td>
//                 </tr>
//                 <tr>
//                   <td className="border px-4 py-3">3</td>
//                   <td className="border px-4 py-3">11550</td>
//                   <td className="border px-4 py-3">7500</td>
//                   <td className="border px-4 py-3">5400</td>
//                   <td className="border px-4 py-3">4200</td>
//                   <td className="border px-4 py-3">3300</td>
//                   <td className="border px-4 py-3">2700</td>
//                   <td className="border px-4 py-3 font-semibold">300000</td>
//                 </tr>
//                 <tr>
//                   <td className="border px-4 py-3">4</td>
//                   <td className="border px-4 py-3">15400</td>
//                   <td className="border px-4 py-3">10000</td>
//                   <td className="border px-4 py-3">7200</td>
//                   <td className="border px-4 py-3">5600</td>
//                   <td className="border px-4 py-3">4400</td>
//                   <td className="border px-4 py-3">3600</td>
//                   <td className="border px-4 py-3 font-semibold">400000</td>
//                 </tr>
//                 <tr>
//                   <td className="border px-4 py-3">5</td>
//                   <td className="border px-4 py-3">19250</td>
//                   <td className="border px-4 py-3">12500</td>
//                   <td className="border px-4 py-3">9000</td>
//                   <td className="border px-4 py-3">7000</td>
//                   <td className="border px-4 py-3">5500</td>
//                   <td className="border px-4 py-3">4500</td>
//                   <td className="border px-4 py-3 font-semibold">500000</td>
//                 </tr>
//                 <tr>
//                   <td className="border px-4 py-3">6</td>
//                   <td className="border px-4 py-3">38500</td>
//                   <td className="border px-4 py-3">25000</td>
//                   <td className="border px-4 py-3">18000</td>
//                   <td className="border px-4 py-3">14000</td>
//                   <td className="border px-4 py-3">11000</td>
//                   <td className="border px-4 py-3">9000</td>
//                   <td className="border px-4 py-3 font-semibold">1000000</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//         </main>
//       </div>
//     </div>
//   );
// };

// export default Lakshadhish;

import React from "react";
import { useTranslation } from "react-i18next";

const Lakshadhish = () => {

  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/periodic-melting.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("lakshadhish.title")}
          </h1>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">

          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("lakshadhish.depositTypes")}
            </h3>
            <ul className="text-sm">
              {[
                t("lakshadhish.savingsDeposit"),
                t("lakshadhish.excellenceSavingsDeposit"),
                t("lakshadhish.termDeposit"),
                t("lakshadhish.doubleDeposit"),
                t("lakshadhish.monthlyFixedDeposit"),
                t("lakshadhish.periodicMeltingDeposit"),
              ].map((item, index) => (
                <li key={index} className="border-b last:border-none">
                  <a
                    href="#"
                    className={`block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition ${
                      index === 5 ? "text-red-800 font-semibold bg-red-50" : ""
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Hours */}
          <div className="border rounded-lg shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("lakshadhish.officeHours")}
            </h3>
            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("lakshadhish.mondaySaturday")}</span>
                <span>{t("lakshadhish.time")}</span>
              </div>
              <div className="flex justify-between">
                <span>{t("lakshadhish.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("lakshadhish.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-4 leading-relaxed text-gray-600">
            {t("lakshadhish.desc1")} <strong>{t("lakshadhish.schemeName")}</strong>.
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("lakshadhish.desc2")}
          </p>

          {/* Highlight Card */}
          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("lakshadhish.paymentMode")}
            <span className="text-red-800 ml-2">
              {t("lakshadhish.monthlyInstallment")}
            </span>
            <br />
            {t("lakshadhish.duration")}
            <span className="text-red-800 ml-2">
              {t("lakshadhish.durationValue")}
            </span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 text-sm text-center">
              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">{t("lakshadhish.ano")}</th>
                  <th className="px-4 py-3 border">24 {t("lakshadhish.months")}</th>
                  <th className="px-4 py-3 border">36 {t("lakshadhish.months")}</th>
                  <th className="px-4 py-3 border">48 {t("lakshadhish.months")}</th>
                  <th className="px-4 py-3 border">60 {t("lakshadhish.months")}</th>
                  <th className="px-4 py-3 border">72 {t("lakshadhish.months")}</th>
                  <th className="px-4 py-3 border">84 {t("lakshadhish.months")}</th>
                  <th className="px-4 py-3 border">{t("lakshadhish.amountReceived")}</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="border px-4 py-3">1</td>
                  <td className="border px-4 py-3">3850</td>
                  <td className="border px-4 py-3">2500</td>
                  <td className="border px-4 py-3">1800</td>
                  <td className="border px-4 py-3">1400</td>
                  <td className="border px-4 py-3">1100</td>
                  <td className="border px-4 py-3">900</td>
                  <td className="border px-4 py-3 font-semibold">100000</td>
                </tr>

                <tr>
                  <td className="border px-4 py-3">2</td>
                  <td className="border px-4 py-3">7700</td>
                  <td className="border px-4 py-3">5000</td>
                  <td className="border px-4 py-3">3600</td>
                  <td className="border px-4 py-3">2800</td>
                  <td className="border px-4 py-3">2200</td>
                  <td className="border px-4 py-3">1800</td>
                  <td className="border px-4 py-3 font-semibold">200000</td>
                </tr>

                <tr>
                  <td className="border px-4 py-3">3</td>
                  <td className="border px-4 py-3">11550</td>
                  <td className="border px-4 py-3">7500</td>
                  <td className="border px-4 py-3">5400</td>
                  <td className="border px-4 py-3">4200</td>
                  <td className="border px-4 py-3">3300</td>
                  <td className="border px-4 py-3">2700</td>
                  <td className="border px-4 py-3 font-semibold">300000</td>
                </tr>

                <tr>
                  <td className="border px-4 py-3">4</td>
                  <td className="border px-4 py-3">15400</td>
                  <td className="border px-4 py-3">10000</td>
                  <td className="border px-4 py-3">7200</td>
                  <td className="border px-4 py-3">5600</td>
                  <td className="border px-4 py-3">4400</td>
                  <td className="border px-4 py-3">3600</td>
                  <td className="border px-4 py-3 font-semibold">400000</td>
                </tr>

                <tr>
                  <td className="border px-4 py-3">5</td>
                  <td className="border px-4 py-3">19250</td>
                  <td className="border px-4 py-3">12500</td>
                  <td className="border px-4 py-3">9000</td>
                  <td className="border px-4 py-3">7000</td>
                  <td className="border px-4 py-3">5500</td>
                  <td className="border px-4 py-3">4500</td>
                  <td className="border px-4 py-3 font-semibold">500000</td>
                </tr>

                <tr>
                  <td className="border px-4 py-3">6</td>
                  <td className="border px-4 py-3">38500</td>
                  <td className="border px-4 py-3">25000</td>
                  <td className="border px-4 py-3">18000</td>
                  <td className="border px-4 py-3">14000</td>
                  <td className="border px-4 py-3">11000</td>
                  <td className="border px-4 py-3">9000</td>
                  <td className="border px-4 py-3 font-semibold">1000000</td>
                </tr>

              </tbody>
            </table>
          </div>

        </main>
      </div>
    </div>
  );
};

export default Lakshadhish;