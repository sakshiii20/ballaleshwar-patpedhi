// import React from "react";

// const MobileApp = () => {
//   return (
//     <div className="bg-gray-100 min-h-screen">

//       {/* ================= HEADER ================= */}
//       <div className="bg-gradient-to-r from-red-700 via-orange-600 to-red-700 text-white py-20 text-center">
//         <h1 className="text-4xl md:text-5xl font-bold mb-4">
//           Mobile Banking App
//         </h1>
//         <p className="text-lg text-orange-100">
//           Experience secure, fast and smart banking from the comfort of your home.
//         </p>
//       </div>

//       {/* ================= MAIN CONTENT ================= */}
//       <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">

//         {/* DESCRIPTION */}
//         <div className="bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition duration-300">
//           <p className="text-gray-700 leading-relaxed text-lg">
//             Mobile app means mobile banking. Mobile banking is a new way of doing business and this will eliminate the need to carry cash or visit the bank for work.
//             <br /><br />
//             If you want to know your account balance, withdraw cash or transfer money, you can use this Ballaleshwar mobile app (mobile banking) and you will not need to visit the bank.
//             <br /><br />
//             With this app, you can pay money, withdraw money, check account balance, pay bills, etc., even from the comfort of your home.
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
//               <span>Monday - Saturday</span>
//               <span className="font-medium">10:00 AM - 6:00 PM</span>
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

// export default MobileApp;

import React from "react";
import { useTranslation } from "react-i18next";

const MobileApp = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* ================= HEADER ================= */}
      <div className="bg-gradient-to-r from-red-700 via-orange-600 to-red-700 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {t("mobile.title")}
        </h1>
        <p className="text-lg text-orange-100">
          {t("mobile.subtitle")}
        </p>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">

        {/* DESCRIPTION */}
        <div className="bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition duration-300">
          <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
            {t("mobile.description")}
          </p>
        </div>

        {/* CARDS SECTION */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Service Facilities Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-red-600 hover:-translate-y-1 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              {t("mobile.servicesTitle")}
            </h3>

            <ul className="space-y-4 text-gray-700">
              <li className="px-4 py-3 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-red-600 transition cursor-pointer">
                {t("mobile.mobileApp")}
              </li>
              <li className="px-4 py-3 bg-gray-50 rounded-lg hover:bg-red-50 hover:text-red-600 transition cursor-pointer">
                {t("mobile.transfer")}
              </li>
            </ul>
          </div>

          {/* Office Hours Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-orange-500 hover:-translate-y-1 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              {t("mobile.officeHours")}
            </h3>

            <div className="flex justify-between text-gray-700 mb-4">
              <span>{t("mobile.weekdays")}</span>
              <span className="font-medium">{t("mobile.weekdayTime")}</span>
            </div>

            <div className="flex justify-between">
              <span>{t("mobile.sunday")}</span>
              <span className="text-red-600 font-semibold">
                {t("mobile.closed")}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MobileApp;