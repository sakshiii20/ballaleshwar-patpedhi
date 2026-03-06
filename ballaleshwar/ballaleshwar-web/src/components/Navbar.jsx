

// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   Home,
//   ShieldCheck,
//   Phone,
//   MapPin,
//   Landmark,
//   Users,
//   Calculator,
//   FileText,
//   Briefcase,
//   History,
//   Settings,
//   Building2,
//   CheckCircle,
//   HelpCircle,
//   Info,
//   Coins, Banknote, Car, Images,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import Logo from "../assets/Logo.jpeg";
// // IMPORT YOUR TOP BANNER IMAGE
// import TopBanner from "../assets/header.png"; 
// import CornerImage from "../assets/Logo.jpeg"; 
// import { useTranslation } from "react-i18next";
// const Navbar = () => {
//   const navigate = useNavigate();
// const changeLanguage = (lang) => {
//   const select = document.querySelector(".goog-te-combo");
//   if (select) {
//     select.value = lang;
//     select.dispatchEvent(new Event("change"));
//   }
// };
//   return (
//     <>
//      {/* 🌐 LANGUAGE BAR */}
//       <div className="bg-brand-navy text-white text-xs border-b border-white/20">
//         <div className="max-w-7xl mx-auto flex justify-end items-center px-6 py-2 gap-4">
//          <button
//   onClick={() => changeLanguage("en")}
//   className="px-3 py-1 rounded-md hover:bg-brand-orange transition font-semibold"
// >
//   English
// </button>

// <span className="opacity-40">|</span>

// <button
//   onClick={() => changeLanguage("mr")}
//   className="px-3 py-1 rounded-md hover:bg-brand-orange transition font-semibold"
// >
//   Marathi
// </button>
//         </div>
//       </div>
//       {/* 🖼️ TOP BANNER IMAGE (100% Width) */}
//       {/* <div className="w-full overflow-hidden">
//         <img 
//           src={TopBanner} 
//           alt="Ballaleshwar Banner" 
//           className="w-full h-40 object-cover"
//         />
//       </div> */}
//       {/* <div className="w-full h-40 bg-yellow-400 overflow-hidden">
// </div> */}
// <div className="relative w-full h-40 bg-yellow-400 flex items-center justify-center">

//   {/* Left Corner Circular Logo */}
//   <div className="absolute left-20 top-1/2 -translate-y-1/2">
//     <div className="w-45 h-45  bg-yellow  flex items-center justify-center overflow-hidden ">
//       <img 
//         src={CornerImage} 
//         alt="Logo"
//         className="w-43 h-40 object-cover"
//       />
//     </div>
//   </div>

//   {/* Main Center Banner */}
//   <img 
//     src={TopBanner} 
//     alt="Ballaleshwar Banner"
//     className="h-40 object-contain"
//   />

// </div>

//       {/* 🔴 RED MENU BAR */}
//       <nav className="bg-gradient-to-b from-red-700 to-red-600 shadow-lg sticky top-0 z-[999]">
//         <div className="max-w-7xl mx-auto flex items-center">
          
//           {/* <img
//             src={Logo}
//             alt="Logo"
//             className="h-20 w-auto mr-6 cursor-pointer"
//             onClick={() => navigate("/")}
//           /> */}

//           <div className="flex justify-center items-center flex-1">
//             <button
//               onClick={() => navigate("/")}
//               className="flex flex-col items-center justify-center px-8 py-4 text-white font-semibold border-r border-white/40 hover:bg-red-800 transition"
//             >
//               <Home size={18} />
//               <span className="text-xs mt-1 uppercase tracking-wider">Home</span>
//             </button>

//             <NavItem title="About Us" icon={Users}>
//               <DropdownLink icon={Info} title="About Us" onClick={() => navigate("/about")} />
//               <DropdownLink icon={Users} title="Board Of Directors" onClick={() => navigate("/board-of-directors")} />
//               <DropdownLink icon={Briefcase} title="Branch Officer Board" onClick={() => navigate("/branch-officers")} />
//               <DropdownLink icon={Images} title="Image Gallery" onClick={() => navigate("/gallery")} />
//               <DropdownLink icon={History} title="Financial Status" />
//               <DropdownLink icon={FileText} title="Apply Now" onClick={() => navigate("/apply-now")} />
//               <DropdownLink icon={Calculator} title="Loan Calculator" />
//             </NavItem>

