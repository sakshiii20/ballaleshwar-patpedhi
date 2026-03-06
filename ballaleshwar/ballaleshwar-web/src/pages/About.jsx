// import React, { useEffect, useState } from "react";
// import chairman from "../assets/chairman1.jpeg";
// import vicechairman from "../assets/vice_chairman.jpeg";
// import director1 from "../assets/director1.jpeg";
// import director2 from "../assets/director2.jpeg";
// import Logo from "../assets/Logo.jpeg";
// import {
//   Users,
//   IndianRupee,
//   GitBranch,
//   Award,
//   Target,
//   Eye,
// } from "lucide-react";

// const About = () => {
//   const stats = [   
//     { icon: Users, value: 24522, label: "Active Members" },
//     { icon: IndianRupee, value: 1500000000, label: "Business Turnover (₹)" },
//     { icon: GitBranch, value: 14, label: "Branches" },
//     { icon: Award, value: 25, label: "Years of Excellence" },
//   ];

//   return (
//     <div className="bg-gray-50 text-gray-700">

//       {/* ================= HERO ================= */}
//       <div className="relative h-[400px]">
//         <img
//           src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=1500&q=80"
//           alt="About Us"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-black/70"></div>

//         <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
//           <h1 className="text-4xl md:text-6xl font-bold">
//             Our Legacy of Trust
//           </h1>
         
//         </div>
//       </div>

//       {/* ================= HISTORY SECTION ================= */}
//       <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//         <div className="bg-white shadow-xl rounded-2xl p-8 text-center">
//           <img
//             src={Logo}
//             alt= "../assets/Logo.jpeg"
//             className="mx-auto max-w-[250px]"
//           />
//           <p className="mt-6 italic">Established 1998</p>
//         </div>

//         <div>
//           <h2 className="text-3xl font-bold text-red-600 mb-4">
//             The History of Ballaleshwar
//           </h2>
//           <div className="w-16 h-1 bg-orange-500 mb-6"></div>

//           <p className="mb-4">
//             Originating from Ballalwadi, our organization was named after the
//             village deity, Ballaleshwar. Founded in 1998, we began with a small
//             group of activists and Mumbai Port Trust employees committed to
//             local growth.
//           </p>
//           <p>
//             From a humble beginning with 529 members and 1 Crore business, we
//             have evolved into a technology-driven leader with 12 branches across
//             Maharashtra, fully computerized and adopting modern CBS systems.
//           </p>
//         </div>
//       </div>

//       {/* ================= STATS SECTION ================= */}
//       <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-16">
//         <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
//           {stats.map((item, index) => (
//             <StatCard key={index} {...item} />
//           ))}
//         </div>
//       </div>

//       {/* ================= MISSION & VISION ================= */}
//       <div className="max-w-7xl mx-auto px-6 py-20">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold text-red-600">
//             Our Mission & Vision
//           </h2>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//           <div className="bg-white shadow-lg rounded-2xl p-8 border-b-4 border-orange-500 hover:translate-y-[-10px] transition">
//             <Target className="text-red-600 mb-4" size={50} />
//             <h3 className="text-xl font-bold mb-3">Our Mission</h3>
//             <p>
//               To provide our customers with a full range of high-quality
//               financial services, fostering economic growth and stability for
//               every member of our society.
//             </p>
//           </div>

//           <div className="bg-white shadow-lg rounded-2xl p-8 border-b-4 border-orange-500 hover:translate-y-[-10px] transition">
//             <Eye className="text-red-600 mb-4" size={50} />
//             <h3 className="text-xl font-bold mb-3">Vision 2025</h3>
//             <p>
//               We are on a successful journey towards reaching a business
//               milestone of ₹175 Crores by the year 2024-2025, while maintaining
//               our leadership in modern banking technology.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* ================= BOARD OF DIRECTORS ================= */}
//       <div className="bg-gray-100 py-20">
//         <div className="max-w-7xl mx-auto px-6 text-center">
//           <h2 className="text-3xl font-bold text-red-600 mb-4">
//             Board of Directors
//           </h2>
//           <p className="mb-12">
//             The visionaries leading us towards a digital future.
//           </p>

//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//             <TeamCard
//               name="Mr. Anand Sabaji Gawade"
//               role="Chairman"
//               img={chairman}
//             />
//             <TeamCard
//               name="Mr. Bhagwan Bhivaram Shete"
//               role="Vice Chairman"
//               img={vicechairman}
//             />
//             <TeamCard
//               name="Mr. Suresh Sabaji Gawade"
//               role="Director"
//               img={director1}
//             />
//             <TeamCard
//               name="Mr. Baburao Chimaji Dongre"
//               role="Director"
//               img={director2}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;

// /* ================= STAT CARD ================= */
// const StatCard = ({ icon: Icon, value, label }) => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     const duration = 2000;
//     const increment = value / (duration / 20);

//     const counter = setInterval(() => {
//       start += increment;
//       if (start >= value) {
//         start = value;
//         clearInterval(counter);
//       }
//       setCount(Math.floor(start));
//     }, 20);

