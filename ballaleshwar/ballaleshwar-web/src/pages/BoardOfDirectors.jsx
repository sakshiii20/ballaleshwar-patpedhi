// import React from "react";
// import founderImg from "../assets/founder.jpeg";
// import chairman from "../assets/chairman1.jpeg";
// import vicechairman from "../assets/vice_chairman.jpeg";
// import director1 from "../assets/director1.jpeg";
// import director2 from "../assets/director2.jpeg";
// import director3 from "../assets/director3.jpeg";
// import director4 from "../assets/director4.jpeg";
// import director5 from "../assets/director5.jpeg";
// import director6 from "../assets/director6.jpeg";
// import director8 from "../assets/director8.jpeg";
// import director9 from "../assets/director9.jpeg";
// import director10 from "../assets/director10.jpeg";
// import director11 from "../assets/director11.jpeg";
// import director12 from "../assets/director12.jpeg";
// import director13 from "../assets/director13.jpeg";
// import director14 from "../assets/director14.jpeg";
// //import director15 from "../assets/director15.jpeg";
// import director16 from "../assets/director16.jpeg";
// import director17 from "../assets/director17.jpeg";
// import director18 from "../assets/director18.jpeg";



// const founder = {
//   name: "Late Jaywantsheth Chimaji Dongre",
//   designation: "Founder :- Ballaleshwar Coperative Credit Union Limited",
//   img: founderImg,
// };

// const directors = [
//   { id: 2, name: "Mr. Anand Sabaji Gawade", designation: "Chairman", img: chairman },
//   { id: 3, name: "Mr. Bhagwan Bhivaram Shete", designation: "Vice Chairman", img: vicechairman },
//   { id: 4, name: "Mr. Suresh Sabaji Gawade", designation: "Director", img:director1 },
//   { id: 5, name: "Mr. Baburao Chimaji Dongre", designation: "Director", img: director2 },
//   { id: 6, name: "Mr. Vasant Maruti Gawade", designation: "Director", img: director3},
//   { id: 7, name: "Mr. Manohar Chimaji Dongre", designation: "Director", img: director4 },
//   { id: 8, name: "Mr. Damaji Nana Dongre", designation: "Director", img: director5 },
//   { id: 9, name: "Mr. Ramesh Yashwant Dhumal ", designation: "Director", img: director6 },
//   { id: 10, name: "Mr. Sharad Ganuji Dongre", designation: "Director", img: "" },
//   { id: 11, name: "Mr. Narendra Balchandra Tamboli", designation: "Director", img: director8},
//   { id: 12, name: "Mr. Jagannath Bhimaji Date", designation: "Director", img: director9 },
//   { id: 13, name: "Mr. Umesh Jaywant Dongre", designation: "Director", img: director10 },
//   { id: 14, name: "Mr. Daivat Ramchandra Dongre", designation: "Director", img: director11 },
//   { id: 15, name: "Mr. Balasaheb Vitthal Dongre", designation: "Director", img: director12 },
//   { id: 16, name: "Mr. Pradeep Kashinath Navale", designation: "Director", img: director13 },
//   { id: 17, name: "Mrs. Neeta Anand Gawade", designation: "Director", img: director14},
//   { id: 18, name: "Mrs. Sunita Ramesh Dongre", designation: "Director", img:"" },
//   { id: 19, name: "Mr. Khandu Bhaurao Aher", designation: " Expert Director", img: director16 },
//   { id: 20, name: "Mr. Harshal Devram Aher", designation: "Expert Director", img: director17 },
//   { id: 21, name: "Mr. Sanjay Shivaji Ghogre", designation: "General Manager", img: director18 },
// ];

// const BoardOfDirectors = () => {
//   return (
//     <div className="min-h-screen bg-white py-14 px-6">

//       {/* Page Heading */}
//       <div className="text-center mb-14">
//         <h1 className="text-4xl font-bold text-gray-800">
//           Board of Directors
//         </h1>
//         <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
//       </div>

//       {/* Founder Section */}
//       <div className="flex justify-center mb-20">
//         <div className="bg-gray-100 rounded-3xl shadow-xl p-10 text-center w-full max-w-md border-t-4 border-orange-500 hover:shadow-2xl transition duration-300">
//           <img
//             src={founder.img}
//             alt={founder.name}
//             className="w-36 h-43 mx-auto rounded-full object-cover border-4 border-orange-400 mb-6"
//           />
//           <h2 className="text-2xl font-bold text-gray-800">
//             {founder.name}
//           </h2>
//           <p className="text-orange-600 font-semibold mt-2">
//             {founder.designation}
//           </p>
//         </div>
//       </div>

//       {/* Directors Grid */}
//       <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//         {directors.map((director) => (
//           <div
//             key={director.id}
//             className="bg-gray-100 rounded-2xl shadow-md p-6 text-center border hover:border-orange-400 hover:shadow-xl transition duration-300"
//           >
//             <img
//               src={director.img}
//               alt={director.name}
//               className="w-35 h-48 mx-auto rounded-2xl object-cover border-4 border-gray-200 mb-4"
//             />
//             <h2 className="text-md font-semibold text-gray-800">
//               {director.name}
//             </h2>
//             <p className="text-sm text-orange-500 mt-1 font-medium">
//               {director.designation}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BoardOfDirectors;

