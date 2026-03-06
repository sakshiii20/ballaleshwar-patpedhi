// import React from "react";

// const SavingsDeposit = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/savings-deposit.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Savings Deposit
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
//                       index === 0 ? "text-red-800 font-semibold bg-red-50" : ""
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
//             The most popular service of all banks and credit unions is the savings deposit service. 
//             The main purpose of this deposit is to help members accumulate maximum savings in a safe and secure manner.
//           </p>

//           <p className="mb-4 leading-relaxed text-gray-600">
//             Anyone can open this account to save money. This account provides the facility of 
//             depositing or withdrawing money at any time.
//           </p>

//           <p className="mb-6 leading-relaxed text-gray-600">
//             You can open an account with a minimum balance of Rs. 100/-. Interest is calculated 
//             semi-annually and savings deposits offer a guaranteed return of 4%.
//           </p>

//           {/* Interest Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Interest Rate:
//             <span className="text-red-800 ml-2">4%</span>
//           </div>

//           {/* Deposit Table */}
//           <div className="overflow-x-auto mb-12">
//             <table className="min-w-full border border-gray-300 text-sm">
//               <thead className="bg-red-800 text-white">
//                 <tr>
//                   <th className="px-4 py-3 border">Sr. No</th>
//                   <th className="px-4 py-3 border">Type of Deposit</th>
//                   <th className="px-4 py-3 border">Deadline (Time Limit)</th>
//                   <th className="px-4 py-3 border">Interest Rate (%)</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr className="text-center">
//                   <td className="px-4 py-3 border">1</td>
//                   <td className="px-4 py-3 border">Savings Deposit</td>
//                   <td className="px-4 py-3 border">-</td>
//                   <td className="px-4 py-3 border">4.00%</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//         </main>
//       </div>
//     </div>
//   );
// };

// export default SavingsDeposit;

import React from "react";
import { useTranslation } from "react-i18next";

const SavingsDeposit = () => {
  const { t } = useTranslation();

  const depositTypes = t("savingsDeposit.depositTypes", { returnObjects: true });

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/savings-deposit.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("savingsDeposit.title")}
          </h1>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">

          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("savingsDeposit.depositTypesTitle")}
            </h3>

            <ul className="text-sm">
              {depositTypes.map((item, index) => (
                <li key={index} className="border-b last:border-none">
                  <a
                    href="#"
                    className={`block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition ${
                      index === 0 ? "text-red-800 font-semibold bg-red-50" : ""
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
              {t("savingsDeposit.officeHours")}
            </h3>

            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("savingsDeposit.weekdays")}</span>
                <span>{t("savingsDeposit.time")}</span>
              </div>

              <div className="flex justify-between">
                <span>{t("savingsDeposit.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("savingsDeposit.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-4 leading-relaxed text-gray-600">
            {t("savingsDeposit.description1")}
          </p>

          <p className="mb-4 leading-relaxed text-gray-600">
            {t("savingsDeposit.description2")}
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("savingsDeposit.description3")}
          </p>

          {/* Interest Card */}
          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("savingsDeposit.interestRate")}
            <span className="text-red-800 ml-2">4%</span>
          </div>

          {/* Deposit Table */}
          <div className="overflow-x-auto mb-12">
            <table className="min-w-full border border-gray-300 text-sm">
              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">{t("savingsDeposit.table.srNo")}</th>
                  <th className="px-4 py-3 border">{t("savingsDeposit.table.type")}</th>
                  <th className="px-4 py-3 border">{t("savingsDeposit.table.deadline")}</th>
                  <th className="px-4 py-3 border">{t("savingsDeposit.table.interest")}</th>
                </tr>
              </thead>

              <tbody>
                <tr className="text-center">
                  <td className="px-4 py-3 border">1</td>
                  <td className="px-4 py-3 border">{t("savingsDeposit.title")}</td>
                  <td className="px-4 py-3 border">-</td>
                  <td className="px-4 py-3 border">4.00%</td>
                </tr>
              </tbody>

            </table>
          </div>

        </main>
      </div>
    </div>
  );
};

export default SavingsDeposit;