//             <NavItem title="Service" icon={Settings}>
//               <DropdownLink icon={Settings} title="Mobile App" onClick={() => navigate("/mobile-app")} />
//               <DropdownLink icon={CheckCircle} title="NEFT / RTGS / IMPS" onClick={() => navigate("/neft-app")} />
//             </NavItem>

//             <NavItem title="Deposit" icon={Landmark}>
//               <DropdownLink icon={Landmark} title="Savings Deposits" onClick={() => navigate("/saving")} />
//               <DropdownLink icon={Landmark} title="Term Deposits" onClick={() => navigate("/term")} />
//               <DropdownLink icon={Landmark} title="Excellence Savings Deposits" onClick={() => navigate("/exc-saving")}/>
//               <DropdownLink icon={Landmark} title="Double Deposits" onClick={() => navigate("/double")} />
//               <DropdownLink icon={Landmark} title="Monthly Fixed Deposits"  onClick={() => navigate("/month")}  />
//               <DropdownLink icon={Landmark} title="Periodic Melting" onClick={() => navigate("/periodic")}  />
//               <DropdownLink icon={Landmark} title="Lakshadhish Keep" onClick={()=> navigate("lakshadhish")}/>
//               <DropdownLink icon={Landmark} title="Keep Child Development"  onClick={()=> navigate("child-dev")}/>
//             </NavItem>

//             <NavItem title="Loan" icon={Briefcase}>
//               <DropdownLink icon={CheckCircle} title="Personal Loan" onClick={() => navigate("/personal-loan")} />
//               <DropdownLink icon={Landmark} title="Home Shop Loan" onClick={() => navigate("/home-shop")} />
//               <DropdownLink icon={Coins} title="Sonetaran Loan" onClick={() => navigate("/sone-taran")} />
//               <DropdownLink icon={Banknote} title="Deposit Loan" onClick={() => navigate("/deposit")} />
//               <DropdownLink icon={Building2} title="Real Estate Mortgage" onClick={() => navigate("/real-estate")} />
//               <DropdownLink icon={Car} title="Vehicle Mortgage" onClick={() => navigate("/vehicle-m")} />
//             </NavItem>

//             <NavItem title="Branch" icon={Building2}>
//               <DropdownLink icon={MapPin} title="Navi Mumbai Branches" onClick={() => navigate("/navi-mumbai-branches")} />
//               <DropdownLink icon={MapPin} title="Mumbai Branches" onClick={() => navigate("/mumbai-branches")} />
//               <DropdownLink icon={MapPin} title="Thane Branches" onClick={() => navigate("/thane")} />
//               <DropdownLink icon={MapPin} title="Pune Branches" onClick={() => navigate("/pune-branch")} />
//             </NavItem>

//             <Link to="/contact" className="flex flex-col items-center justify-center px-8 py-4 text-white hover:bg-red-800 transition border-r border-white/40">
//               <Phone size={18} />
//               <span className="text-xs mt-1 uppercase tracking-wider">Contact</span>
//             </Link>

//             <button
//               onClick={() => navigate("/membership")}
//               className="flex flex-col items-center justify-center px-8 py-4 text-white hover:bg-red-800 transition"
//             >
//               <ShieldCheck size={18} />
//               <span className="text-xs mt-1 uppercase tracking-wider">Apply</span>
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* 🟡 TEXT SLIDER / MARQUEE BAR */}
//       <div className="bg-white-400 overflow-hidden border-t border-red-700">
//         <div className="whitespace-nowrap animate-marquee py-4 font-semibold text-30px text-black">
//           !!! WELCOME TO BALLALESHWAR SAHAKARI PATPEDI LTD !!!
//         </div>
//       </div>

//       <style>
//         {`
//           @keyframes marquee {
//             0% { transform: translateX(100%); }
//             100% { transform: translateX(-100%); }
//           }
//           .animate-marquee {
//             display: inline-block;
//             min-width: 100%;
//             animation: marquee 10s linear infinite;
//           }
//         `}
//       </style>
//     </>
//   );
// };

// /* NAV ITEM + DROPDOWN LINK remain the same as your code */
// const NavItem = ({ title, icon: Icon, children }) => {
//   return (
//     <div className="relative group border-r border-white/40">
//       <button className="flex flex-col items-center justify-center px-8 py-4 text-white hover:bg-red-800 transition">
//         <Icon size={18} />
//         <span className="text-xs mt-1 uppercase tracking-wider">{title}</span>
//       </button>
//       <div className="absolute left-0 hidden group-hover:block bg-white text-black min-w-[240px] shadow-xl z-50">
//         {children}
//       </div>
//     </div>
//   );
// };

