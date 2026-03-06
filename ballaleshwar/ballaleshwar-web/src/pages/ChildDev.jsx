// import React from "react";

// const ChildDev = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/child-dev.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Child Development Trust Scheme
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
//                 "Child Development Trust",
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
//             Those saving in this scheme are required to deposit at least 
//             <span className="font-semibold"> Rs. 100/- </span>
//             or its equivalent every month.
//           </p>

//           <p className="mb-6 leading-relaxed text-gray-600">
//             The amount can be invested in this deposit for a minimum period 
//             of <span className="font-semibold"> 1 year to 5 years.</span>
//             For more information on Child Development Deposit, 
//             contact your nearest branch.
//           </p>

//           {/* Highlight Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Minimum Monthly Deposit:
//             <span className="text-red-800 ml-2">Rs. 100/-</span>
//             <br />
//             Duration:
//             <span className="text-red-800 ml-2">1 to 5 Years</span>
//           </div>

//           {/* Interest Table */}
//           <div className="overflow-x-auto">
//             <table className="min-w-full border border-gray-300 text-sm">
//               <thead className="bg-red-800 text-white">
//                 <tr>
//                   <th className="px-4 py-3 border">A.No.</th>
//                   <th className="px-4 py-3 border">Type of Deposits</th>
//                   <th className="px-4 py-3 border">Deadline (Time Limit)</th>
//                   <th className="px-4 py-3 border">Interest Rate</th>
//                 </tr>
//               </thead>
//               <tbody className="text-center">
//                 <tr>
//                   <td className="px-4 py-3 border">1</td>
//                   <td className="px-4 py-3 border">Child Development Trust</td>
//                   <td className="px-4 py-3 border">1 Year</td>
//                   <td className="px-4 py-3 border">6.00%</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">2</td>
//                   <td className="px-4 py-3 border">Child Development Trust</td>
//                   <td className="px-4 py-3 border">2 Years</td>
//                   <td className="px-4 py-3 border">7.00%</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">3</td>
//                   <td className="px-4 py-3 border">Child Development Trust</td>
//                   <td className="px-4 py-3 border">3 Years</td>
//                   <td className="px-4 py-3 border">8.00%</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">4</td>
//                   <td className="px-4 py-3 border">Child Development Trust</td>
//                   <td className="px-4 py-3 border">4 Years</td>
//                   <td className="px-4 py-3 border">8.50%</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">5</td>
//                   <td className="px-4 py-3 border">Child Development Trust</td>
//                   <td className="px-4 py-3 border">5 Years</td>
//                   <td className="px-4 py-3 border">9.00%</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//         </main>
//       </div>
//     </div>
//   );
// };

// export default ChildDev;

import React from "react";
import { useTranslation } from "react-i18next";

const ChildDev = () => {

  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/child-dev.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("childDev.title")}
          </h1>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">

          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("childDev.depositTypes")}
            </h3>
            <ul className="text-sm">
              {[
                t("childDev.savingsDeposit"),
                t("childDev.excellenceSavingsDeposit"),
                t("childDev.termDeposit"),
                t("childDev.doubleDeposit"),
                t("childDev.monthlyFixedDeposit"),
                t("childDev.childDevelopmentTrust"),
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
              {t("childDev.officeHours")}
            </h3>
            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("childDev.mondaySaturday")}</span>
                <span>{t("childDev.time")}</span>
              </div>
              <div className="flex justify-between">
                <span>{t("childDev.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("childDev.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-4 leading-relaxed text-gray-600">
            {t("childDev.desc1")}
            <span className="font-semibold"> {t("childDev.amount")} </span>
            {t("childDev.desc2")}
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("childDev.desc3")}
            <span className="font-semibold"> {t("childDev.durationRange")}</span>
            {t("childDev.desc4")}
          </p>

          {/* Highlight Card */}
          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("childDev.minimumDeposit")}
            <span className="text-red-800 ml-2">{t("childDev.amount")}</span>
            <br />
            {t("childDev.duration")}
            <span className="text-red-800 ml-2">{t("childDev.durationRange")}</span>
          </div>

          {/* Interest Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 text-sm">
              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">{t("childDev.ano")}</th>
                  <th className="px-4 py-3 border">{t("childDev.typeDeposits")}</th>
                  <th className="px-4 py-3 border">{t("childDev.deadline")}</th>
                  <th className="px-4 py-3 border">{t("childDev.interestRate")}</th>
                </tr>
              </thead>

              <tbody className="text-center">
                <tr>
                  <td className="px-4 py-3 border">1</td>
                  <td className="px-4 py-3 border">{t("childDev.childDevelopmentTrust")}</td>
                  <td className="px-4 py-3 border">1 {t("childDev.year")}</td>
                  <td className="px-4 py-3 border">6.00%</td>
                </tr>

                <tr>
                  <td className="px-4 py-3 border">2</td>
                  <td className="px-4 py-3 border">{t("childDev.childDevelopmentTrust")}</td>
                  <td className="px-4 py-3 border">2 {t("childDev.years")}</td>
                  <td className="px-4 py-3 border">7.00%</td>
                </tr>

                <tr>
                  <td className="px-4 py-3 border">3</td>
                  <td className="px-4 py-3 border">{t("childDev.childDevelopmentTrust")}</td>
                  <td className="px-4 py-3 border">3 {t("childDev.years")}</td>
                  <td className="px-4 py-3 border">8.00%</td>
                </tr>

                <tr>
                  <td className="px-4 py-3 border">4</td>
                  <td className="px-4 py-3 border">{t("childDev.childDevelopmentTrust")}</td>
                  <td className="px-4 py-3 border">4 {t("childDev.years")}</td>
                  <td className="px-4 py-3 border">8.50%</td>
                </tr>

                <tr>
                  <td className="px-4 py-3 border">5</td>
                  <td className="px-4 py-3 border">{t("childDev.childDevelopmentTrust")}</td>
                  <td className="px-4 py-3 border">5 {t("childDev.years")}</td>
                  <td className="px-4 py-3 border">9.00%</td>
                </tr>

              </tbody>
            </table>
          </div>

        </main>
      </div>
    </div>
  );
};

export default ChildDev;