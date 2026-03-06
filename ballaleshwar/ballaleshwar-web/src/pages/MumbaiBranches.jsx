// import React, { useState } from "react";
// import { MapPin, Phone, Mail } from "lucide-react";

// const branches = [
//   {
//     name: "Dongari Branch",
//     officer: "Mrs. Archana Dattatraya Thorat",
//     phone: "9372724051",
//     email: "dongribr.ballaleshwar@yahoo.in",
//     address:
//       "11/11 A, Amir Building, Narowji Hill Road No., Dongri (Noorbag)",
//   },
//   {
//     name: "Kanjurmarg Branch",
//     officer: "Mrs. Swati Satish Auti",
//     phone: "9372724053",
//     email: "ballkanjur98@diffmail.com",
//     address:
//       "Shop No. 8, God Colony, Annabhau Godbole Marg, Kanjurmarg (East), Mumbai",
//   },
//   {
//     name:"Ghatkopar Branch",
//     officer: "Mrs. Sunita Subhash Tamboli",
//     phone: "9372724054",
//     email: "ballghatkopar@gmail.com",
//     address:
//       "Patil Chawl, Room No. 3, Jawaharbhai Plot Near Hanuman Temple, R. B. Kadam Marg, Bhatwadi, Ghatkopar (W), Mumbai",
//   },
//   {
//     name: "Bhandup Branch",
//     officer: " Mr. Kundlik Baban Gholap",
//     phone: "9372724060",
//     email: "ballbhandup@gmail.com",
//     address:
//       "Shop No. 9, Hemapark Ko. Op. hey Sosa., B-Wing, Building No. 2, Veer Savarkar Marg, Bhandup (East), Mumbai",
//   },
// ];

// const MumbaiBranches = () => {
//   return (
//     <div className="bg-gray-100 min-h-screen">

//       {/* HEADER */}
//       <div className="bg-gradient-to-r from-red-700 to-red-600 text-white py-16 text-center shadow-lg">
//         <h1 className="text-4xl font-bold tracking-wide">
//           Mumbai Branches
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

// export default MumbaiBranches;
import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

const MumbaiBranches = () => {

  const { t } = useTranslation();

  // Get branches from JSON
  const branches = t("mumbaiBranches.branches", { returnObjects: true });

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-red-700 to-red-600 text-white py-16 text-center shadow-lg">
        <h1 className="text-4xl font-bold tracking-wide">
          {t("mumbaiBranches.title")}
        </h1>

        <p className="mt-3 text-sm opacity-90">
          {t("mumbaiBranches.organization")}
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
        {t("mumbaiBranches.branchOfficer")}: {branch.officer}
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

export default MumbaiBranches;