import React from "react";
import { useTranslation } from "react-i18next";

import founderImg from "../assets/founder.jpeg";
import chairman from "../assets/chairman1.jpeg";
import vicechairman from "../assets/vice_chairman.jpeg";
import director1 from "../assets/director1.jpeg";
import director2 from "../assets/director2.jpeg";
import director3 from "../assets/director3.jpeg";
import director4 from "../assets/director4.jpeg";
import director5 from "../assets/director5.jpeg";
import director6 from "../assets/director6.jpeg";
import director8 from "../assets/director8.jpeg";
import director9 from "../assets/director9.jpeg";
import director10 from "../assets/director10.jpeg";
import director11 from "../assets/director11.jpeg";
import director12 from "../assets/director12.jpeg";
import director13 from "../assets/director13.jpeg";
import director14 from "../assets/director14.jpeg";
import director16 from "../assets/director16.jpeg";
import director17 from "../assets/director17.jpeg";
import director18 from "../assets/director18.jpeg";

const BoardOfDirectors = () => {

const { t } = useTranslation();

const founder = {
  name: t("board.founder.name"),
  designation: t("board.founder.designation"),
  img: founderImg,
};

const directors = [
  { id: 2, name: t("board.directors.2.name"), designation: t("board.directors.2.designation"), img: chairman },
  { id: 3, name: t("board.directors.3.name"), designation: t("board.directors.3.designation"), img: vicechairman },
  { id: 4, name: t("board.directors.4.name"), designation: t("board.directors.4.designation"), img: director1 },
  { id: 5, name: t("board.directors.5.name"), designation: t("board.directors.5.designation"), img: director2 },
  { id: 6, name: t("board.directors.6.name"), designation: t("board.directors.6.designation"), img: director3 },
  { id: 7, name: t("board.directors.7.name"), designation: t("board.directors.7.designation"), img: director4 },
  { id: 8, name: t("board.directors.8.name"), designation: t("board.directors.8.designation"), img: director5 },
  { id: 9, name: t("board.directors.9.name"), designation: t("board.directors.9.designation"), img: director6 },
  { id: 10, name: t("board.directors.10.name"), designation: t("board.directors.10.designation"), img: "" },
  { id: 11, name: t("board.directors.11.name"), designation: t("board.directors.11.designation"), img: director8 },
  { id: 12, name: t("board.directors.12.name"), designation: t("board.directors.12.designation"), img: director9 },
  { id: 13, name: t("board.directors.13.name"), designation: t("board.directors.13.designation"), img: director10 },
  { id: 14, name: t("board.directors.14.name"), designation: t("board.directors.14.designation"), img: director11 },
  { id: 15, name: t("board.directors.15.name"), designation: t("board.directors.15.designation"), img: director12 },
  { id: 16, name: t("board.directors.16.name"), designation: t("board.directors.16.designation"), img: director13 },
  { id: 17, name: t("board.directors.17.name"), designation: t("board.directors.17.designation"), img: director14 },
  { id: 18, name: t("board.directors.18.name"), designation: t("board.directors.18.designation"), img: "" },
  { id: 19, name: t("board.directors.19.name"), designation: t("board.directors.19.designation"), img: director16 },
  { id: 20, name: t("board.directors.20.name"), designation: t("board.directors.20.designation"), img: director17 },
  { id: 21, name: t("board.directors.21.name"), designation: t("board.directors.21.designation"), img: director18 },
];

return (
<div className="min-h-screen bg-white py-14 px-6">

<div className="text-center mb-14">
<h1 className="text-4xl font-bold text-gray-800">
{t("board.title")}
</h1>
<div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
</div>

<div className="flex justify-center mb-20">
<div className="bg-gray-100 rounded-3xl shadow-xl p-10 text-center w-full max-w-md border-t-4 border-orange-500 hover:shadow-2xl transition duration-300">
<img
src={founder.img}
alt={founder.name}
className="w-36 h-43 mx-auto rounded-full object-cover border-4 border-orange-400 mb-6"
/>
<h2 className="text-2xl font-bold text-gray-800">
{founder.name}
</h2>
<p className="text-orange-600 font-semibold mt-2">
{founder.designation}
</p>
</div>
</div>

<div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
{directors.map((director) => (
<div
key={director.id}
className="bg-gray-100 rounded-2xl shadow-md p-6 text-center border hover:border-orange-400 hover:shadow-xl transition duration-300"
>
<img
src={director.img}
alt={director.name}
className="w-35 h-48 mx-auto rounded-2xl object-cover border-4 border-gray-200 mb-4"
/>
<h2 className="text-md font-semibold text-gray-800">
{director.name}
</h2>
<p className="text-sm text-orange-500 mt-1 font-medium">
{director.designation}
</p>
</div>
))}
</div>

</div>
);
};

export default BoardOfDirectors;