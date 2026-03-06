// import React from "react";

// const RealEstateMortgage = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/real-estate.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Real Estate Mortgage Loan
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
//                       index === 3 ? "text-red-800 font-semibold bg-red-50" : ""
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

//           {/* ================= A SECTION ================= */}
//           <h2 className="text-2xl font-bold mb-4">
//             A) House / Shop Mortgage Loan
//           </h2>

//           <LoanInfoCard
//             type="House / Shop Mortgage Loan (Housing society must be registered)"
//             limit="50% of valuation up to maximum Rs. 40 lakhs"
//             period="120 Equal Monthly Installments"
//             interest="13%"
//           />

//           <Section
//             title="Features / Benefits"
//             items={[
//               "50% of valuation or maximum Rs. 40 lakhs whichever is less.",
//               "No prepayment charges.",
//               "Loan Security Insurance Policy.",
//               "EMI facility available.",
//               "Installments through daily deposits, cheque or ECS.",
//             ]}
//           />

//           <Section
//             title="Eligibility"
//             items={[
//               "Applicant must be a member of the organization.",
//               "Must have sufficient income.",
//               "Two competent landlord members required as guarantors.",
//               "Landlords must not belong to same family.",
//               "Maximum two loans allowed.",
//               "Member must bear registration, stamp duty and other charges.",
//               "Savings account must have active transactions.",
//             ]}
//           />

//           <Section
//             title="Required Documents"
//             items={[
//               "Salary slips / IT returns of last 3 years (Certified by CA).",
//               "Updated photographs of applicant & guarantor.",
//               "Aadhar, PAN, electricity bill, ration card (Xerox).",
//               "Bank statements for last 6 months.",
//               "Complete chain documents of property.",
//               "Completion certificate, occupancy certificate, architect plan.",
//               "Society registration certificate (certified copy).",
//               "Original share certificate & NOC from society/builder.",
//               "Purchase payment receipts.",
//               "Electricity bill, tax receipts & maintenance receipts.",
//               "Title report, search report & valuation by authorized valuer.",
//             ]}
//           />

//           {/* ================= B SECTION ================= */}
//           <h2 className="text-2xl font-bold mt-16 mb-4">
//             B) Land Mortgage Loan
//           </h2>

//           <LoanInfoCard
//             type="Real Estate Land Mortgage within Gram Panchayat / Municipality Limits"
//             limit="50% of valuation up to maximum Rs. 40 lakhs"
//             period="120 Equal Monthly Installments"
//             interest="13%"
//           />

//           <Section
//             title="Features / Benefits"
//             items={[
//               "50% of valuation or maximum Rs. 40 lakhs whichever is less.",
//               "No prepayment charges.",
//               "Loan Security Insurance Policy.",
//               "EMI facility available.",
//               "Installments through daily deposits, cheque or ECS.",
//             ]}
//           />

//           <Section
//             title="Eligibility"
//             items={[
//               "Applicant must be a member of the organization.",
//               "Must have sufficient income.",
//               "Two competent landlord members required.",
//               "Landlords must not belong to same family.",
//               "Maximum two loans allowed.",
//               "Member must bear registration, stamp duty and other charges.",
//               "Savings account must have active transactions.",
//             ]}
//           />

//           <Section
//             title="Required Documents (Land Mortgage)"
//             items={[
//               "Salary slips / IT returns (Certified by CA).",
//               "Updated photographs.",
//               "Aadhar, PAN, electricity bill, ration card (Xerox).",
//               "Bank statements (6 months).",
//               "Updated modification of mortgaged farm land.",
//               "Updated land map and boundary.",
//               "Updated 7/12 and 8A land extract.",
//               "Legal research report & valuation certificate.",
//               "Registered consent letter if common land.",
//             ]}
//           />

//           <Section
//             title="Required Documents (House Mortgage)"
//             items={[
//               "Salary slips / IT returns (Certified by CA).",
//               "Updated photographs.",
//               "Aadhar, PAN, electricity bill, ration card (Xerox).",
//               "Bank statements (6 months).",
//               "House number 8A & mortgage receipt.",
//               "7/12 extract of land (updated).",
//               "House / land purchase documents.",
//               "Property sheet from land survey office.",
//               "Legal research report & valuation certificate.",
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

// const LoanInfoCard = ({ type, limit, period, interest }) => (
//   <div className="bg-gray-100 p-6 rounded-md font-semibold text-lg mb-10 space-y-2">
//     <p><span className="font-bold">Loan Type:</span> {type}</p>
//     <p><span className="font-bold">Loan Limit:</span> {limit}</p>
//     <p><span className="font-bold">Loan Period:</span> {period}</p>
//     <p><span className="font-bold">Interest Rate:</span> <span className="text-red-800">{interest}</span></p>
//   </div>
// );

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

// export default RealEstateMortgage;
import React from "react";
import { useTranslation } from "react-i18next";

const RealEstateMortgage = () => {
  const { t } = useTranslation();

  const loanTypes = [
    t("realEstate.loanList.personal"),
    t("realEstate.loanList.vehicle"),
    t("realEstate.loanList.homeShop"),
    t("realEstate.loanList.realEstate"),
    t("realEstate.loanList.sonetaran"),
    t("realEstate.loanList.deposit"),
  ];

  return (
    <div className="bg-white text-gray-800">
      {/* Header */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/real-estate.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-white">
            {t("realEstate.title")}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">
        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("realEstate.loanTypes")}
            </h3>
            <ul className="text-sm">
              {loanTypes.map((item, index) => (
                <li key={index} className="border-b last:border-none">
                  <span
                    className={`block px-5 py-3 ${
                      index === 3
                        ? "text-red-800 font-semibold bg-red-50"
                        : ""
                    }`}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border rounded-lg shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("realEstate.officeHours")}
            </h3>
            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("realEstate.monSat")}</span>
                <span>{t("realEstate.timing")}</span>
              </div>
              <div className="flex justify-between">
                <span>{t("realEstate.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("realEstate.closed")}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main>
          <h2 className="text-2xl font-bold mb-4">
            {t("realEstate.houseShop.title")}
          </h2>

          <LoanInfoCard
            type={t("realEstate.houseShop.type")}
            limit={t("realEstate.houseShop.limit")}
            period={t("realEstate.houseShop.period")}
            interest={t("realEstate.houseShop.interest")}
          />

          <h2 className="text-2xl font-bold mt-16 mb-4">
            {t("realEstate.land.title")}
          </h2>

          <LoanInfoCard
            type={t("realEstate.land.type")}
            limit={t("realEstate.land.limit")}
            period={t("realEstate.land.period")}
            interest={t("realEstate.land.interest")}
          />

          <button className="mt-8 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition">
            {t("realEstate.applyNow")}
          </button>
        </main>
      </div>
    </div>
  );
};

const LoanInfoCard = ({ type, limit, period, interest }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-100 p-6 rounded-md font-semibold text-lg mb-10 space-y-2">
      <p>
        <span className="font-bold">{t("realEstate.labels.loanType")}</span>{" "}
        {type}
      </p>
      <p>
        <span className="font-bold">{t("realEstate.labels.loanLimit")}</span>{" "}
        {limit}
      </p>
      <p>
        <span className="font-bold">{t("realEstate.labels.loanPeriod")}</span>{" "}
        {period}
      </p>
      <p>
        <span className="font-bold">{t("realEstate.labels.interestRate")}</span>{" "}
        <span className="text-red-800">{interest}</span>
      </p>
    </div>
  );
};

export default RealEstateMortgage;