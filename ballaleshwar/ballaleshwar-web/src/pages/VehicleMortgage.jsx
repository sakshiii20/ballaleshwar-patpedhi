// import React from "react";

// const VehicleMortgage = () => {
//   return (
//     <div className="bg-white text-gray-800">

//       {/* Header Section */}
//       <div
//         className="bg-cover bg-center py-20 px-6 border-b"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255, 0, 0, 0.87), rgba(255, 0, 0, 0.82)), url('/assets/vehicle-loan.jpg')",
//         }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-4xl font-bold mb-2 text-white">
//             Vehicle Mortgage Loan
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
//             Buying a used vehicle: This vehicle loan will be provided for the
//             purchase of a used vehicle less than 5 years old.
//           </p>

//           {/* Interest Card */}
//           <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
//             Interest Rate:
//             <span className="text-red-800 ml-2">13%</span>
//           </div>

//           {/* Features */}
//           <Section
//             title="Features / Benefits"
//             items={[
//               "50% of the vehicle valuation or maximum Rs. 40 lakhs, whichever is less.",
//               "No prepayment charges.",
//               "Loan Security Insurance Policy included.",
//               "Loan amount can be paid multiple times in a month.",
//               "EMI facility available.",
//               "Installments can be paid through cheque or ECS.",
//             ]}
//           />

//           {/* Eligibility */}
//           <Section
//             title="Eligibility"
//             items={[
//               "Applicant must be a member of the organization.",
//               "Must have sufficient income to repay the loan.",
//               "Two competent landlord members required as guarantors.",
//               "Landlords should not belong to the same family.",
//               "A member can avail maximum two loans.",
//               "Savings account must have active transactions.",
//             ]}
//           />

//           {/* Required Documents */}
//           <Section
//             title="Required Documents"
//             items={[
//               "Salary slips / income certificate / IT returns of applicant and guarantor for last 3 years.",
//               "Updated passport size photographs.",
//               "Aadhar card, PAN card, electricity bill, ration card (Xerox copies).",
//               "Bank statements of applicant and guarantor for last 6 months.",
//               "Vehicle appraisal by organization’s official appraiser.",
//               "RTO encumbrance entry on RC book of pledged vehicle.",
//               "All RTO related forms (TT set) must be filled.",
//             ]}
//           />

//           {/* New Vehicle Loan Section */}
//           <Section
//             title="New Vehicle Salvage Loan"
//             items={[
//               "12% for 60 months (Private Vehicles).",
//               "13% for 48 months (Commercial Vehicles).",
//               "80% of vehicle quotation or maximum Rs. 40 lakhs, whichever is lower.",
//               "No prepayment charges.",
//               "Loan Security Insurance Policy included.",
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

// export default VehicleMortgage;
import React from "react";
import { useTranslation } from "react-i18next";

const VehicleMortgage = () => {
  const { t } = useTranslation();

  const features = t("vehicleMortgage.sections.features.items", { returnObjects: true });
  const eligibility = t("vehicleMortgage.sections.eligibility.items", { returnObjects: true });
  const documents = t("vehicleMortgage.sections.documents.items", { returnObjects: true });
  const newVehicle = t("vehicleMortgage.sections.newVehicle.items", { returnObjects: true });

  return (
    <div className="bg-white text-gray-800">

      {/* Header */}
      <div
        className="bg-cover bg-center py-20 px-6 border-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,0,0,0.87), rgba(255,0,0,0.82)), url('/assets/vehicle-loan.jpg')",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-white">
            {t("vehicleMortgage.title")}
          </h1>
        </div>
      </div>

      {/* Container */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 px-6 py-16">

        {/* Sidebar */}
        <aside className="space-y-8">

          {/* Loan Types */}
          <div className="border rounded-lg overflow-hidden shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("vehicleMortgage.loanTypes")}
            </h3>

            <ul className="text-sm">

              <li className="border-b">
                <a className="block px-5 py-3 hover:bg-red-50">
                  {t("vehicleMortgage.loanList.personal")}
                </a>
              </li>

              <li className="border-b">
                <a className="block px-5 py-3 bg-red-50 text-red-800 font-semibold">
                  {t("vehicleMortgage.loanList.vehicle")}
                </a>
              </li>

              <li className="border-b">
                <a className="block px-5 py-3 hover:bg-red-50">
                  {t("vehicleMortgage.loanList.homeShop")}
                </a>
              </li>

              <li className="border-b">
                <a className="block px-5 py-3 hover:bg-red-50">
                  {t("vehicleMortgage.loanList.realEstate")}
                </a>
              </li>

              <li className="border-b">
                <a className="block px-5 py-3 hover:bg-red-50">
                  {t("vehicleMortgage.loanList.sonetaran")}
                </a>
              </li>

              <li>
                <a className="block px-5 py-3 hover:bg-red-50">
                  {t("vehicleMortgage.loanList.deposit")}
                </a>
              </li>

            </ul>
          </div>

          {/* Office Hours */}
          <div className="border rounded-lg shadow-sm">
            <h3 className="bg-gray-100 px-5 py-3 font-semibold">
              {t("vehicleMortgage.officeHours")}
            </h3>

            <div className="p-5 text-sm space-y-3">
              <div className="flex justify-between">
                <span>{t("vehicleMortgage.monSat")}</span>
                <span>{t("vehicleMortgage.timing")}</span>
              </div>

              <div className="flex justify-between">
                <span>{t("vehicleMortgage.sunday")}</span>
                <span className="text-red-600 font-semibold">
                  {t("vehicleMortgage.closed")}
                </span>
              </div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main>

          <p className="mb-6 leading-relaxed text-gray-600">
            {t("vehicleMortgage.description")}
          </p>

          {/* Interest */}
          <div className="bg-gray-100 p-6 rounded-md font-bold text-lg mb-10">
            {t("vehicleMortgage.interestRateLabel")}
            <span className="text-red-800 ml-2">13%</span>
          </div>

          <Section
            title={t("vehicleMortgage.sections.features.title")}
            items={features}
          />

          <Section
            title={t("vehicleMortgage.sections.eligibility.title")}
            items={eligibility}
          />

          <Section
            title={t("vehicleMortgage.sections.documents.title")}
            items={documents}
          />

          <Section
            title={t("vehicleMortgage.sections.newVehicle.title")}
            items={newVehicle}
          />

          <button className="mt-6 bg-red-800 hover:bg-red-900 text-white px-10 py-3 rounded-md font-semibold transition transform hover:scale-105">
            {t("vehicleMortgage.applyNow")}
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
      {Array.isArray(items) &&
        items.map((item, index) => (
          <li key={index} className="relative pl-5">
            <span className="absolute left-0 text-red-800 font-bold">•</span>
            {item}
          </li>
        ))}
    </ul>
  </div>
);

export default VehicleMortgage;