// import React, { useState } from "react";
// import junnar1 from "../assets/imgal1.jpeg";
// import junnar2 from "../assets/imgal2.jpeg";
// import junnar3 from "../assets/imgal3.jpeg";
// import junnar4 from "../assets/imgal4.jpeg";
// import junnar5 from "../assets/imgal5.jpeg";
// import junnar6 from "../assets/imgal1.jpeg";

// import otur1 from "../assets/imgal6.jpeg";
// import otur2 from "../assets/imgal7.jpeg";
// import otur3 from "../assets/imgal8.jpeg";
// import otur4 from "../assets/imgal9.jpeg";
// import otur5 from "../assets/imgal10.jpeg";
// import otur6 from "../assets/imgal11.jpeg";

// const eventImages = [
//   "/images/event1.jpg",
//   "/images/event2.jpg",
//   "/images/event3.jpg",
// ];

// const junnarMeetingImages = [
//   junnar1,
//   junnar2,
//   junnar3,
//   junnar4,
//   junnar5,
//   junnar6,
// ];

// const oturEventImages = [
//   otur1,
//   otur2,
//   otur3,
//   otur4,
//   otur5,
//   otur6,
// ];
// const Gallery = () => {
//   const [activeTab, setActiveTab] = useState("events");

//   return (
//     <div className="min-h-screen bg-white">

//       {/* ===== HEADER ===== */}
//       <div className="bg-gradient-to-r from-red-700 via-orange-600 to-red-700 text-white py-16 text-center shadow-lg">
//         <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
//           Image Gallery
//         </h1>
//         <p className="mt-4 text-lg text-orange-100">
//           Explore our Events & Meetings
//         </p>
//       </div>

//       {/* ===== TABS ===== */}
//       <div className="flex justify-center mt-10 gap-6">
//         <button
//           onClick={() => setActiveTab("events")}
//           className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 
//             ${
//               activeTab === "events"
//                 ? "bg-red-700 text-white shadow-lg"
//                 : "bg-orange-100 text-red-700 hover:bg-orange-200"
//             }`}
//         >
//           Events
//         </button>

//         <button
//           onClick={() => setActiveTab("meetings")}
//           className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 
//             ${
//               activeTab === "meetings"
//                 ? "bg-red-700 text-white shadow-lg"
//                 : "bg-orange-100 text-red-700 hover:bg-orange-200"
//             }`}
//         >
//           Meetings
//         </button>
//       </div>

//       {/* ===== CONTENT AREA ===== */}
//       <div className="py-16 px-6 md:px-16">

//         {/* -------- EVENTS -------- */}
//         {activeTab === "events" && (
//   <div>

//     {/* Event Heading */}
//     <h2 className="text-3xl font-bold text-red-700 mb-8 text-center">
//       Otur Branch Inauguration Ceremony
//     </h2>

//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
//       {oturEventImages.map((img, index) => (
//         <div
//           key={index}
//           className="overflow-hidden rounded-2xl shadow-md group border-4 border-orange-100"
//         >
//           <img
//             src={img}
//             alt="Otur Event"
//             className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
//           />
//         </div>
//       ))}
//     </div>

//   </div>
// )}

//         {/* -------- MEETINGS -------- */}
//         {activeTab === "meetings" && (
//           <div>

//             {/* Group Heading */}
//             <h2 className="text-3xl font-bold text-red-700 mb-8 text-center">
//               Members Meeting in Junnar
//             </h2>

//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
//               {junnarMeetingImages.map((img, index) => (
//                 <div
//                   key={index}
//                   className="overflow-hidden rounded-2xl shadow-md group border-4 border-orange-100"
//                 >
//                   <img
//                     src={img}
//                     alt="Junnar Meeting"
//                     className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
//                   />
//                 </div>
//               ))}
//             </div>

//           </div>
//         )}

//       </div>

//     </div>
//   );
// };

// export default Gallery;

import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import junnar1 from "../assets/imgal1.jpeg";
import junnar2 from "../assets/imgal2.jpeg";
import junnar3 from "../assets/imgal3.jpeg";
import junnar4 from "../assets/imgal4.jpeg";
import junnar5 from "../assets/imgal5.jpeg";
import junnar6 from "../assets/imgal1.jpeg";

import otur1 from "../assets/imgal6.jpeg";
import otur2 from "../assets/imgal7.jpeg";
import otur3 from "../assets/imgal8.jpeg";
import otur4 from "../assets/imgal9.jpeg";
import otur5 from "../assets/imgal10.jpeg";
import otur6 from "../assets/imgal11.jpeg";

const eventImages = [
  "/images/event1.jpg",
  "/images/event2.jpg",
  "/images/event3.jpg",
];

const junnarMeetingImages = [
  junnar1,
  junnar2,
  junnar3,
  junnar4,
  junnar5,
  junnar6,
];

const oturEventImages = [
  otur1,
  otur2,
  otur3,
  otur4,
  otur5,
  otur6,
];

const Gallery = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("events");

  return (
    <div className="min-h-screen bg-white">

      {/* ===== HEADER ===== */}
      <div className="bg-gradient-to-r from-red-700 via-orange-600 to-red-700 text-white py-16 text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
          {t("gallery.title")}
        </h1>
        <p className="mt-4 text-lg text-orange-100">
          {t("gallery.subtitle")}
        </p>
      </div>

      {/* ===== TABS ===== */}
      <div className="flex justify-center mt-10 gap-6">
        <button
          onClick={() => setActiveTab("events")}
          className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 
            ${
              activeTab === "events"
                ? "bg-red-700 text-white shadow-lg"
                : "bg-orange-100 text-red-700 hover:bg-orange-200"
            }`}
        >
          {t("gallery.eventsTab")}
        </button>

        <button
          onClick={() => setActiveTab("meetings")}
          className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 
            ${
              activeTab === "meetings"
                ? "bg-red-700 text-white shadow-lg"
                : "bg-orange-100 text-red-700 hover:bg-orange-200"
            }`}
        >
          {t("gallery.meetingsTab")}
        </button>
      </div>

      {/* ===== CONTENT AREA ===== */}
      <div className="py-16 px-6 md:px-16">

        {/* -------- EVENTS -------- */}
        {activeTab === "events" && (
          <div>

            <h2 className="text-3xl font-bold text-red-700 mb-8 text-center">
              {t("gallery.oturEventHeading")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {oturEventImages.map((img, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl shadow-md group border-4 border-orange-100"
                >
                  <img
                    src={img}
                    alt="Otur Event"
                    className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
                  />
                </div>
              ))}
            </div>

          </div>
        )}

        {/* -------- MEETINGS -------- */}
        {activeTab === "meetings" && (
          <div>

            <h2 className="text-3xl font-bold text-red-700 mb-8 text-center">
              {t("gallery.junnarMeetingHeading")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {junnarMeetingImages.map((img, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl shadow-md group border-4 border-orange-100"
                >
                  <img
                    src={img}
                    alt="Junnar Meeting"
                    className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
                  />
                </div>
              ))}
            </div>

          </div>
        )}

      </div>

    </div>
  );
};

export default Gallery;