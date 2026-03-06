// import React, { useState } from "react";
// import { MapPin, Phone, Mail } from "lucide-react";

// const branches = [
//   {
//     name: "Kalyan Branch",
//     officer: "Mrs. Sangita Vijay Aher",
//     phone: "9372724061",
//     email: "kalyanballaleshwar@gmail.com",
//     address:
//       "Shiv Bhagyashree Apartment, Shop No. 3, Tisgaon Road, Mhasoba Chowk, Kalyan (East).",
//   },
//   {
//     name: "Badlapur Branch",
//     officer: "Mr. Aved Ashok Jadhav",
//     phone: "9372724064",
//     email: " bspbadlapur@gmail.com",
//     address:
//       "Office No. 13, Sai Prasad Building, 1st Floor, B-Wing, Above Sahakar Hotel, Badlapur (W)",
//   },
  
// ];

// const ThaneBranch = () => {
//   return (
//     <div className="bg-gray-100 min-h-screen">

//       {/* HEADER */}
//       <div className="bg-gradient-to-r from-red-700 to-red-600 text-white py-16 text-center shadow-lg">
//         <h1 className="text-4xl font-bold tracking-wide">
//           Thane Branches
//         </h1>
//         <p className="mt-3 text-sm opacity-90">
//           Ballaleshwar Patpedhi Ltd.
//         </p>
//       </div>

//       {/* BRANCH GRID */}
//       <div className="max-w-6xl mx-auto px-6 py-16">
//         <div className="grid md:grid-cols-2 gap-10">
//           {branches.map((branch, index) => (
//             <BranchCard key={index} branch={branch} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// // const BranchCard = ({ branch }) => {
// //   const [showPhone, setShowPhone] = useState(false);
// //   const [showEmail, setShowEmail] = useState(false);

// //   return (
// //     <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 border border-gray-200">

// //       {/* ICON + NAME */}
// //       <div className="flex items-center gap-4 mb-4">
// //         <div className="bg-red-600 text-white p-3 rounded-full shadow-md">
// //           <MapPin size={20} />
// //         </div>
// //         <h2 className="text-xl font-semibold text-gray-800">
// //           {branch.name}
// //         </h2>
// //       </div>

// //       {/* OFFICER */}
// //       <p className="text-gray-700 font-medium mb-2">
// //         Branch Officer: {branch.officer}
// //       </p>

// //       {/* ADDRESS */}
// //       <p className="text-gray-500 text-sm mb-4">
// //         {branch.address}
// //       </p>

// //       {/* BUTTONS */}
// //       <div className="flex gap-3 mt-4">

// //         {/* PHONE BUTTON */}
// //         <button
// //           onClick={() => setShowPhone(!showPhone)}
// //           className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
// //         >
// //           <Phone size={16} />
// //           {showPhone ? branch.phone : "Show Phone"}
// //         </button>

// //         {/* EMAIL BUTTON */}
// //         <button
// //           onClick={() => setShowEmail(!showEmail)}
// //           className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-2 rounded-lg hover:bg-black transition"
// //         >
// //           <Mail size={16} />
// //           {showEmail ? branch.email : "Show Email"}
// //         </button>

// //       </div>
// //     </div>
// //   );
// // };
// const BranchCard = ({ branch }) => {
//   return (
//     <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 border border-gray-200">

//       {/* ICON + NAME */}
//       <div className="flex items-center gap-4 mb-4">
//         <div className="bg-red-600 text-white p-3 rounded-full shadow-md">
//           <MapPin size={20} />
//         </div>
//         <h2 className="text-xl font-semibold text-gray-800">
//           {branch.name}
//         </h2>
//       </div>

//       {/* OFFICER */}
//       <p className="text-gray-700 font-medium mb-2">
//         Branch Officer: {branch.officer}
//       </p>

//       {/* ADDRESS */}
//       <p className="text-gray-500 text-sm mb-4">
//         {branch.address}
//       </p>

//       {/* CONTACT INFO */}
//       <div className="flex gap-3 mt-4">

//         {/* PHONE */}
//         <div className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-lg">
//           <Phone size={16} />
//           {branch.phone}
//         </div>

//         {/* EMAIL */}
//         <div className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-2 rounded-lg">
//           <Mail size={16} />
//           {branch.email}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default ThaneBranch;

import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

const ThaneBranch = () => {

  const { t } = useTranslation();

  const branches = t("thaneBranches.branches", { returnObjects: true });

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-red-700 to-red-600 text-white py-16 text-center shadow-lg">
        <h1 className="text-4xl font-bold tracking-wide">
          {t("thaneBranches.title")}
        </h1>

        <p className="mt-3 text-sm opacity-90">
          {t("thaneBranches.organization")}
        </p>
      </div>

      {/* BRANCH GRID */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10">

          {branches.map((branch, index) => (
            <BranchCard key={index} branch={branch} t={t} />
          ))}

        </div>
      </div>
    </div>
  );
};

const BranchCard = ({ branch, t }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 border border-gray-200">

      {/* ICON + NAME */}
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-red-600 text-white p-3 rounded-full shadow-md">
          <MapPin size={20} />
        </div>

        <h2 className="text-xl font-semibold text-gray-800">
          {branch.name}
        </h2>
      </div>

      {/* OFFICER */}
      <p className="text-gray-700 font-medium mb-2">
        {t("thaneBranches.branchOfficer")}: {branch.officer}
      </p>

      {/* ADDRESS */}
      <p className="text-gray-500 text-sm mb-4">
        {branch.address}
      </p>

      {/* CONTACT */}
      <div className="flex gap-3 mt-4">

        {/* PHONE */}
        <div className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-lg">
          <Phone size={16} />
          {branch.phone}
        </div>

        {/* EMAIL */}
        <div className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-2 rounded-lg">
          <Mail size={16} />
          {branch.email}
        </div>

      </div>
    </div>
  );
};

export default ThaneBranch;