// import React from "react";

// const NEFT = () => {
//   return (
//     <div className="bg-gray-100 min-h-screen">

//       {/* ================= HEADER ================= */}
//       <div className="bg-gradient-to-r from-red-700 via-orange-600 to-red-700 text-white py-20 text-center">
//         <h1 className="text-4xl md:text-5xl font-bold mb-4">
//           NEFT / RTGS / IMPS
//         </h1>
//         <p className="text-lg text-orange-100">
//           Easy and secure online fund transfer services
//         </p>
//       </div>

//       {/* ================= MAIN CONTENT ================= */}
//       <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">

//         {/* DESCRIPTION CARD */}
//         <div className="bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition duration-300">
//           <p className="text-gray-700 leading-relaxed text-lg">
//             There are three methods in use to transfer money online from one account to another bank account.
//             <br /><br />
//             This is a very simple fund transfer method. Under this, money is sent in less time.
//             <br /><br />
//             With the help of NEFT / RTGS / IMPS, you can transfer as much money as you want from one bank account i.e. your account in Ballaleshwar to any other bank account at the same time. You can use this facility anytime and anywhere.
//             <br /><br />
//             To do NEFT / RTGS / IMPS online, you must have Ballaleshwar's mobile app. You can use this facility from anywhere i.e. from home or from work.
//           </p>
//         </div>

//         {/* CARDS SECTION */}
//         <div className="grid md:grid-cols-2 gap-10">

//           {/* Service Facilities Card */}
//           <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-red-600 hover:-translate-y-1 hover:shadow-2xl transition duration-300">
//             <h3 className="text-2xl font-semibold mb-6 text-gray-800">
//               Service Facilities
//             </h3>

//             <ul className="space-y-4 text-gray-700">
//               <li className="px-4 py-3 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-red-600 transition cursor-pointer">
//                 Mobile App
//               </li>
//               <li className="px-4 py-3 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-red-600 transition cursor-pointer">
//                 NEFT / RTGS / IMPS
//               </li>
//             </ul>
//           </div>

//           {/* Office Hours Card */}
//           <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-orange-500 hover:-translate-y-1 hover:shadow-2xl transition duration-300">
//             <h3 className="text-2xl font-semibold mb-6 text-gray-800">
//               Office Hours
//             </h3>

//             <div className="flex justify-between text-gray-700 mb-4">
//               <span>Monday To Saturday</span>
//               <span className="font-medium">10.00 To 6.00</span>
//             </div>

//             <div className="flex justify-between">
//               <span>Sunday</span>
//               <span className="text-red-600 font-semibold">Closed</span>
//             </div>
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// };

// export default NEFT;

import React from "react";
import { useTranslation } from "react-i18next";

const NEFT = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* ================= HEADER ================= */}
      <div className="bg-gradient-to-r from-red-700 via-orange-600 to-red-700 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {t("neft.title")}
        </h1>
        <p className="text-lg text-orange-100">
          {t("neft.subtitle")}
        </p>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">

        {/* DESCRIPTION CARD */}
        <div className="bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition duration-300">
          <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
            {t("neft.description")}
          </p>
        </div>

        {/* CARDS SECTION */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Service Facilities Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-red-600 hover:-translate-y-1 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              {t("neft.servicesTitle")}
            </h3>

            <ul className="space-y-4 text-gray-700">
              <li className="px-4 py-3 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-red-600 transition cursor-pointer">
                {t("neft.mobileApp")}
              </li>
              <li className="px-4 py-3 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-red-600 transition cursor-pointer">
                {t("neft.transfer")}
              </li>
            </ul>
          </div>

          {/* Office Hours Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-orange-500 hover:-translate-y-1 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              {t("neft.officeHours")}
            </h3>

            <div className="flex justify-between text-gray-700 mb-4">
              <span>{t("neft.weekdays")}</span>
              <span className="font-medium">{t("neft.weekdayTime")}</span>
            </div>

            <div className="flex justify-between">
              <span>{t("neft.sunday")}</span>
              <span className="text-red-600 font-semibold">
                {t("neft.closed")}
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default NEFT;