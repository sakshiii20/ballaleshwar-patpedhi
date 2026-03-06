// import React from "react";

// const DoubleDeposit = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/double-deposit.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Double Deposit (Damduppat Yojana)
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
//                       index === 3 ? "text-red-800 font-semibold bg-red-50" : ""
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
//             Under our Damduppat Yojana, the amount you invest doubles in 
//             <strong> 105 months</strong>. This scheme is designed to help members 
//             achieve long-term financial goals with guaranteed returns.
//           </p>

//           <p className="mb-4 leading-relaxed text-gray-600">
//             Invest today and let your savings grow safely. After completion of 
//             the deposit period, your invested amount becomes double.
//           </p>

//           <p className="mb-6 leading-relaxed text-gray-600">
//             This scheme is ideal for future planning such as education, marriage, 
//             or retirement savings.
//           </p>

//           {/* Highlight Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Investment Period:
//             <span className="text-red-800 ml-2">105 Months</span>
//             <br />
//             Return:
//             <span className="text-red-800 ml-2">Amount Doubles</span>
//           </div>

//           {/* Deposit Table */}
//           <div className="overflow-x-auto mb-12">
//             <table className="min-w-full border border-gray-300 text-sm">
//               <thead className="bg-red-800 text-white">
//                 <tr>
//                   <th className="px-4 py-3 border">Sr. No</th>
//                   <th className="px-4 py-3 border">Type of Deposit</th>
//                   <th className="px-4 py-3 border">Duration</th>
//                   <th className="px-4 py-3 border">Return</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr className="text-center">
//                   <td className="px-4 py-3 border">1</td>
//                   <td className="px-4 py-3 border">Double Deposit</td>
//                   <td className="px-4 py-3 border">105 Months</td>
//                   <td className="px-4 py-3 border">Amount Doubles</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//           {/* Example Table */}
//           <div className="overflow-x-auto">
//             <h3 className="text-lg font-semibold mb-4">Example Calculation</h3>
//             <table className="min-w-full border border-gray-300 text-sm">
//               <thead className="bg-red-800 text-white">
//                 <tr>
//                   <th className="px-4 py-3 border">Invested Amount</th>
//                   <th className="px-4 py-3 border">Amount After 105 Months</th>
//                 </tr>
//               </thead>
//               <tbody className="text-center">
//                 <tr>
//                   <td className="px-4 py-3 border">₹50,000</td>
//                   <td className="px-4 py-3 border">₹1,00,000</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">₹1,00,000</td>
//                   <td className="px-4 py-3 border">₹2,00,000</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">₹2,00,000</td>
//                   <td className="px-4 py-3 border">₹4,00,000</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//         </main>
//       </div>
//     </div>
//   );
// };

// export default DoubleDeposit;

import React from "react";
import { useTranslation } from "react-i18next";

const DoubleDeposit = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/double-deposit.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("doubleDeposit.title")}
          </h1>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">

          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("sidebar.depositTypes")}
            </h3>

            <ul className="text-sm">
              {t("sidebar.deposits", { returnObjects: true }).map((item, index) => (
                <li key={index} className="border-b last:border-none">
                  <a
                    href="#"
                    className={`block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition ${
                      index === 3 ? "text-red-800 font-semibold bg-red-50" : ""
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
              {t("sidebar.officeHours")}
            </h3>

            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("sidebar.mondayToSaturday")}</span>
                <span>10:00 to 6:00</span>
              </div>

              <div className="flex justify-between">
                <span>{t("sidebar.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("sidebar.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-4 leading-relaxed text-gray-600">
            {t("doubleDeposit.desc1")} <strong>105 {t("doubleDeposit.months")}</strong>. {t("doubleDeposit.desc1b")}
          </p>

          <p className="mb-4 leading-relaxed text-gray-600">
            {t("doubleDeposit.desc2")}
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("doubleDeposit.desc3")}
          </p>

          {/* Highlight Card */}
          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("doubleDeposit.investmentPeriod")}
            <span className="text-red-800 ml-2">105 {t("doubleDeposit.months")}</span>
            <br />
            {t("doubleDeposit.return")}
            <span className="text-red-800 ml-2">{t("doubleDeposit.amountDoubles")}</span>
          </div>

          {/* Deposit Table */}
          <div className="overflow-x-auto mb-12">
            <table className="min-w-full border border-gray-300 text-sm">

              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">{t("table.srNo")}</th>
                  <th className="px-4 py-3 border">{t("table.depositType")}</th>
                  <th className="px-4 py-3 border">{t("table.duration")}</th>
                  <th className="px-4 py-3 border">{t("table.return")}</th>
                </tr>
              </thead>

              <tbody>
                <tr className="text-center">
                  <td className="px-4 py-3 border">1</td>
                  <td className="px-4 py-3 border">{t("doubleDeposit.depositName")}</td>
                  <td className="px-4 py-3 border">105 {t("doubleDeposit.months")}</td>
                  <td className="px-4 py-3 border">{t("doubleDeposit.amountDoubles")}</td>
                </tr>
              </tbody>

            </table>
          </div>

          {/* Example Table */}
          <div className="overflow-x-auto">

            <h3 className="text-lg font-semibold mb-4">
              {t("doubleDeposit.exampleCalculation")}
            </h3>

            <table className="min-w-full border border-gray-300 text-sm">

              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">{t("doubleDeposit.investedAmount")}</th>
                  <th className="px-4 py-3 border">{t("doubleDeposit.amountAfter")}</th>
                </tr>
              </thead>

              <tbody className="text-center">
                <tr>
                  <td className="px-4 py-3 border">₹50,000</td>
                  <td className="px-4 py-3 border">₹1,00,000</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 border">₹1,00,000</td>
                  <td className="px-4 py-3 border">₹2,00,000</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 border">₹2,00,000</td>
                  <td className="px-4 py-3 border">₹4,00,000</td>
                </tr>
              </tbody>

            </table>
          </div>

        </main>
      </div>
    </div>
  );
};

export default DoubleDeposit;