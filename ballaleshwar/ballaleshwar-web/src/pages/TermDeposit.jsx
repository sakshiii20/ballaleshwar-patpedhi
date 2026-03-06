// import React, { useState } from "react";

// const TermDeposit = () => {
//   const [isSenior, setIsSenior] = useState(false);

//   const depositData = [
//     { duration: "30 to 90 Days", regular: "5.5%", senior: "-" },
//     { duration: "91 to 180 Days", regular: "6.0%", senior: "-" },
//     { duration: "181 to 365 Days", regular: "6.50%", senior: "-" },
//     { duration: "13 to 24 Months", regular: "7.50%", senior: "-" },
//     { duration: "25 to 36 Months", regular: "7.75%", senior: "8.25%" },
//     { duration: "37 to 48 Months", regular: "8.00%", senior: "8.50%" },
//     { duration: "49 to 60 Months", regular: "7.75%", senior: "8.25%" },
//   ];

//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255,0,0,0.87), rgba(255,0,0,0.82)), url('/assets/term-deposit.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold text-white">
//             Term Deposit (Fixed Deposit)
//           </h1>
//         </div>
//       </div>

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
//                       index === 2
//                         ? "text-red-800 font-semibold bg-red-50"
//                         : ""
//                     }`}
//                   >
//                     {item}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </aside>

//         {/* Main Content */}
//         <main>

//           <p className="mb-4 text-gray-600 leading-relaxed">
//             Term Deposit is a secure investment option where your money remains
//             safe and earns attractive returns. The deposited amount can be
//             withdrawn after the specified maturity period.
//           </p>

//           <p className="mb-4 text-gray-600 leading-relaxed">
//             You can avail up to 90% loan facility on this deposit. The loan
//             interest rate will be 2% higher than the deposit rate.
//           </p>

//           {/* Toggle Button */}
//           <div className="mb-6">
//             <button
//               onClick={() => setIsSenior(!isSenior)}
//               className="bg-red-800 text-white px-6 py-2 rounded-md hover:bg-red-900 transition"
//             >
//               {isSenior
//                 ? "Show Regular Interest Rates"
//                 : "Show Senior Citizen / Widow Rates"}
//             </button>
//           </div>

//           {/* Interactive Table */}
//           <div className="overflow-x-auto">
//             <table className="min-w-full border border-gray-300 text-sm">
//               <thead className="bg-red-800 text-white">
//                 <tr>
//                   <th className="px-4 py-3 border">Sr. No</th>
//                   <th className="px-4 py-3 border">Duration</th>
//                   <th className="px-4 py-3 border">
//                     {isSenior
//                       ? "Senior Citizen / Widow Rate"
//                       : "Interest Rate"}
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {depositData.map((item, index) => (
//                   <tr
//                     key={index}
//                     className="text-center hover:bg-gray-50 transition"
//                   >
//                     <td className="px-4 py-3 border">{index + 1}</td>
//                     <td className="px-4 py-3 border">{item.duration}</td>
//                     <td className="px-4 py-3 border font-semibold text-red-800">
//                       {isSenior
//                         ? item.senior !== "-"
//                           ? item.senior
//                           : item.regular
//                         : item.regular}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           <button className="mt-8 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
//             Invest Now
//           </button>

//         </main>
//       </div>
//     </div>
//   );
// };

// export default TermDeposit;
import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const TermDeposit = () => {
  const { t } = useTranslation();
  const [isSenior, setIsSenior] = useState(false);

  const depositData = t("termDeposit.depositData", { returnObjects: true });
  const depositTypes = t("termDeposit.depositTypes", { returnObjects: true });

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,0,0,0.87), rgba(255,0,0,0.82)), url('/assets/term-deposit.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-white">
            {t("termDeposit.title")}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("termDeposit.depositTypesTitle")}
            </h3>

            <ul className="text-sm">
              {depositTypes.map((item, index) => (
                <li key={index} className="border-b last:border-none">
                  <a
                    href="#"
                    className={`block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition ${
                      index === 2
                        ? "text-red-800 font-semibold bg-red-50"
                        : ""
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-4 text-gray-600 leading-relaxed">
            {t("termDeposit.description1")}
          </p>

          <p className="mb-4 text-gray-600 leading-relaxed">
            {t("termDeposit.description2")}
          </p>

          {/* Toggle Button */}
          <div className="mb-6">
            <button
              onClick={() => setIsSenior(!isSenior)}
              className="bg-red-800 text-white px-6 py-2 rounded-md hover:bg-red-900 transition"
            >
              {isSenior
                ? t("termDeposit.showRegular")
                : t("termDeposit.showSenior")}
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 text-sm">
              <thead className="bg-red-800 text-white">
                <tr>
                  <th className="px-4 py-3 border">
                    {t("termDeposit.table.sr")}
                  </th>
                  <th className="px-4 py-3 border">
                    {t("termDeposit.table.duration")}
                  </th>
                  <th className="px-4 py-3 border">
                    {isSenior
                      ? t("termDeposit.table.seniorRate")
                      : t("termDeposit.table.interest")}
                  </th>
                </tr>
              </thead>

              <tbody>
                {depositData.map((item, index) => (
                  <tr
                    key={index}
                    className="text-center hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3 border">{index + 1}</td>
                    <td className="px-4 py-3 border">{item.duration}</td>
                    <td className="px-4 py-3 border font-semibold text-red-800">
                      {isSenior
                        ? item.senior !== "-"
                          ? item.senior
                          : item.regular
                        : item.regular}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          <button className="mt-8 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
            {t("termDeposit.invest")}
          </button>

        </main>
      </div>
    </div>
  );
};

export default TermDeposit;