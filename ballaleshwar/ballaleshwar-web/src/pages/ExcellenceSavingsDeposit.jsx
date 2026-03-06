// import React from "react";

// const ExcellenceSavingsDeposit = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/excellence-savings.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Excellence (Utkarsh) Savings Deposit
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
//                       index === 1 ? "text-red-800 font-semibold bg-red-50" : ""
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
//             Utkarsh Savings Account is similar to a savings account. This account
//             can be opened with a minimum balance of Rs. 1000/-.
//           </p>

//           <p className="mb-4 leading-relaxed text-gray-600">
//             Interest is calculated semi-annually. A special feature of this account
//             is that interest is earned on the deposited amount on a daily basis.
//           </p>

//           <p className="mb-6 leading-relaxed text-gray-600">
//             This deposit offers a guaranteed interest rate of 5%.
//           </p>

//           {/* Interest Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Interest Rate:
//             <span className="text-red-800 ml-2">5%</span>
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
//                   <td className="px-4 py-3 border">Utkarsh Savings Deposit</td>
//                   <td className="px-4 py-3 border">---</td>
//                   <td className="px-4 py-3 border">5.00%</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//         </main>
//       </div>
//     </div>
//   );
// };

// export default ExcellenceSavingsDeposit;

import React from "react";
import { useTranslation } from "react-i18next";

const ExcellenceSavingsDeposit = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/excellence-savings.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("excellenceSavingsDeposit.title")}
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
                      index === 1 ? "text-red-800 font-semibold bg-red-50" : ""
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
            {t("excellenceSavingsDeposit.desc1")}
          </p>

          <p className="mb-4 leading-relaxed text-gray-600">
            {t("excellenceSavingsDeposit.desc2")}
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("excellenceSavingsDeposit.desc3")}
          </p>

          {/* Interest Card */}
          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("excellenceSavingsDeposit.interestRate")}
            <span className="text-red-800 ml-2">5%</span>
          </div>

          {/* Deposit Table */}
          <div className="overflow-x-auto mb-12">
            <table className="min-w-full border border-gray-300 text-sm">

              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">
                    {t("table.srNo")}
                  </th>

                  <th className="px-4 py-3 border">
                    {t("table.depositType")}
                  </th>

                  <th className="px-4 py-3 border">
                    {t("table.deadline")}
                  </th>

                  <th className="px-4 py-3 border">
                    {t("table.interestRate")}
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr className="text-center">
                  <td className="px-4 py-3 border">1</td>

                  <td className="px-4 py-3 border">
                    {t("excellenceSavingsDeposit.tableDeposit")}
                  </td>

                  <td className="px-4 py-3 border">---</td>

                  <td className="px-4 py-3 border">5.00%</td>
                </tr>
              </tbody>

            </table>
          </div>

        </main>
      </div>
    </div>
  );
};

export default ExcellenceSavingsDeposit;