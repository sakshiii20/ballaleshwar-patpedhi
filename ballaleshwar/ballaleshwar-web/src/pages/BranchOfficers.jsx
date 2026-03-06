// import React from "react";
// import branchOfficer1 from "../assets/brachoff1.jpeg";
// import branchOfficer2 from "../assets/branchoff2.jpeg";
// import branchOfficer3 from "../assets/branchoff3.jpeg";
// import branchOfficer4 from "../assets/branchoff4.jpeg";
// import branchOfficer5 from "../assets/branchoff5.jpeg";
// import branchOfficer6 from "../assets/branchoff6.png";
// import branchOfficer7 from "../assets/branchoff7.jpeg";
// import branchOfficer8 from "../assets/branchoff8.jpeg";
// import branchOfficer9 from "../assets/branchoff9.jpeg";
// import branchOfficer10 from "../assets/branchoff10.jpeg";
// import branchOfficer11 from "../assets/branchoff11.jpeg";
// import branchOfficer12 from "../assets/branchoff12.jpeg";
// import branchOfficer13 from "../assets/branchoff13.jpeg";
// import branchOfficer14 from "../assets/branchoff14.jpeg";
// import branchOfficer15 from "../assets/branchoff15.jpeg";
// import branchOfficer16 from "../assets/branchoff16.jpg";
// import branchOfficer17 from "../assets/brachoff17.jpg";
// import branchOfficer18 from "../assets/branchoff18.png";


// const branchOfficers = [
//   {
//     id: 1,
//     name: "Mr. Sachin Ganpat Bhore",
//     designation: "Loan Officer",
//     img: branchOfficer1,
//   },
//   {
//     id: 2,
//     name: "Mr. Satish Damodar More",
//     designation: "Temp. Recovery Officer",
//     img: branchOfficer2,
//   },
//   {
//     id: 3,
//     name: "Mrs. Sangeeta Vijay Aher",
//     designation: "Branch Manager",
//     img: branchOfficer3,
//   },
//   {
//     id: 4,
//     name: "Mr. Kundlik Baban Gholap",
//     designation: "Branch Manager",
//    img: branchOfficer4,
//   },
//   {
//     id: 5,
//     name: "Mr. Sachin Nandaram Tamboli",
//     designation: "Branch Manager",
//    img: branchOfficer5,
//   },
  
//   {
//     id: 6,
//     name: "Mrs. Swati Satish Auti",
//     designation: "Branch Manager",
//    img: branchOfficer6,
//   },
  
//   {
//     id: 7,
//     name: "Mrs. Sadhana Narendra Tamboli",
//     designation: "Branch Manager",
//    img: branchOfficer7,
//   },
//   {
//     id: 8,
//     name: "Swati Mahendra Murade",
//     designation: "Branch Manager",
//    img: branchOfficer8,
//   },
//   {
//     id: 9,
//     name: "Mrs. Sunita Subhash Tamboli",
//     designation: "Branch Manager",
//    img: branchOfficer9,
//   },
//   {
//     id: 10,
//     name: "Mrs. Kavita Nilesh Parkhe",
//     designation: "Branch Manager",
//    img: branchOfficer10,
//   },
//   {
//     id: 11,
//     name: "Mr. Nilesh Dattu Durafe",
//     designation: "Branch Manager",
//    img: branchOfficer11,
//   },
//   {
//     id: 12,
//     name: "Mrs. Rupali Sandeep Kulwade",
//     designation: "Branch Manager",
//    img: branchOfficer12,
//   },
//   {
//     id: 13,
//     name: "Mrs.Archana Dattatreya Thorat",
//     designation: "Branch Manager",
//    img: branchOfficer13,
//   },

//   {
//     id: 14,
//     name: "Mr. Mayur Anil Jagtap",
//     designation: "Branch Manager",
//    img: branchOfficer14,
//   },
//   {
//     id: 15,
//     name: "Varsha Jayaprakash Tamhane",
//     designation: "Branch Manager",
//    img: branchOfficer15,
//   },
//   {
//     id: 16,
//     name: "Mr. Vasant Bajirao Gawade",
//     designation: "Branch Manager",
//    img: branchOfficer16,
//   },{
//     id: 17,
//     name: "Mr. Sandesh Ramesh Dongre",
//     designation: "Branch Manager",
//    img: branchOfficer17,
//   },{
//     id: 18,
//     name: "Mr. Aved Ashok Jadhav",
//     designation: "Branch Manager",
//    img: branchOfficer18,
//   },
  
//  ];

// const BranchOfficers = () => {
//   return (
//     <div className="min-h-screen bg-white py-14 px-6">

