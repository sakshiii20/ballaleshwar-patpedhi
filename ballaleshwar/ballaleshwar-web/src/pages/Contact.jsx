// import React, { useState } from "react";
// import {
//   Clock,
//   MapPin,
//   Phone,
//   Mail,
//   CheckCircle,
// } from "lucide-react";

// const Contact = () => {
//   const [showPopup, setShowPopup] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setShowPopup(true);
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen">

//       {/* ================= HEADER ================= */}
//       <div className="relative h-[390px]">
//         <img
//           src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
//           alt="Contact Us"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-red-900/85 via-red-800/80 to-orange-600/70"></div>

//         <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white">
//           <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
//             Contact Us
//           </h1>
//           <p className="mt-4 max-w-2xl text-lg">
//             We’re here to help. Reach out to us anytime.
//           </p>
//         </div>
//       </div>

//       {/* ================= CONTACT SECTION ================= */}
//       <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">

//         {/* FORM */}
//         <div className="bg-white shadow-xl rounded-2xl p-8">
//           <h3 className="text-xl font-semibold mb-6">
//             If you have any questions, please ask.
//           </h3>

//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//               <Input label="Your Name" required />
//               <Input label="Email" type="email" required />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//               <Input label="Phone Number" />
//               <Input label="Your Topic" />
//             </div>

//             <div>
//               <label className="block mb-2 font-medium">
//                 If you have any questions, ask them here.
//               </label>
//               <textarea
//                 rows="4"
//                 required
//                 className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
//               />
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition duration-300"
//             >
//               Submit Form
//             </button>
//           </form>
//         </div>

//         {/* INFO PANEL */}
//         <div className="space-y-8">
//           <InfoItem
//             icon={Clock}
//             title="Working Hours"
//             text="Monday to Saturday: 10:00 to 6:00 | Sunday: Closed"
//           />

//           <InfoItem
//             icon={MapPin}
//             title="Administrative Office"
//             text="Nataraj Co-op. Housing Society Ltd., Shop No. 5A, Plot No. 15, Sector 4, Sanpada, Navi Mumbai 400705"
//           />

//           <InfoItem
//             icon={Phone}
//             title="Contact Us"
//             text="022-27750568 | 022-27750569"
//           />

//           <InfoItem
//             icon={Mail}
//             title="E-mail"
//             text="ballaleshwar18@yahoo.in"
//           />
//         </div>
//       </div>

//       {/* ================= SUCCESS POPUP ================= */}
//       {showPopup && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white rounded-2xl p-10 text-center shadow-2xl">
//             <CheckCircle size={60} className="text-green-500 mx-auto mb-4" />
//             <h2 className="text-2xl font-bold mb-2">
//               Submitted Successfully!
//             </h2>
//             <p className="mb-6">We will get back to you shortly.</p>
//             <button
//               onClick={() => setShowPopup(false)}
//               className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
//             >
//               Great!
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Contact;

// /* ================= INPUT COMPONENT ================= */
// const Input = ({ label, type = "text", required = false }) => {
//   return (
//     <div>
//       <label className="block mb-2 font-medium">{label}</label>
//       <input
//         type={type}
//         required={required}
//         className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
//       />
//     </div>
//   );
// };

// /* ================= INFO ITEM COMPONENT ================= */
// const InfoItem = ({ icon: Icon, title, text }) => {
//   return (
//     <div className="flex items-start gap-4">
//       <div className="bg-red-100 p-3 rounded-full">
//         <Icon className="text-red-600" size={22} />
//       </div>
//       <div>
//         <h4 className="font-semibold text-lg">{title}</h4>
//         <p className="text-gray-600 text-sm">{text}</p>
//       </div>
//     </div>
//   );
// };

import React, { useState } from "react";
import { Clock, MapPin, Phone, Mail, CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ================= HEADER ================= */}
      <div className="relative h-[390px]">
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
          alt="Contact Us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/85 via-red-800/80 to-orange-600/70"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white">
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
            {t("contactPage.header.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg">
            {t("contactPage.header.subtitle")}
          </p>
        </div>
      </div>

      {/* ================= CONTACT SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* FORM */}
        <div className="bg-white shadow-xl rounded-2xl p-8">
          <h3 className="text-xl font-semibold mb-6">
            {t("contactPage.form.heading")}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input label={t("contactPage.form.name")} required />
              <Input
                label={t("contactPage.form.email")}
                type="email"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input label={t("contactPage.form.phone")} />
              <Input label={t("contactPage.form.topic")} />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                {t("contactPage.form.messageLabel")}
              </label>
              <textarea
                rows="4"
                required
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              {t("contactPage.form.submit")}
            </button>
          </form>
        </div>

        {/* INFO PANEL */}
        <div className="space-y-8">
          <InfoItem
            icon={Clock}
            title={t("contactPage.info.workingHours")}
            text={t("contactPage.info.workingTime")}
          />

          <InfoItem
            icon={MapPin}
            title={t("contactPage.info.office")}
            text={t("contactPage.info.address")}
          />

          <InfoItem
            icon={Phone}
            title={t("contactPage.info.contact")}
            text={t("contactPage.info.phone")}
          />

          <InfoItem
            icon={Mail}
            title={t("contactPage.info.email")}
            text={t("contactPage.info.emailAddress")}
          />
        </div>
      </div>

      {/* ================= SUCCESS POPUP ================= */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-10 text-center shadow-2xl">
            <CheckCircle size={60} className="text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">
              {t("contactPage.popup.title")}
            </h2>
            <p className="mb-6">
              {t("contactPage.popup.message")}
            </p>
            <button
              onClick={() => setShowPopup(false)}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
            >
              {t("contactPage.popup.button")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;

/* ================= INPUT COMPONENT ================= */
const Input = ({ label, type = "text", required = false }) => {
  return (
    <div>
      <label className="block mb-2 font-medium">{label}</label>
      <input
        type={type}
        required={required}
        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
      />
    </div>
  );
};

/* ================= INFO ITEM COMPONENT ================= */
const InfoItem = ({ icon: Icon, title, text }) => {
  return (
    <div className="flex items-start gap-4">
      <div className="bg-red-100 p-3 rounded-full">
        <Icon className="text-red-600" size={22} />
      </div>
      <div>
        <h4 className="font-semibold text-lg">{title}</h4>
        <p className="text-gray-600 text-sm">{text}</p>
      </div>
    </div>
  );
};