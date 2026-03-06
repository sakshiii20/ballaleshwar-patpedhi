// import React from "react";

// const MonthlyFixedDeposit = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/monthly-deposit.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Monthly Fixed Deposit Scheme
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
//                       index === 4 ? "text-red-800 font-semibold bg-red-50" : ""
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
//             Everyone needs a certain amount of money for their family expenses.
//             Under this Monthly Fixed Deposit scheme, if the amount you invest is
//             deposited for a fixed period, you will receive monthly interest.
//           </p>

//           <p className="mb-6 leading-relaxed text-gray-600">
//             This scheme provides regular monthly income and is ideal for senior
//             citizens and widows who require stable returns.
//           </p>

//           {/* Highlight Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Interest Paid:
//             <span className="text-red-800 ml-2">Monthly</span>
//             <br />
//             Duration:
//             <span className="text-red-800 ml-2">25 to 60 Months</span>
//           </div>

//           {/* Interest Table */}
//           <div className="overflow-x-auto">
//             <table className="min-w-full border border-gray-300 text-sm">
//               <thead className="bg-red-800 text-white">
//                 <tr>
//                   <th className="px-4 py-3 border">A.No.</th>
//                   <th className="px-4 py-3 border">Type of Deposits</th>
//                   <th className="px-4 py-3 border">Duration</th>
//                   <th className="px-4 py-3 border">Interest Rate</th>
//                   <th className="px-4 py-3 border">For Senior Citizens / Widows</th>
//                 </tr>
//               </thead>
//               <tbody className="text-center">
//                 <tr>
//                   <td className="px-4 py-3 border">1</td>
//                   <td className="px-4 py-3 border">Monthly Fixed Deposit</td>
//                   <td className="px-4 py-3 border">25 to 36 Months</td>
//                   <td className="px-4 py-3 border">7.75%</td>
//                   <td className="px-4 py-3 border">8.25%</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">2</td>
//                   <td className="px-4 py-3 border">Monthly Fixed Deposit</td>
//                   <td className="px-4 py-3 border">37 to 48 Months</td>
//                   <td className="px-4 py-3 border">8.00%</td>
//                   <td className="px-4 py-3 border">8.50%</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">3</td>
//                   <td className="px-4 py-3 border">Monthly Fixed Deposit</td>
//                   <td className="px-4 py-3 border">More than 49 to 60 Months</td>
//                   <td className="px-4 py-3 border">7.75%</td>
//                   <td className="px-4 py-3 border">8.25%</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//         </main>
//       </div>
//     </div>
//   );
// };

// export default MonthlyFixedDeposit;

import React from "react";
import { useTranslation } from "react-i18next";

const MonthlyFixedDeposit = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/monthly-deposit.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("monthlyDeposit.title")}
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
                      index === 4 ? "text-red-800 font-semibold bg-red-50" : ""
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
            {t("monthlyDeposit.desc1")}
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("monthlyDeposit.desc2")}
          </p>

          {/* Highlight Card */}
          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("monthlyDeposit.interestPaid")}
            <span className="text-red-800 ml-2">{t("monthlyDeposit.monthly")}</span>
            <br />
            {t("monthlyDeposit.duration")}
            <span className="text-red-800 ml-2">25 to 60 {t("monthlyDeposit.months")}</span>
          </div>

          {/* Interest Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 text-sm">

              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">{t("monthlyDeposit.aNo")}</th>
                  <th className="px-4 py-3 border">{t("monthlyDeposit.typeOfDeposit")}</th>
                  <th className="px-4 py-3 border">{t("monthlyDeposit.duration")}</th>
                  <th className="px-4 py-3 border">{t("monthlyDeposit.interestRate")}</th>
                  <th className="px-4 py-3 border">{t("monthlyDeposit.seniorRate")}</th>
                </tr>
              </thead>

              <tbody className="text-center">
                <tr>
                  <td className="px-4 py-3 border">1</td>
                  <td className="px-4 py-3 border">{t("monthlyDeposit.depositName")}</td>
                  <td className="px-4 py-3 border">25 to 36 {t("monthlyDeposit.months")}</td>
                  <td className="px-4 py-3 border">7.75%</td>
                  <td className="px-4 py-3 border">8.25%</td>
                </tr>

                <tr>
                  <td className="px-4 py-3 border">2</td>
                  <td className="px-4 py-3 border">{t("monthlyDeposit.depositName")}</td>
                  <td className="px-4 py-3 border">37 to 48 {t("monthlyDeposit.months")}</td>
                  <td className="px-4 py-3 border">8.00%</td>
                  <td className="px-4 py-3 border">8.50%</td>
                </tr>

                <tr>
                  <td className="px-4 py-3 border">3</td>
                  <td className="px-4 py-3 border">{t("monthlyDeposit.depositName")}</td>
                  <td className="px-4 py-3 border">{t("monthlyDeposit.moreDuration")}</td>
                  <td className="px-4 py-3 border">7.75%</td>
                  <td className="px-4 py-3 border">8.25%</td>
                </tr>
              </tbody>

            </table>
          </div>

        </main>
      </div>
    </div>
  );
};

export default MonthlyFixedDeposit;