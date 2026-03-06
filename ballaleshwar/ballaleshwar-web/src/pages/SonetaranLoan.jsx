// import React from "react";

// const SonetaranLoan = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/gold-loan.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Gold Loan (Sonetaran Loan)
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
//             In our daily life, sometimes we suddenly face financial difficulties.
//             In such situations, pledge your gold with the institution and get a
//             loan within half an hour with minimal documentation and low interest rate.
//           </p>

//           {/* ================= GOLD LOAN ================= */}
//           <h2 className="text-2xl font-bold mb-4">Gold Loan</h2>

//           <div className="bg-gray-100 p-6 rounded-md font-semibold text-lg mb-10">
//             Interest Rate:
//             <span className="text-red-800 ml-2">11%</span>
//           </div>

//           <Section
//             title="Features / Benefits"
//             items={[
//               "Immediate loan facility at branch level.",
//               "No prepayment charges.",
//               "Loan limit 75% to 85% of gold valuation or maximum Rs. 25,00,000 whichever is less.",
//               "Loan period 12 months.",
//               "Repayment allowed multiple times in a month.",
//             ]}
//           />

//           <Section
//             title="Eligibility"
//             items={[
//               "Applicant must be a member of the organization.",
//               "Must have sufficient income.",
//               "Gold ornaments pledged must be applicant’s own property.",
//             ]}
//           />

//           <Section
//             title="Required Documents"
//             items={[
//               "Updated photograph of applicant.",
//               "Aadhar card & PAN card (Xerox).",
//               "Gold purchase receipts.",
//               "Guarantee letter stating gold belongs to self/family.",
//               "Consent letter (if female member involved).",
//               "Gold valuation certificate from authorized valuer.",
//             ]}
//           />

//           {/* ================= GOLD OD LOAN ================= */}
//           <h2 className="text-2xl font-bold mt-16 mb-4">
//             Gold OD (Overdraft) Loan
//           </h2>

//           <div className="bg-gray-100 p-6 rounded-md font-semibold text-lg mb-10">
//             Interest Rate:
//             <span className="text-red-800 ml-2">11%</span>
//           </div>

//           <Section
//             title="Features / Benefits"
//             items={[
//               "Immediate loan facility at branch level.",
//               "No prepayment charges.",
//               "Loan limit 90% of gold valuation or maximum Rs. 25,00,000 whichever is less.",
//               "Loan period 12 months.",
//               "Repayment allowed multiple times in a month.",
//             ]}
//           />

//           <Section
//             title="Eligibility"
//             items={[
//               "Applicant must be a member of the organization.",
//               "Must have sufficient income.",
//               "Gold ornaments pledged must be applicant’s own property.",
//             ]}
//           />

//           <Section
//             title="Required Documents"
//             items={[
//               "Updated photograph of applicant.",
//               "Aadhar card & PAN card (Xerox).",
//               "Gold purchase receipts.",
//               "Guarantee letter stating gold belongs to self/family.",
//               "Consent letter (if female member involved).",
//               "Gold valuation certificate from authorized appraiser.",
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

// export default SonetaranLoan;

import React from "react";
import { useTranslation } from "react-i18next";

const SonetaranLoan = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/gold-loan.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("sonetaranLoan.headerTitle")}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">

          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("sonetaranLoan.loanTypes")}
            </h3>

            <ul className="text-sm">
              {Object.values(t("sonetaranLoan.loanTypeList", { returnObjects: true }))
                .map((item, index) => (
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
              {t("sonetaranLoan.officeHours")}
            </h3>

            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("sonetaranLoan.monSat")}</span>
                <span>{t("sonetaranLoan.timing")}</span>
              </div>
              <div className="flex justify-between">
                <span>{t("sonetaranLoan.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("sonetaranLoan.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("sonetaranLoan.intro")}
          </p>

          {/* GOLD LOAN */}
          <h2 className="text-2xl font-bold mb-4">
            {t("sonetaranLoan.goldLoan")}
          </h2>

          <div className="bg-gray-100 p-6 rounded-md font-semibold text-lg mb-10">
            {t("sonetaranLoan.interestRate")} :
            <span className="text-red-800 ml-2">11%</span>
          </div>

          <Section
            title={t("sonetaranLoan.features")}
            items={t("sonetaranLoan.goldLoanFeatures", { returnObjects: true })}
          />

          <Section
            title={t("sonetaranLoan.eligibility")}
            items={t("sonetaranLoan.eligibilityList", { returnObjects: true })}
          />

          <Section
            title={t("sonetaranLoan.documents")}
            items={t("sonetaranLoan.documentsList", { returnObjects: true })}
          />

          {/* GOLD OD LOAN */}
          <h2 className="text-2xl font-bold mt-16 mb-4">
            {t("sonetaranLoan.goldODLoan")}
          </h2>

          <div className="bg-gray-100 p-6 rounded-md font-semibold text-lg mb-10">
            {t("sonetaranLoan.interestRate")} :
            <span className="text-red-800 ml-2">11%</span>
          </div>

          <Section
            title={t("sonetaranLoan.features")}
            items={t("sonetaranLoan.goldODFeatures", { returnObjects: true })}
          />

          <Section
            title={t("sonetaranLoan.eligibility")}
            items={t("sonetaranLoan.eligibilityList", { returnObjects: true })}
          />

          <Section
            title={t("sonetaranLoan.documents")}
            items={t("sonetaranLoan.documentsList", { returnObjects: true })}
          />

          <button className="mt-8 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
            {t("sonetaranLoan.applyNow")}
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

export default SonetaranLoan;