//       {/* Page Heading */}
//       <div className="text-center mb-14">
//         <h1 className="text-4xl font-bold text-gray-800">
//           Branch Officer Board
//         </h1>
//         <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
//         <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
//           Meet our dedicated branch officers leading operations across all branches.
//         </p>
//       </div>

//       {/* Officers Grid */}
//       <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
//         {branchOfficers.map((officer) => (
//           <div
//             key={officer.id}
//             className="bg-gray-100 rounded-2xl shadow-md p-6 text-center border hover:border-orange-400 hover:shadow-xl transition duration-300 hover:-translate-y-2"
//           >
//             <img
//               src={officer.img}
//               alt={officer.name}
//               className="w-36 h-44 mx-auto rounded-2xl object-cover border-4 border-gray-200 mb-4"
//             />
//             <h2 className="text-md font-semibold text-gray-800">
//               {officer.name}
//             </h2>
//             <p className="text-sm text-orange-500 mt-1 font-medium">
//               {officer.designation}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BranchOfficers;


import React from "react";
import { useTranslation } from "react-i18next";

import branchOfficer1 from "../assets/brachoff1.jpeg";
import branchOfficer2 from "../assets/branchoff2.jpeg";
import branchOfficer3 from "../assets/branchoff3.jpeg";
import branchOfficer4 from "../assets/branchoff4.jpeg";
import branchOfficer5 from "../assets/branchoff5.jpeg";
import branchOfficer6 from "../assets/branchoff6.png";
import branchOfficer7 from "../assets/branchoff7.jpeg";
import branchOfficer8 from "../assets/branchoff8.jpeg";
import branchOfficer9 from "../assets/branchoff9.jpeg";
import branchOfficer10 from "../assets/branchoff10.jpeg";
import branchOfficer11 from "../assets/branchoff11.jpeg";
import branchOfficer12 from "../assets/branchoff12.jpeg";
import branchOfficer13 from "../assets/branchoff13.jpeg";
import branchOfficer14 from "../assets/branchoff14.jpeg";
import branchOfficer15 from "../assets/branchoff15.jpeg";
import branchOfficer16 from "../assets/branchoff16.jpg";
import branchOfficer17 from "../assets/brachoff17.jpg";
import branchOfficer18 from "../assets/branchoff18.png";

const BranchOfficers = () => {
  const { t } = useTranslation();

  const branchOfficers = [
    { id: 1, name: t("branchOfficers.names.1"), designation: t("branchOfficers.designations.loanOfficer"), img: branchOfficer1 },
    { id: 2, name: t("branchOfficers.names.2"), designation: t("branchOfficers.designations.tempRecoveryOfficer"), img: branchOfficer2 },
    { id: 3, name: t("branchOfficers.names.3"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer3 },
    { id: 4, name: t("branchOfficers.names.4"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer4 },
    { id: 5, name: t("branchOfficers.names.5"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer5 },
    { id: 6, name: t("branchOfficers.names.6"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer6 },
    { id: 7, name: t("branchOfficers.names.7"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer7 },
    { id: 8, name: t("branchOfficers.names.8"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer8 },
    { id: 9, name: t("branchOfficers.names.9"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer9 },
    { id: 10, name: t("branchOfficers.names.10"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer10 },
    { id: 11, name: t("branchOfficers.names.11"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer11 },
    { id: 12, name: t("branchOfficers.names.12"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer12 },
    { id: 13, name: t("branchOfficers.names.13"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer13 },
    { id: 14, name: t("branchOfficers.names.14"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer14 },
    { id: 15, name: t("branchOfficers.names.15"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer15 },
    { id: 16, name: t("branchOfficers.names.16"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer16 },
    { id: 17, name: t("branchOfficers.names.17"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer17 },
    { id: 18, name: t("branchOfficers.names.18"), designation: t("branchOfficers.designations.branchManager"), img: branchOfficer18 },
  ];

  return (
    <div className="min-h-screen bg-white py-14 px-6">

      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-800">
          {t("branchOfficers.title")}
        </h1>
        <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          {t("branchOfficers.description")}
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
        {branchOfficers.map((officer) => (
          <div
            key={officer.id}
            className="bg-gray-100 rounded-2xl shadow-md p-6 text-center border hover:border-orange-400 hover:shadow-xl transition duration-300 hover:-translate-y-2"
          >
            <img
              src={officer.img}
              alt={officer.name}
              className="w-36 h-44 mx-auto rounded-2xl object-cover border-4 border-gray-200 mb-4"
            />
            <h2 className="text-md font-semibold text-gray-800">
              {officer.name}
            </h2>
            <p className="text-sm text-orange-500 mt-1 font-medium">
              {officer.designation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BranchOfficers;