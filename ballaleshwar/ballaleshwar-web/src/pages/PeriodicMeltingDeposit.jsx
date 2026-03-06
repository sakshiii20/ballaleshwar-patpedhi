// import React from "react";

// const PeriodicMeltingDeposit = () => {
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
//             Periodic Melting Deposit Scheme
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
//             The organization has introduced a Periodic Melting Deposit Scheme 
//             to provide members with systematic withdrawal benefits along with 
//             safe investment returns.
//           </p>

//           <p className="mb-6 leading-relaxed text-gray-600">
//             Under this scheme, a lump sum amount is deposited for a fixed period, 
//             and a portion of the principal along with interest is paid periodically 
//             until maturity.
//           </p>

//           {/* Highlight Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Payment Mode:
//             <span className="text-red-800 ml-2">Periodic (Monthly/Quarterly)</span>
//             <br />
//             Duration:
//             <span className="text-red-800 ml-2">1 to 3 Years</span>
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
//                 </tr>
//               </thead>
//               <tbody className="text-center">
//                 <tr>
//                   <td className="px-4 py-3 border">1</td>
//                   <td className="px-4 py-3 border">Periodic Melting Deposit</td>
//                   <td className="px-4 py-3 border">1 Year</td>
//                   <td className="px-4 py-3 border">8.00%</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">2</td>
//                   <td className="px-4 py-3 border">Periodic Melting Deposit</td>
//                   <td className="px-4 py-3 border">2 Years</td>
//                   <td className="px-4 py-3 border">8.50%</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-3 border">3</td>
//                   <td className="px-4 py-3 border">Periodic Melting Deposit</td>
//                   <td className="px-4 py-3 border">3 Years</td>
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

// export default PeriodicMeltingDeposit;
import React from "react";
import { useTranslation } from "react-i18next";

const PeriodicMeltingDeposit = () => {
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
            {t("periodicMelting.title")}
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
            {t("periodicMelting.desc1")}
          </p>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("periodicMelting.desc2")}
          </p>

          {/* Highlight Card */}
          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("periodicMelting.paymentMode")}
            <span className="text-red-800 ml-2">
              {t("periodicMelting.paymentType")}
            </span>

            <br />

            {t("periodicMelting.duration")}
            <span className="text-red-800 ml-2">
              {t("periodicMelting.durationValue")}
            </span>
          </div>

          {/* Interest Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 text-sm">

              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">{t("periodicMelting.aNo")}</th>
                  <th className="px-4 py-3 border">{t("periodicMelting.typeDeposit")}</th>
                  <th className="px-4 py-3 border">{t("periodicMelting.duration")}</th>
                  <th className="px-4 py-3 border">{t("periodicMelting.interestRate")}</th>
                </tr>
              </thead>

              <tbody className="text-center">

                <tr>
                  <td className="px-4 py-3 border">1</td>
                  <td className="px-4 py-3 border">{t("periodicMelting.depositName")}</td>
                  <td className="px-4 py-3 border">1 {t("periodicMelting.year")}</td>
                  <td className="px-4 py-3 border">8.00%</td>
                </tr>

                <tr>
                  <td className="px-4 py-3 border">2</td>
                  <td className="px-4 py-3 border">{t("periodicMelting.depositName")}</td>
                  <td className="px-4 py-3 border">2 {t("periodicMelting.years")}</td>
                  <td className="px-4 py-3 border">8.50%</td>
                </tr>

                <tr>
                  <td className="px-4 py-3 border">3</td>
                  <td className="px-4 py-3 border">{t("periodicMelting.depositName")}</td>
                  <td className="px-4 py-3 border">3 {t("periodicMelting.years")}</td>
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

export default PeriodicMeltingDeposit;