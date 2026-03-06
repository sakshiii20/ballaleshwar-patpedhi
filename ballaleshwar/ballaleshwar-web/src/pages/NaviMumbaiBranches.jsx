// import React, { useState } from "react";
// import { MapPin, Phone, Mail } from "lucide-react";

// const branches = [
//   {
//     name: "Sanpada Branch",
//     officer: "Varsha Jayaprakash Tamhane",
//     phone: "9372724052",
//     email: "ballsanpada@gmail.com",
//     address:
//       "Shop No. S-1, Ground Floor, Yashashree Plaza Sosa, Sector-8, Sanpada (East), Navi Mumbai",
//   },
//   {
//     name: "Kamothe Branch",
//     officer: "Mr. Mayur Anil Jagtap",
//     phone: "9372724058",
//     email: "ballkamothe@rediffmail.com",
//     address:
//       "Sur Malhar Co-op Society, Shop No.18, Sector-36, Plot 43, Kamothe, Navi Mumbai",
//   },
//   {
//     name: "Ghansoli Branch",
//     officer: "Mr. Nilesh Dattu Duraffe",
//     phone: "9372724063",
//     email: "ballghansoli@gmail.com",
//     address:
//       "Neelkanth Co-op Housing Society Ltd, Shop No.17, Plot 09, Opp Ghansoli Station",
//   },
//   {
//     name: "Nerul Branch",
//     officer: "Mrs. Kavita Nilesh Parkhe",
//     phone: "9372724056",
//     email: "ballaleshwarnerul@gmail.com",
//     address:
//       "Amrita Sadan Co-op Ho Soc, Shop No.4, Plot 13-14, Sector 22, Nerul (W)",
//   },
// ];

// const NaviMumbaiBranches = () => {
//   return (
//     <div className="bg-gray-100 min-h-screen">

//       {/* HEADER */}
//       <div className="bg-gradient-to-r from-red-700 to-red-600 text-white py-16 text-center shadow-lg">
//         <h1 className="text-4xl font-bold tracking-wide">
//           Navi Mumbai Branches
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
//           <Mail size={25} />
//           {branch.email}
//         </div>

//       </div>
//     </div>
//   );
// };
// export default NaviMumbaiBranches;

import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

const NaviMumbaiBranches = () => {

  const { t } = useTranslation();

  const branches = t("branches.list", { returnObjects: true });

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-red-700 to-red-600 text-white py-16 text-center shadow-lg">
        <h1 className="text-4xl font-bold tracking-wide">
          {t("branches.title")}
        </h1>

        <p className="mt-3 text-sm opacity-90">
          {t("branches.subtitle")}
        </p>
      </div>

      {/* BRANCH GRID */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          {branches.map((branch, index) => (
            <BranchCard key={index} branch={branch} officerLabel={t("branches.branchOfficer")} />
          ))}
        </div>
      </div>

    </div>
  );
};

const BranchCard = ({ branch, officerLabel }) => {

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 border border-gray-200">

      <div className="flex items-center gap-4 mb-4">
        <div className="bg-red-600 text-white p-3 rounded-full shadow-md">
          <MapPin size={20} />
        </div>

        <h2 className="text-xl font-semibold text-gray-800">
          {branch.name}
        </h2>
      </div>

      <p className="text-gray-700 font-medium mb-2">
        {officerLabel}: {branch.officer}
      </p>

      <p className="text-gray-500 text-sm mb-4">
        {branch.address}
      </p>

      <div className="flex gap-3 mt-4">

        <div className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-lg">
          <Phone size={16} />
          {branch.phone}
        </div>

        <div className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-2 rounded-lg">
          <Mail size={18} />
          {branch.email}
        </div>

      </div>

    </div>
  );
};

export default NaviMumbaiBranches;