// const DropdownLink = ({ icon: Icon, title, onClick }) => {
//   return (
//     <button
//       onClick={onClick}
//       className="flex items-center gap-2 w-full px-4 py-3 text-sm text-gray-700 hover:bg-red-600 hover:text-white transition"
//     >
//       <Icon size={16} />
//       {title}
//     </button>
//   );
// };

// export default Navbar;

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  ShieldCheck,
  Phone,
  MapPin,
  Landmark,
  Users,
  Calculator,
  FileText,
  Briefcase,
  History,
  Settings,
  Building2,
  CheckCircle,
  Info,
  Coins,
  Banknote,
  Car,
  Images,
} from "lucide-react";
import TopBanner from "../assets/header.png";
import CornerImage from "../assets/Logo.jpeg";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <>
      {/* 🌐 LANGUAGE BAR */}
      <div className="bg-brand-navy text-white text-xs border-b border-white/20">
        <div className="max-w-7xl mx-auto flex justify-end items-center px-6 py-2 gap-4">
          <button
            onClick={() => changeLanguage("en")}
            className="px-3 py-1 rounded-md hover:bg-brand-orange transition font-semibold"
          >
            {t("navbar.english")}
          </button>

          <span className="opacity-40">|</span>

          <button
            onClick={() => changeLanguage("mr")}
            className="px-3 py-1 rounded-md hover:bg-brand-orange transition font-semibold"
          >
            {t("navbar.marathi")}
          </button>
        </div>
      </div>

      {/* 🖼️ TOP BANNER */}
      <div className="relative w-full h-40 bg-yellow-400 flex items-center justify-center">
        <div className="absolute left-20 top-1/2 -translate-y-1/2">
          <div className="w-45 h-45 flex items-center justify-center overflow-hidden">
            <img
              src={CornerImage}
              alt="Logo"
              className="w-43 h-40 object-cover"
            />
          </div>
        </div>

        <img
          src={TopBanner}
          alt="Ballaleshwar Banner"
          className="h-40 object-contain"
        />
      </div>

      {/* 🔴 MENU BAR */}
      <nav className="bg-gradient-to-b from-red-700 to-red-600 shadow-lg sticky top-0 z-[999]">
        <div className="max-w-7xl mx-auto flex items-center">
          <div className="flex justify-center items-center flex-1">

            {/* HOME */}
            <button
              onClick={() => navigate("/")}
              className="flex flex-col items-center justify-center px-8 py-4 text-white font-semibold border-r border-white/40 hover:bg-red-800 transition"
            >
              <Home size={18} />
              <span className="text-xs mt-1 uppercase tracking-wider">
                {t("navbar.home")}
              </span>
            </button>

            {/* ABOUT */}
            <NavItem title={t("navbar.aboutUs")} icon={Users}>
              <DropdownLink icon={Info} title={t("navbar.aboutUs")} onClick={() => navigate("/about")} />
              <DropdownLink icon={Users} title={t("navbar.boardOfDirectors")} onClick={() => navigate("/board-of-directors")} />
              <DropdownLink icon={Briefcase} title={t("navbar.branchOfficerBoard")} onClick={() => navigate("/branch-officers")} />
              <DropdownLink icon={Images} title={t("navbar.imageGallery")} onClick={() => navigate("/gallery")} />
              <DropdownLink icon={History} title={t("navbar.financialStatus")} />
              <DropdownLink icon={FileText} title={t("navbar.applyNow")} onClick={() => navigate("/apply-now")} />
              <DropdownLink icon={Calculator} title={t("navbar.loanCalculator")} />
            </NavItem>

            {/* SERVICE */}
            <NavItem title={t("navbar.service")} icon={Settings}>
              <DropdownLink icon={Settings} title={t("navbar.mobileApp")} onClick={() => navigate("/mobile-app")} />
              <DropdownLink icon={CheckCircle} title={t("navbar.neft")} onClick={() => navigate("/neft-app")} />
            </NavItem>

            {/* DEPOSIT */}
            <NavItem title={t("navbar.deposit")} icon={Landmark}>
              <DropdownLink icon={Landmark} title={t("navbar.savingsDeposits")} onClick={() => navigate("/saving")} />
              <DropdownLink icon={Landmark} title={t("navbar.termDeposits")} onClick={() => navigate("/term")} />
              <DropdownLink icon={Landmark} title={t("navbar.excellenceSavings")} onClick={() => navigate("/exc-saving")} />
              <DropdownLink icon={Landmark} title={t("navbar.doubleDeposits")} onClick={() => navigate("/double")} />
              <DropdownLink icon={Landmark} title={t("navbar.monthlyFD")} onClick={() => navigate("/month")} />
              <DropdownLink icon={Landmark} title={t("navbar.periodicMelting")} onClick={() => navigate("/periodic")} />
              <DropdownLink icon={Landmark} title={t("navbar.lakshadhishKeep")} onClick={() => navigate("lakshadhish")} />
              <DropdownLink icon={Landmark} title={t("navbar.childDevelopment")} onClick={() => navigate("child-dev")} />
            </NavItem>

            {/* LOAN */}
            <NavItem title={t("navbar.loan")} icon={Briefcase}>
              <DropdownLink icon={CheckCircle} title={t("navbar.personalLoan")} onClick={() => navigate("/personal-loan")} />
              <DropdownLink icon={Landmark} title={t("navbar.homeShopLoan")} onClick={() => navigate("/home-shop")} />
              <DropdownLink icon={Coins} title={t("navbar.sonetaranLoan")} onClick={() => navigate("/sone-taran")} />
              <DropdownLink icon={Banknote} title={t("navbar.depositLoan")} onClick={() => navigate("/deposit")} />
              <DropdownLink icon={Building2} title={t("navbar.realEstateMortgage")} onClick={() => navigate("/real-estate")} />
              <DropdownLink icon={Car} title={t("navbar.vehicleMortgage")} onClick={() => navigate("/vehicle-m")} />
            </NavItem>

            {/* BRANCH */}
            <NavItem title={t("navbar.branch")} icon={Building2}>
              <DropdownLink icon={MapPin} title={t("navbar.naviMumbai")} onClick={() => navigate("/navi-mumbai-branches")} />
              <DropdownLink icon={MapPin} title={t("navbar.mumbai")} onClick={() => navigate("/mumbai-branches")} />
              <DropdownLink icon={MapPin} title={t("navbar.thane")} onClick={() => navigate("/thane")} />
              <DropdownLink icon={MapPin} title={t("navbar.pune")} onClick={() => navigate("/pune-branch")} />
            </NavItem>

            {/* CONTACT */}
            <Link
              to="/contact"
              className="flex flex-col items-center justify-center px-8 py-4 text-white hover:bg-red-800 transition border-r border-white/40"
            >
              <Phone size={18} />
              <span className="text-xs mt-1 uppercase tracking-wider">
                {t("navbar.contact")}
              </span>
            </Link>

            {/* APPLY */}
            <button
              onClick={() => navigate("/membership")}
              className="flex flex-col items-center justify-center px-8 py-4 text-white hover:bg-red-800 transition"
            >
              <ShieldCheck size={18} />
              <span className="text-xs mt-1 uppercase tracking-wider">
                {t("navbar.apply")}
              </span>
            </button>

          </div>
        </div>
      </nav>

      {/* 🟡 MARQUEE */}
      <div className="bg-white-400 overflow-hidden border-t border-red-700">
        <div className="whitespace-nowrap animate-marquee py-4 font-semibold text-30px text-black">
          {t("navbar.welcomeText")}
        </div>
      </div>

      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            display: inline-block;
            min-width: 100%;
            animation: marquee 10s linear infinite;
          }
        `}
      </style>
    </>
  );
};

const NavItem = ({ title, icon: Icon, children }) => {
  return (
    <div className="relative group border-r border-white/40">
      <button className="flex flex-col items-center justify-center px-8 py-4 text-white hover:bg-red-800 transition">
        <Icon size={18} />
        <span className="text-xs mt-1 uppercase tracking-wider">{title}</span>
      </button>
      <div className="absolute left-0 hidden group-hover:block bg-white text-black min-w-[240px] shadow-xl z-50">
        {children}
      </div>
    </div>
  );
};

const DropdownLink = ({ icon: Icon, title, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 w-full px-4 py-3 text-sm text-gray-700 hover:bg-red-600 hover:text-white transition"
    >
      <Icon size={16} />
      {title}
    </button>
  );
};

export default Navbar;