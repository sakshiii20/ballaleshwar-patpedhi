// import React, { useState } from "react";

// const ApplyNow = () => {
//   const [showPopup, setShowPopup] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setShowPopup(true);
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen">

//       {/* ================= HEADER ================= */}
//       <div className="relative h-[420px]">
//         <img
//           src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=80"
//           alt="Finance"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-red-900/85 via-red-800/80 to-orange-600/70"></div>

//         <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white">
//           <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
//             Apply For Loan
//           </h1>
//           <p className="mt-4 max-w-2xl text-lg">
//             Secure. Transparent. Trusted financial solutions.
//           </p>
         
//         </div>
//       </div>

//       {/* ================= FORM ================= */}
//       <div className="max-w-6xl mx-auto -mt-20 mb-20 px-6 relative z-20">
//         <div className="bg-white shadow-2xl rounded-3xl p-10 border-t-4 border-orange-500">

//           <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
//             Loan Application Form
//           </h2>

//           <form
//             onSubmit={handleSubmit}
//             className="grid grid-cols-1 md:grid-cols-2 gap-6"
//           >

//             {/* Loan Info */}
//             <Input label="Desired Loan Amount" type="number" required />
//             <Input label="Annual Income" type="number" required />
//             <Select label="Loan Type" required>
//               <option value="">Choose Loan Type</option>
//               <option>Personal Loan</option>
//               <option>Vehicle Mortgage Loan</option>
//               <option>Home Loan</option>
//               <option>Real Estate Mortgage Loan</option>
//               <option>Gold and Silver Loan</option>
//             </Select>
//             <Input label="Loan Purpose" type="text" required />

//             {/* Personal Info */}
//             <Input label="First Name" type="text" required />
//             <Input label="Last Name" type="text" required />
//             <Input label="Date of Birth" type="date" required />
//             <Input label="Your Phone Number" type="tel" required />

//             <div className="md:col-span-2">
//               <Input label="Email Address" type="email" required />
//             </div>

//             <div className="md:col-span-2">
//               <Input label="Residential Address" type="text" required />
//             </div>

//             <Input label="City" type="text" required />

//             {/* Employment Info */}
//             <Input label="Company Name" type="text" />
//             <div className="md:col-span-2">
//               <Input label="Company Address" type="text" />
//             </div>

//             {/* Submit */}
//             <button
//               type="submit"
//               className="md:col-span-2 bg-gradient-to-r from-red-700 to-orange-500 hover:from-red-800 hover:to-orange-600 text-white font-semibold py-4 rounded-xl shadow-lg transition duration-300"
//             >
//               Submit Application
//             </button>

//           </form>
//         </div>
//       </div>

//       {/* ================= SUCCESS POPUP ================= */}
//       {showPopup && (
//         <>
//           <div className="fixed inset-0 bg-black/50 z-40"></div>

//           <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
//             <div className="bg-white rounded-3xl shadow-2xl p-10 text-center max-w-md w-full border-t-4 border-green-500">
//               <div className="text-5xl text-green-600 mb-4">✔</div>
//               <h3 className="text-xl font-bold text-gray-800 mb-3">
//                 Application Submitted
//               </h3>
//               <p className="text-gray-600 mb-6">
//                 Your loan application has been successfully submitted.
//               </p>
//               <button
//                 onClick={() => setShowPopup(false)}
//                 className="bg-gradient-to-r from-red-700 to-orange-500 text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default ApplyNow;


// /* Reusable Input */
// const Input = ({ label, ...props }) => (
//   <div>
//     <label className="block text-sm font-semibold mb-2 text-gray-700">
//       {label}
//     </label>
//     <input
//       {...props}
//       className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
//     />
//   </div>
// );

// /* Reusable Select */
// const Select = ({ label, children, ...props }) => (
//   <div>
//     <label className="block text-sm font-semibold mb-2 text-gray-700">
//       {label}
//     </label>
//     <select
//       {...props}
//       className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
//     >
//       {children}
//     </select>
//   </div>
// );

import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const ApplyNow = () => {
  const [showPopup, setShowPopup] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ================= HEADER ================= */}
      <div className="relative h-[420px]">
        <img
          src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=80"
          alt="Finance"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/85 via-red-800/80 to-orange-600/70"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white">
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
            {t("apply.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg">
            {t("apply.subtitle")}
          </p>
        </div>
      </div>

      {/* ================= FORM ================= */}
      <div className="max-w-6xl mx-auto -mt-20 mb-20 px-6 relative z-20">
        <div className="bg-white shadow-2xl rounded-3xl p-10 border-t-4 border-orange-500">

          <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
            {t("apply.formTitle")}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            <Input label={t("apply.loanAmount")} type="number" required />
            <Input label={t("apply.annualIncome")} type="number" required />

            <Select label={t("apply.loanType")} required>
              <option value="">{t("apply.chooseLoan")}</option>
              <option>{t("apply.personalLoan")}</option>
              <option>{t("apply.vehicleLoan")}</option>
              <option>{t("apply.homeLoan")}</option>
              <option>{t("apply.realEstateLoan")}</option>
              <option>{t("apply.goldLoan")}</option>
            </Select>

            <Input label={t("apply.loanPurpose")} type="text" required />

            <Input label={t("apply.firstName")} type="text" required />
            <Input label={t("apply.lastName")} type="text" required />
            <Input label={t("apply.dob")} type="date" required />
            <Input label={t("apply.phone")} type="tel" required />

            <div className="md:col-span-2">
              <Input label={t("apply.email")} type="email" required />
            </div>

            <div className="md:col-span-2">
              <Input label={t("apply.address")} type="text" required />
            </div>

            <Input label={t("apply.city")} type="text" required />

            <Input label={t("apply.companyName")} type="text" />

            <div className="md:col-span-2">
              <Input label={t("apply.companyAddress")} type="text" />
            </div>

            <button
              type="submit"
              className="md:col-span-2 bg-gradient-to-r from-red-700 to-orange-500 hover:from-red-800 hover:to-orange-600 text-white font-semibold py-4 rounded-xl shadow-lg transition duration-300"
            >
              {t("apply.submit")}
            </button>

          </form>
        </div>
      </div>

      {/* ================= SUCCESS POPUP ================= */}
      {showPopup && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40"></div>

          <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-3xl shadow-2xl p-10 text-center max-w-md w-full border-t-4 border-green-500">
              <div className="text-5xl text-green-600 mb-4">✔</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {t("apply.successTitle")}
              </h3>
              <p className="text-gray-600 mb-6">
                {t("apply.successMessage")}
              </p>
              <button
                onClick={() => setShowPopup(false)}
                className="bg-gradient-to-r from-red-700 to-orange-500 text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
              >
                {t("apply.close")}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ApplyNow;


/* Reusable Input */
const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-semibold mb-2 text-gray-700">
      {label}
    </label>
    <input
      {...props}
      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
    />
  </div>
);

/* Reusable Select */
const Select = ({ label, children, ...props }) => (
  <div>
    <label className="block text-sm font-semibold mb-2 text-gray-700">
      {label}
    </label>
    <select
      {...props}
      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
    >
      {children}
    </select>
  </div>
);