//     return () => clearInterval(counter);
//   }, [value]);

//   return (
//     <div>
//       <Icon size={40} className="mx-auto mb-4 opacity-80" />
//       <h3 className="text-3xl font-bold">
//         {count.toLocaleString()}
//       </h3>
//       <p>{label}</p>
//     </div>
//   );
// };

// /* ================= TEAM CARD ================= */
// const TeamCard = ({ name, role, img }) => {
//   return (
//     <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition">
//       <img
//         src={img}
//         alt={name}
//         className="w-full h-[370px] object-cover border-b-4 border-red-600"
//       />
//       <div className="p-5">
//         <h4 className="text-red-600 font-semibold">{name}</h4>
//         <p className="text-gray-500 text-sm uppercase">{role}</p>
//       </div>
//     </div>
//   );
// };

import React, { useEffect, useState } from "react";
import chairman from "../assets/chairman1.jpeg";
import vicechairman from "../assets/vice_chairman.jpeg";
import director1 from "../assets/director1.jpeg";
import director2 from "../assets/director2.jpeg";
import Logo from "../assets/Logo.jpeg";
import {
  Users,
  IndianRupee,
  GitBranch,
  Award,
  Target,
  Eye,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  const stats = [
    { icon: Users, value: 24522, label: t("aboutPage.stats.members") },
    { icon: IndianRupee, value: 1500000000, label: t("aboutPage.stats.turnover") },
    { icon: GitBranch, value: 14, label: t("aboutPage.stats.branches") },
    { icon: Award, value: 25, label: t("aboutPage.stats.years") },
  ];

  return (
    <div className="bg-gray-50 text-gray-700">

      {/* HERO */}
      <div className="relative h-[400px]">
        <img
          src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=1500&q=80"
          alt="About"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-white">
          <h1 className="text-4xl md:text-6xl font-bold">
            {t("aboutPage.hero.title")}
          </h1>
        </div>
      </div>

      {/* HISTORY */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="bg-white shadow-xl rounded-2xl p-8 text-center">
          <img src={Logo} alt="Logo" className="mx-auto max-w-[250px]" />
          <p className="mt-6 italic">
            {t("aboutPage.history.established")}
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            {t("aboutPage.history.title")}
          </h2>
          <p className="mb-4">
            {t("aboutPage.history.paragraph1")}
          </p>
          <p>
            {t("aboutPage.history.paragraph2")}
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((item, index) => (
            <StatCard key={index} {...item} />
          ))}
        </div>
      </div>

      {/* MISSION & VISION */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-red-600 text-center mb-12">
          {t("aboutPage.missionVision.sectionTitle")}
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white shadow-lg rounded-2xl p-8 border-b-4 border-orange-500">
            <Target className="text-red-600 mb-4" size={50} />
            <h3 className="text-xl font-bold mb-3">
              {t("aboutPage.missionVision.missionTitle")}
            </h3>
            <p>{t("aboutPage.missionVision.missionText")}</p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 border-b-4 border-orange-500">
            <Eye className="text-red-600 mb-4" size={50} />
            <h3 className="text-xl font-bold mb-3">
              {t("aboutPage.missionVision.visionTitle")}
            </h3>
            <p>{t("aboutPage.missionVision.visionText")}</p>
          </div>
        </div>
      </div>

      {/* BOARD */}
      <div className="bg-gray-100 py-20 text-center">
        <h2 className="text-3xl font-bold text-red-600 mb-4">
          {t("aboutPage.board.title")}
        </h2>
        <p className="mb-12">
          {t("aboutPage.board.subtitle")}
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 px-6">
          <TeamCard name="Mr. Anand Sabaji Gawade" role={t("aboutPage.board.chairman")} img={chairman} />
          <TeamCard name="Mr. Bhagwan Bhivaram Shete" role={t("aboutPage.board.viceChairman")} img={vicechairman} />
          <TeamCard name="Mr. Suresh Sabaji Gawade" role={t("aboutPage.board.director")} img={director1} />
          <TeamCard name="Mr. Baburao Chimaji Dongre" role={t("aboutPage.board.director")} img={director2} />
        </div>
      </div>
    </div>
  );
};

export default About;
const StatCard = ({ icon: Icon, value, label }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 20);

    const counter = setInterval(() => {
      start += increment;
      if (start >= value) {
        start = value;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, 20);

    return () => clearInterval(counter);
  }, [value]);

  return (
    <div>
      <Icon size={40} className="mx-auto mb-4 opacity-80" />
      <h3 className="text-3xl font-bold">
        {count.toLocaleString()}
      </h3>
      <p>{label}</p>
    </div>
  );
};

const TeamCard = ({ name, role, img }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition">
      <img
        src={img}
        alt={name}
        className="w-full h-[500px] object-cover border-b-4 border-red-600"
      />
      <div className="p-5">
        <h4 className="text-red-600 font-semibold">{name}</h4>
        <p className="text-gray-500 text-sm uppercase">{role}</p>
      </div>
    </div>
  );
};