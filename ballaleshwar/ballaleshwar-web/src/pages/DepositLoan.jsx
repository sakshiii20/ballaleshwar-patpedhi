// import React from "react";

// const DepositLoan = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/deposit-loan.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Deposit Loan
//           </h1>
//         </div>
//       </div>

//       {/* Main Container */}
//       <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

//         {/* Sidebar */}
//         <aside className="space-y-8">

//           <div className="border rounded-lg overflow-hidden shadow-sm">
//             <h3 className="bg-gray-100 px-5 py-3 font-semibold">
//               Loan Types
//             </h3>
//             <ul className="text-sm">
//               {[
//                 "Personal Loan",
//                 "Vehicle Mortgage",
//                 "Home / Shop Loan",
//                 "Real Estate Mortgage",
//                 "Sonetaran Loan",
//                 "Deposit Loan",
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
//                 <span>Mon - Sat</span>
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

//           <p className="mb-6 leading-relaxed text-gray-600">
//             You can get a loan by pledging your deposit in the institution at a very
//             low interest rate. This keeps your deposit safe while helping you
//             overcome temporary financial difficulties.
//           </p>

//           <Section
//             title="Features / Benefits"
//             items={[
//               "Immediate loan facility at branch level.",
//               "No prepayment charges.",
//               "Loan limit up to 90% of the face value of the deposit.",
//               "Interest rate will be 2% higher than the deposit interest rate.",
//               "Loan repayment period is up to deposit maturity date or maximum 12 months (whichever is earlier).",
//               "Additional loan facilities can be availed against the same deposit.",
//             ]}
//           />

//           <Section
//             title="Eligibility"
//             items={[
//               "Applicant must be a member of the organization.",
//               "Loan can be taken only against deposit in applicant’s own name.",
//             ]}
//           />

//           <Section
//             title="Required Documents"
//             items={[
//               "Original deposit certificate held in applicant’s own name.",
//             ]}
//           />

//           <button className="mt-8 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
//             Apply Now
//           </button>

//         </main>
//       </div>
//     </div>
//   );
// };

// const Section = ({ title, items }) => (
//   <div className="mb-12">
//     <h4 className="text-xl font-semibold mb-4 border-b-2 border-red-800 inline-block">
//       {title}
//     </h4>
//     <ul className="mt-4 space-y-2 text-gray-600">
//       {items.map((item, index) => (
//         <li key={index} className="relative pl-5">
//           <span className="absolute left-0 text-red-800 font-bold">•</span>
//           {item}
//         </li>
//       ))}
//     </ul>
//   </div>
// );

// export default DepositLoan;

import React from "react";
import { useTranslation } from "react-i18next";

const DepositLoan = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/deposit-loan.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("depositLoan.headerTitle")}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">

          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("depositLoan.loanTypes")}
            </h3>

            <ul className="text-sm">
              {Object.values(
                t("depositLoan.loanTypeList", { returnObjects: true })
              ).map((item, index) => (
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
              {t("depositLoan.officeHours")}
            </h3>
            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("depositLoan.monSat")}</span>
                <span>{t("depositLoan.timing")}</span>
              </div>
              <div className="flex justify-between">
                <span>{t("depositLoan.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("depositLoan.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("depositLoan.description")}
          </p>

          <Section
            title={t("depositLoan.features")}
            items={t("depositLoan.featureList", { returnObjects: true })}
          />

          <Section
            title={t("depositLoan.eligibility")}
            items={t("depositLoan.eligibilityList", { returnObjects: true })}
          />

          <Section
            title={t("depositLoan.documents")}
            items={t("depositLoan.documentList", { returnObjects: true })}
          />

          <button className="mt-8 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
            {t("depositLoan.applyNow")}
          </button>

        </main>
      </div>
    </div>
  );
};

const Section = ({ title, items }) => {
  const list = Array.isArray(items) ? items : [];
  return (
    <div className="mb-12">
      <h4 className="text-xl font-semibold mb-4 border-b-2 border-red-800 inline-block">
        {title}
      </h4>
      <ul className="mt-4 space-y-2 text-gray-600">
        {list.map((item, index) => (
          <li key={index} className="relative pl-5">
            <span className="absolute left-0 text-red-800 font-bold">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DepositLoan;