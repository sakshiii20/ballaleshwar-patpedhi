// import React, { useState } from "react";
// import { MapPin, Phone, Mail } from "lucide-react";

// const branches = [
//   {
//     name: "Junnar Branch",
//     officer: " Mrs. Sadhana Narendra Tamboli",
//     phone: "9072724055",
//     email: "balljunnar@gmail.com",
//     address:
//       "Shop No. 1, Ground Floor, 25 O, Atharva Heights, Sarai Peth, T. Junnar District Pune.",
//   },
//   {
//     name: "Manchar Branch",
//     officer: "Mrs. Rupali Sandeep Kulwade",
//     phone: "9372724057",
//     email: "ballmanchar30@gmail.com",
//     address:
//       "Trimurti Complex, B Wing, 1st Floor, Gala No.3. Manchar, Tal. Ambegaon, Dist. Pune.",
//   },
//   {
//     name:"Bankarfata Branch",
//     officer: "Mr. Vasant Bajirao Gawade",
//     phone: "9372724059",
//     email: "ballbankarfata15@gmail.com",
//     address:
//       " Santkrupa Building, 1st Floor, Room No. 02, Bankarphata, Tal. Junnar, Dist. Pune.",
//   },
//   {
//     name: "Otur Branch",
//     officer: " Mr. Sandesh Ramesh Dongre",
//     phone: "9372724062",
//     email: " ballotur@gmail.com",
//     address:
//       "Quality Heights, Shop No. 2, 1st Floor, Near Otur Stand, Otur, Tal. Junnar, Dist. Pune.",
//   },
// ];

// const PuneBranch = () => {
//   return (
//     <div className="bg-gray-100 min-h-screen">

//       {/* HEADER */}
//       <div className="bg-gradient-to-r from-red-700 to-red-600 text-white py-16 text-center shadow-lg">
//         <h1 className="text-4xl font-bold tracking-wide">
//           Pune Branches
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
// export default PuneBranch;

import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

const PuneBranch = () => {

  const { t } = useTranslation();

  const branches = t("puneBranches.branches", { returnObjects: true });

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-red-700 to-red-600 text-white py-16 text-center shadow-lg">
        <h1 className="text-4xl font-bold tracking-wide">
          {t("puneBranches.title")}
        </h1>

        <p className="mt-3 text-sm opacity-90">
          {t("puneBranches.organization")}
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
        {t("puneBranches.branchOfficer")} : {branch.officer}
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

export default PuneBranch;