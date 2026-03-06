// import React from "react";

// const HomeLoan = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/home-loan.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Home / Shop Loan (New Construction)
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
//                       index === 2 ? "text-red-800 font-semibold bg-red-50" : ""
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
//             Home loan can be taken for construction of a new house or for
//             purchase of a new house / shop / plot.
//           </p>

//           {/* Loan Info Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-semibold text-lg mb-10 space-y-2">
//             <p><span className="font-bold">Loan Type:</span> New house / shop / plot purchase (New Construction)</p>
//             <p><span className="font-bold">Loan Limit:</span> 75% of valuation up to maximum Rs. 40 lakhs</p>
//             <p><span className="font-bold">Loan Period:</span> 180 Equal Monthly Installments</p>
//             <p><span className="font-bold">Interest Rate:</span> <span className="text-red-800">13%</span></p>
//           </div>

//           {/* Features */}
//           <Section
//             title="Features / Benefits"
//             items={[
//               "75% of the valuation or maximum Rs. 40 lakhs whichever is less.",
//               "No fee if the loan is repaid before due date.",
//               "Loan Security Insurance Policy.",
//               "EMI facility available.",
//               "Installments can be paid through daily deposits, cheque or ECS.",
//             ]}
//           />

//           {/* Eligibility */}
//           <Section
//             title="Eligibility"
//             items={[
//               "Applicant must be a member of the organization.",
//               "Must have sufficient income to repay the loan.",
//               "Two capable landlord members required as guarantors.",
//               "Landlords must not belong to the same family.",
//               "Member can have maximum two loans.",
//               "Member must bear registration cost, stamp duty and other charges.",
//               "Savings account must have regular transactions.",
//             ]}
//           />

//           {/* Required Documents */}
//           <Section
//             title="Required Documents"
//             items={[
//               "Salary slip / Income certificate / IT returns of last 3 years (Certified by CA).",
//               "Updated photographs of applicant and guarantor.",
//               "Aadhar card, PAN card, electricity bill, ration card (Xerox copies).",
//               "Bank statements of applicant and guarantor for last 6 months.",
//               "Complete chain documents from original owner to final sale.",
//               "Construction completion certificate & occupancy certificate.",
//               "Architect plan & possession receipt.",
//               "Certified copy of society / housing registration certificate.",
//               "Original share certificate & NOC from society / builder.",
//               "Original payment receipts of house purchase.",
//               "Electricity bill, maintenance receipts & tax payment receipts.",
//               "Title report, search report & property valuation by authorized valuer.",
//             ]}
//           />

//           <button className="mt-6 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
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

// export default HomeLoan;

import React from "react";
import { useTranslation } from "react-i18next";

const HomeLoan = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* Header Section */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/home-loan.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("homeLoan.header")}
          </h1>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">

          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("homeLoan.loanTypes")}
            </h3>

            <ul className="text-sm">
              <li className="border-b">
                <a className="block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition">
                  {t("homeLoan.loanTypeList.personal")}
                </a>
              </li>

              <li className="border-b">
                <a className="block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition">
                  {t("homeLoan.loanTypeList.vehicle")}
                </a>
              </li>

              <li className="border-b">
                <a className="block px-5 py-3 text-red-800 font-semibold bg-red-50">
                  {t("homeLoan.loanTypeList.home")}
                </a>
              </li>

              <li className="border-b">
                <a className="block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition">
                  {t("homeLoan.loanTypeList.realEstate")}
                </a>
              </li>

              <li className="border-b">
                <a className="block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition">
                  {t("homeLoan.loanTypeList.sonetaran")}
                </a>
              </li>

              <li>
                <a className="block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition">
                  {t("homeLoan.loanTypeList.deposit")}
                </a>
              </li>
            </ul>
          </div>

          {/* Office Hours */}
          <div className="border rounded-lg shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("homeLoan.officeHours")}
            </h3>
            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("homeLoan.monSat")}</span>
                <span>{t("homeLoan.time")}</span>
              </div>
              <div className="flex justify-between">
                <span>{t("homeLoan.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("homeLoan.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("homeLoan.description")}
          </p>

          {/* Loan Info Card */}
          <div className="bg-gray-100 p-6 rounded-md font-semibold text-lg mb-10 space-y-2">
            <p>
              <span className="font-bold">
                {t("homeLoan.loanInfo.typeLabel")}
              </span>{" "}
              {t("homeLoan.loanInfo.typeValue")}
            </p>

            <p>
              <span className="font-bold">
                {t("homeLoan.loanInfo.limitLabel")}
              </span>{" "}
              {t("homeLoan.loanInfo.limitValue")}
            </p>

            <p>
              <span className="font-bold">
                {t("homeLoan.loanInfo.periodLabel")}
              </span>{" "}
              {t("homeLoan.loanInfo.periodValue")}
            </p>

            <p>
              <span className="font-bold">
                {t("homeLoan.loanInfo.interestLabel")}
              </span>{" "}
              <span className="text-red-800">
                {t("homeLoan.loanInfo.interestValue")}
              </span>
            </p>
          </div>

          {/* Features */}
          <Section
            title={t("homeLoan.featuresTitle")}
            items={t("homeLoan.features", { returnObjects: true })}
          />

          {/* Eligibility */}
          <Section
            title={t("homeLoan.eligibilityTitle")}
            items={t("homeLoan.eligibility", { returnObjects: true })}
          />

          {/* Required Documents */}
          <Section
            title={t("homeLoan.documentsTitle")}
            items={t("homeLoan.documents", { returnObjects: true })}
          />

          <button className="mt-6 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
            {t("homeLoan.applyNow")}
          </button>

        </main>
      </div>
    </div>
  );
};

const Section = ({ title, items }) => (
  <div className="mb-12">
    <h4 className="text-xl font-semibold mb-4 border-b-2 border-red-800 inline-block">
      {title}
    </h4>
    <ul className="mt-4 space-y-2 text-gray-600">
      {items.map((item, index) => (
        <li key={index} className="relative pl-5">
          <span className="absolute left-0 text-red-800 font-bold">•</span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default HomeLoan;