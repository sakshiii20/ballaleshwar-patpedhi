// import React from "react";

// const PersonalLoan = () => {
//   return (
//     <div className="bg-white text-gray-800">

     
// <div
//   className="bg-cover bg-center py-20 px-6 border-b"
//   style={{
//     backgroundImage:
//       "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/personal-loan.jpg')",
//   }}
// >
//   <div className="max-w-6xl mx-auto">
//     <h1 className="text-4xl font-bold mb-2 text-white">Personal Loan</h1>
//   </div>
// </div>

//       {/* Main Container */}
//       <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

//         {/* Sidebar */}
//         <aside className="space-y-8">

//           {/* Loan Types */}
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
//             A personal loan is a loan taken for yourself. That is, a loan taken
//             for your personal work such as children's education, marriage,
//             medical, home renovation or purchase of something, etc. There is no
//             need to keep any collateral for this loan. This loan is approved
//             immediately with minimal documentation.
//           </p>

//           {/* Interest Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Interest rate:
//             <span className="text-red-800 ml-2">16%</span>
//           </div>

//           {/* Features */}
//           <Section
//             title="Features / Benefits"
//             items={[
//               "Immediate loan at the branch level",
//               "No collateral required",
//               "No prepayment fee",
//               "Loan limit is maximum Rs. 125,000/-",
//               "Loan Security Insurance Policy included",
//               "You can pay the loan amount any number of times a month",
//             ]}
//           />

//           {/* Eligibility */}
//           <Section
//             title="Eligibility"
//             items={[
//               "The person applying must be a member of the organization.",
//               "There should be two capable landlord members who can repay the loan individually.",
//               "The landlords should not be from the same family.",
//               "A member can have a maximum of two loans for land.",
//               "There must be active transactions in the savings account.",
//             ]}
//           />

//           {/* Documents */}
//           <Section
//             title="Required Documents"
//             items={[
//               "Salary slips / income certificate / IT returns of the last three years.",
//               "Updated photographs of the applicant and the guarantor.",
//               "Aadhar card, PAN card, and ration card (Xerox copies).",
//               "Bank statement of the applicant and guarantor for the last 6 months.",
//               "Proof of loan utilization along with the reason for the loan.",
//             ]}
//           />

//           {/* Button */}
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

// export default PersonalLoan;

import React from "react";
import { useTranslation } from "react-i18next";

const PersonalLoan = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white text-gray-800">

      {/* HEADER */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/personal-loan.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-white">
            {t("personalLoan.title")}
          </h1>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* SIDEBAR */}
        <aside className="space-y-8">

          {/* Loan Types */}
          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("personalLoan.loanTypes")}
            </h3>
            <ul className="text-sm">
              {t("personalLoan.loanList", { returnObjects: true }).map(
                (item, index) => (
                  <li key={index} className="border-b last:border-none">
                    <a
                      href="#"
                      className={`block px-5 py-3 hover:bg-red-50 hover:text-red-800 transition ${
                        index === 0
                          ? "text-red-800 font-semibold bg-red-50"
                          : ""
                      }`}
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Office Hours */}
          <div className="border rounded-lg shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("personalLoan.officeHours")}
            </h3>
            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("personalLoan.weekdays")}</span>
                <span>{t("personalLoan.weekdayTime")}</span>
              </div>
              <div className="flex justify-between">
                <span>{t("personalLoan.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("personalLoan.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* MAIN CONTENT */}
        <main>

          <p className="mb-6 leading-relaxed text-gray-600 whitespace-pre-line">
            {t("personalLoan.description")}
          </p>

          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("personalLoan.interest")} :
            <span className="text-red-800 ml-2">16%</span>
          </div>

          <Section
            title={t("personalLoan.featuresTitle")}
            items={t("personalLoan.features", { returnObjects: true })}
          />

          <Section
            title={t("personalLoan.eligibilityTitle")}
            items={t("personalLoan.eligibility", { returnObjects: true })}
          />

          <Section
            title={t("personalLoan.documentsTitle")}
            items={t("personalLoan.documents", { returnObjects: true })}
          />

          <button className="mt-6 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
            {t("personalLoan.apply")}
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

export default PersonalLoan;