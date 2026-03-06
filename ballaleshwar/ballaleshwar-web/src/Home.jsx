
// import React, { useState, useEffect } from 'react';
// import { Link } from "react-router-dom";
// import { 
//   ShieldCheck, Phone, MapPin, Menu, X, 
//   ChevronDown, Landmark, Users, Download, 
//   Mail, Instagram, Facebook, Image, Calculator, 
//   FileText, Briefcase, History, Settings, Building2,
//   CheckCircle, HelpCircle, ChevronRight, Shield, ArrowRight,
//   Car, Home, Banknote, Coins
// } from 'lucide-react';
// // ✅ Scroll To Top Component
// const ScrollToTop = () => {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);

//   return null;
// };
// import { useNavigate } from "react-router-dom";
// // --- Slider Data ---
// const SLIDE_DATA = [
//   {
//     title: "Personal Loan",
//     subtitle: "Instant loan availability with attractive interest rates",
//     description:
//       "For your personal financial needs, we offer an easy and fast personal loan scheme. Minimal documentation and quick approval process.",
//     rate: "16.00%",
//     image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800",
//     bg: "bg-orange-50"
//   },
//   {
//     title: "Gold Loan",
//     subtitle: "Secure loans against your gold ornaments",
//     description:
//       "Quick loan disbursement with complete safety of your gold. Visit your nearest branch today and give strength to your dreams.",
//     rate: "10.50%",
//     image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&q=80&w=800",
//     bg: "bg-slate-50"
//   },
//   {
//     title: "Fixed Deposit Scheme",
//     subtitle: "Earn maximum returns on your savings",
//     description:
//       "Safe investment with assured growth. Special additional interest rates available for senior citizens.",
//     rate: "9.50%",
//     image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800",
//     bg: "bg-blue-50"
//   }
// ];
// // --- Reusable UI Components ---
// const SectionHeader = ({ title, subtitle, description, centered = true }) => (
//   <div className={`${centered ? 'text-center' : 'text-left'} max-w-3xl ${centered ? 'mx-auto' : ''} mb-16`}>
//     <h4 className="text-brand-orange  font-semibold font-black uppercase tracking-[0.3em] text-[10px] mb-4">{subtitle}</h4>
//     <h2 className="text-4xl lg:text-5xl  font-semibold font-black text-brand-navy mb-6">{title}</h2>
//     <div className={`w-20 h-1.5 bg-brand-orange ${centered ? 'mx-auto' : ''} rounded-full mb-6`}></div>
//     {description && <p className="text-slate-600 text-lg leading-relaxed">{description}</p>}
//   </div>
// );

// // const ServiceCard = ({ title, description, icon: Icon, delay, variant = "orange" }) => (
// //   <div 
// //     className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100 overflow-hidden"
// //     style={{ transitionDelay: `${delay}ms` }}
// //   >
// //     <div className={`absolute -right-8 -top-8 w-24 h-24 ${variant === 'orange' ? 'bg-brand-orange/5' : 'bg-brand-navy/5'} rounded-full group-hover:scale-150 transition-transform duration-700`} />
// //     <div className="relative z-10">
// //       <div className={`w-16 h-16 ${variant === 'orange' ? 'bg-orange-50' : 'bg-slate-100'} rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-orange group-hover:rotate-12 transition-all duration-300`}>
// //         <Icon size={32} className={`${variant === 'orange' ? 'text-brand-orange' : 'text-brand-navy'} group-hover:text-white transition-colors`} />
// //       </div>
// //       <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-orange transition-colors">{title}</h3>
// //       <p className="text-slate-500 text-sm leading-relaxed mb-6">{description}</p>
// //       <div className="flex items-center gap-2 text-brand-orange font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
// //         Apply Now <ArrowRight size={14} />
// //       </div>
// //     </div>
// //   </div>
// // );
// const ServiceCard = ({
//   title,
//   description,
//   icon: Icon,
//   delay,
// }) => (
//   <div
//     className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
//     style={{ transitionDelay: `${delay}ms` }}
//   >
//     {/* Icon */}
//     <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center mb-4">
//       <Icon size={22} className="text-white" />
//     </div>

//     {/* Title */}
//     <h3 className="text-lg font-semibold text-gray-800 mb-2">
//       {title}
//     </h3>

//     {/* Description */}
//     <p className="text-sm text-gray-600 leading-relaxed mb-4">
//       {description}
//     </p>

//     {/* Action Text */}
//     <div className="text-sm font-medium text-red-600">
//       Apply Now →
//     </div>
//   </div>
// );
// // --- New About Intro Section ---
// const AboutIntro = () => {
//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="flex flex-col lg:flex-row items-center gap-16">
//           <div className="w-full lg:w-1/2">
//             <div className="relative p-8 bg-white rounded-3xl shadow-2xl border border-slate-100">
//               <div className="bg-red-600 p-8 rounded-2xl flex items-center justify-center">
//                  {/* Placeholder for the Logo from image */}
//                 <div className="text-center text-white">
//                   <h2 className="text-4xl font-black italic">बल्लाळेश्वर</h2>
//                   <p className="text-sm tracking-widest font-bold">सहकारी पतपेढी मर्यादित</p>
//                 </div>
//               </div>
//               <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-orange rounded-2xl -z-10 rotate-12 opacity-20"></div>
//             </div>
//           </div>
//           <div className="w-full lg:w-1/2 space-y-6">
//             <h4 className="text-brand-red font-black uppercase tracking-[0.2em] text-xs">Established Excellence</h4>
//             <h2 className="text-2xl lg:text-3xl font-semibold font-black text-brand-navy leading-tight">
//               "Ballaleshwar Cooperative Credit Society"
//             </h2>
//             <p className="text-slate-600 text-lg leading-relaxed">
//               Maharashtra's leading credit institution, operating in a modern and developed era, 
//               keeping the spirit of science in mind in the age of technology. We are dedicated 
//               to providing secure, transparent, and growth-oriented financial solutions for our members.
//             </p>
//             <Link to="/about">
//           <button className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all flex items-center gap-2 mx-auto">
//             Read More <ArrowRight size={18} />
//           </button>
//         </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// // --- Section Components ---
// const ServicesSection = () => {
//   const services = [
//     { title: "Savings Deposits", description: "Secure your future with our flexible savings accounts offering competitive interest rates.", icon: Landmark },
//     { title: "Excellence Savings", description: "Premium banking experience with higher limits and personalized financial benefits.", icon: ShieldCheck },
//     { title: "Term Deposits", description: "Invest your lump sum for a fixed period and watch your wealth grow safely.", icon: History },
//     { title: "Double Deposit", description: "A unique scheme designed to double your investment over a specific tenure.", icon: Calculator },
//     { title: "Monthly Fixed Deposit", description: "Earn a steady monthly income from your investments with guaranteed returns.", icon: Building2 },
//     { title: "Periodic Melting", description: "Flexible recurring deposit options to help you save systematically every month.", icon: CheckCircle }
//   ];

//   return (
//     <section className="py-24 bg-slate-50">
//       <div className="max-w-7xl mx-auto px-6">
//         <SectionHeader 
//           title="Only the best professional services" 
//           subtitle="Deposit Facility" 
//           description="बँकेच्या विविध योजनांच्या माध्यमातून तुमच्या ठेवींवर मिळवा खात्रीशीर परतावा आणि सुरक्षितता."
//         />
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {services.map((service, index) => (
//             <ServiceCard key={index} {...service} delay={index * 100} />
//           ))}
//         </div>
//       </div>
//     </section>
    
//   );
// };

// const LoansSection = () => {
//   const loans = [
//     { title: "Personal Loan", description: "Instant financial support for your personal needs with competitive interest rates and easy repayment.", icon: Users },
//     { title: "Vehicle Mortgage", description: "Drive home your dream car or two-wheeler with our hassle-free vehicle financing options.", icon: Car },
//     { title: "Home / Shop Loan", description: "Step into your own space with our flexible housing and commercial property loans.", icon: Home },
//     { title: "Property Mortgage", description: "Unlock the value of your property to fuel your business expansion or major expenses.", icon: Building2 },
//     { title: "Sonetaran Loan", description: "Quick gold loans with complete security and immediate disbursement to handle emergencies.", icon: Coins },
//     { title: "Deposit Loan", description: "Access quick liquidity against your existing fixed deposits without breaking your savings.", icon: Banknote }
//   ];

//   return (
//     <section className="py-24 bg-white">
//       <div className="max-w-7xl mx-auto px-6">
//         <SectionHeader 
//           title="Fueling your dreams with right credit" 
//           subtitle="Loan Facility" 
//           description="आम्ही तुमच्या गरजा समजून घेतो. म्हणूनच घेऊन आलो आहोत सुलभ कर्ज योजना."
//           centered={false}
//         />
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {loans.map((loan, index) => (
//             <ServiceCard key={index} {...loan} delay={index * 100} variant="navy" />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
// // --- Stats Counter Section ---
// const StatsSection = () => {
//   const stats = [
//     { title: "Years of Service", value: 25, icon: ShieldCheck },
//     { title: "Total Members", value: 24522, icon: Users },
//     { title: "Turnover", value: 15000000000, icon: Landmark },
//     { title: "Total Branches", value: 15, icon: MapPin },
//   ];

//   const [start, setStart] = useState(false);
//   const sectionRef = React.useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setStart(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.4 }
//     );

//     if (sectionRef.current) observer.observe(sectionRef.current);
//   }, []);

//   return (
    
//     <section
//   ref={sectionRef}
//   className="py-15 bg-yellow-400 text-gray-900"
// >
//   <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//     {stats.map((stat, index) => (
//       <CounterCard key={index} stat={stat} start={start} />
//     ))}
//   </div>
// </section>
//   );
// };

// const CounterCard = ({ stat, start }) => {
//   const { title, value, icon: Icon } = stat;
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     if (!start) return;

//     let current = 0;
//     const duration = 2000;
//     const increment = value / (duration / 20);

//     const timer = setInterval(() => {
//       current += increment;

//       if (current >= value) {
//         setCount(value);
//         clearInterval(timer);
//       } else {
//         setCount(Math.ceil(current));
//       }
//     }, 20);

//     return () => clearInterval(timer);
//   }, [start, value]);

//   return (
//     <div className="bg-red-600 rounded-3xl p-8 text-center text-white hover:bg-red-700 hover:-translate-y-2 transition-all duration-300 shadow-xl">
//       <div className="flex justify-center mb-5">
//         <Icon size={40} />
//       </div>

//       <h3 className="uppercase tracking-widest text-xs font-semibold   mb-3">
//         {title}
//       </h3>

//       <p className="text-3xl font-black">
//         {count.toLocaleString()}
//       </p>
//     </div>
//   );
// };
// // --- Main App Component ---
// const App = () => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev === SLIDE_DATA.length - 1 ? 0 : prev + 1));
//     }, 5000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div className="min-h-screen bg-slate-50 font-sans">
//       {/* 1. Top Contact Bar */}
      
      

      

//       <div className="flex flex-col lg:flex-row">

//   {/* ================= SLIDER (LEFT) ================= */}
//   <div className="w-full lg:w-[75%]">
//     <div className="relative overflow-hidden bg-white h-[420px] lg:h-[480px]">

//       <div
//         className="flex transition-transform duration-700 ease-in-out h-full"
//         style={{ transform: `translateX(-${currentSlide * 100}%)` }}
//       >
//         {SLIDE_DATA.map((slide, index) => (
//           <div
//             key={index}
//             className={`min-w-full flex flex-col lg:flex-row items-center justify-between ${slide.bg} py-10 px-6 lg:px-16 gap-8 h-full`}
//           >
//             {/* LEFT TEXT */}
//             <div className="w-full lg:w-1/2 space-y-5">
//               <div className="inline-block px-4 py-1 bg-brand-orange text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
//                 NEW SCHEME
//               </div>

//               <h2 className="text-3xl lg:text-4xl font-black text-brand-navy leading-tight">
//                 {slide.title}
//               </h2>

//               <h3 className="text-lg font-bold text-brand-orange">
//                 {slide.subtitle}
//               </h3>

//               <p className="text-slate-600 leading-relaxed max-w-md">
//                 {slide.description}
//               </p>

//               <div className="flex items-center gap-6 pt-2">
//                 <div>
//                   <div className="text-3xl font-black text-brand-navy">
//                     {slide.rate}
//                   </div>
//                   <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
//                     Interest Rate
//                   </div>
//                 </div>

               
//               </div>
//             </div>

//             {/* RIGHT IMAGE */}
//             <div className="w-full lg:w-1/2">
//               <img
//                 src={slide.image}
//                 alt={slide.title}
//                 className="w-full h-[250px] lg:h-[350px] object-cover rounded-2xl shadow-xl"
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   </div>
//   {/* ================= GOVERNMENT SCHEME SIDEBAR ================= */}
// <div className="w-full lg:w-[25%] bg-[#f5f5f5] border border-gray-300 h-[480px] flex flex-col overflow-hidden shadow-sm">

//   {/* 1. SAVINGS PLAN */}
//   <div className="bg-yellow-400 text-gray-800 px-4 py-2 text-[15px] font-bold uppercase border-b border-gray-300">
//     Savings Plan
//   </div>

//   {/* SCROLLING ZONE 1 */}
//   <div className="flex-1 overflow-hidden relative group ">
//     <div className="animate-scroll-vertical flex flex-col">
//       <ul>
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Savings Deposit Scheme 3%
//         </li>
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Members of the Borrower Deposit 3%
//         </li>
//       </ul>

//       {/* Duplicate for seamless loop */}
//       <ul aria-hidden="true">
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Savings Deposit Scheme 3%
//         </li>
//       </ul>
//     </div>
//   </div>

//   {/* 2. DEPOSIT SCHEME */}
//   <div className="bg-yellow-400 text-gray-800 px-4 py-2 text-[15px] font-bold uppercase border-b border-gray-300">
//     Deposit Scheme
//   </div>

//   {/* SCROLLING ZONE 2 */}
//   <div className="flex-1 overflow-hidden relative group">
//     <div className="animate-scroll-vertical flex flex-col">
//       <ul>
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Lakh Lakshmi Scheme
//         </li>
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Welfare Deposit Scheme
//         </li>
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Retirement Scheme
//         </li>
//       </ul>

//       <ul aria-hidden="true">
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Lakh Lakshmi Scheme
//         </li>
//       </ul>
//     </div>
//   </div>

//   {/* 3. LOAN SCHEME */}
//   <div className="bg-yellow-400 text-gray-800 px-4 py-2 text-[15px] font-bold uppercase border-b border-gray-300">
//     Loan Scheme
//   </div>

//   {/* SCROLLING ZONE 3 */}
//   <div className="flex-1 overflow-hidden relative group">
//     <div className="animate-scroll-vertical flex flex-col">
//       <ul>
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           General Loan
//         </li>
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Vehicle Loan
//         </li>
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           Home Loan
//         </li>
//       </ul>

//       <ul aria-hidden="true">
//         <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
//           <span className="text-red-600 font-bold">•</span>
//           General Loan
//         </li>
//       </ul>
//     </div>
//   </div>

//   <style
//     dangerouslySetInnerHTML={{
//       __html: `
//         @keyframes scrollVertical {
//           0% { transform: translateY(0); }
//           100% { transform: translateY(-50%); }
//         }
//         .animate-scroll-vertical {
//           animation: scrollVertical 12s linear infinite;
//         }
//         .group:hover .animate-scroll-vertical {
//           animation-play-state: paused;
//         }
//       `,
//     }}
//   />
// </div>
// </div>


//       {/* New About Intro Section Included Here */}
//       <AboutIntro />

//       {/* 4. Sections */}
//       <ServicesSection />
//       <StatsSection />
//       <LoansSection />

      
//     </div>
//   );
// };

// // Subcomponent for Navigation (defined here to avoid scope issues)
// const NavItem = ({ title, children }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <div className="relative group" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
//       <button className="flex items-center gap-1 py-7 px-3 font-bold text-slate-700 hover:text-brand-orange transition-colors cursor-pointer uppercase text-[11px] tracking-wider">
//         {title} <ChevronDown size={12} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
//       </button>
//       <div className={`absolute top-full left-0 w-64 bg-white shadow-2xl rounded-b-xl border-t-4 border-brand-orange transition-all duration-300 z-[100] ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
//         <div className="py-2">{children}</div>
//       </div>
//     </div>
//   );
// };


// const DropdownLink = ({ icon: Icon, title, onClick }) => {
//   return (
//     <button
//       onClick={onClick}
//       className="flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-700 hover:bg-brand-orange hover:text-white transition-all"
//     >
//       <Icon size={16} />
//       {title}
//     </button>
//   );
// };
// export default App;

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { 
  ShieldCheck, Phone, MapPin, Menu, X, 
  ChevronDown, Landmark, Users, Download, 
  Mail, Instagram, Facebook, Image, Calculator, 
  FileText, Briefcase, History, Settings, Building2,
  CheckCircle, HelpCircle, ChevronRight, Shield, ArrowRight,
  Car, Home, Banknote, Coins
} from 'lucide-react';


// ✅ Scroll To Top Component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};


// --- Slider Data ---
const SLIDE_DATA = [
  {
    title: "home.slider.personalLoan.title",
    subtitle: "home.slider.personalLoan.subtitle",
    description: "home.slider.personalLoan.description",
    rate: "16.00%",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800",
    bg: "bg-orange-50"
  },
  {
    title: "home.slider.goldLoan.title",
    subtitle: "home.slider.goldLoan.subtitle",
    description: "home.slider.goldLoan.description",
    rate: "10.50%",
    image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&q=80&w=800",
    bg: "bg-slate-50"
  },
  {
    title: "home.slider.fd.title",
    subtitle: "home.slider.fd.subtitle",
    description: "home.slider.fd.description",
    rate: "9.50%",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800",
    bg: "bg-blue-50"
  }
];


// --- Reusable UI Components ---
const SectionHeader = ({ title, subtitle, description, centered = true }) => {
  const { t } = useTranslation();

  return (
    <div className={`${centered ? 'text-center' : 'text-left'} max-w-3xl ${centered ? 'mx-auto' : ''} mb-16`}>
      <h4 className="text-brand-orange font-semibold font-black uppercase tracking-[0.3em] text-[10px] mb-4">
        {t(subtitle)}
      </h4>

      <h2 className="text-4xl lg:text-5xl font-semibold font-black text-brand-navy mb-6">
        {t(title)}
      </h2>

      <div className={`w-20 h-1.5 bg-brand-orange ${centered ? 'mx-auto' : ''} rounded-full mb-6`}></div>

      {description && (
        <p className="text-slate-600 text-lg leading-relaxed">
          {t(description)}
        </p>
      )}
    </div>
  );
};


// --- Service Card ---
const ServiceCard = ({
  title,
  description,
  icon: Icon,
  delay,
}) => {

  const { t } = useTranslation();

  return (
    <div
      className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
      style={{ transitionDelay: `${delay}ms` }}
    >

      {/* Icon */}
      <div className="w-12 h-12 bg-red-600 rounded-md flex items-center justify-center mb-4">
        <Icon size={22} className="text-white" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        {t(title)}
      </h3>


{/* Description */}
<p className="text-sm text-gray-600 leading-relaxed mb-4">
  {t(description)}
</p>

{/* Action Text */}
<div className="text-sm font-medium text-red-600">
  {t("common.applyNow")} →
</div>

</div>
);
}
// --- New About Intro Section ---
const AboutIntro = () => {

  const { t } = useTranslation();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          <div className="w-full lg:w-1/2">
            <div className="relative p-8 bg-white rounded-3xl shadow-2xl border border-slate-100">
              <div className="bg-red-600 p-8 rounded-2xl flex items-center justify-center">

                <div className="text-center text-white">
                  <h2 className="text-4xl font-black italic">बल्लाळेश्वर</h2>
                  <p className="text-sm tracking-widest font-bold">
                    सहकारी पतपेढी मर्यादित
                  </p>
                </div>

              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-orange rounded-2xl -z-10 rotate-12 opacity-20"></div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-6">

            <h4 className="text-brand-red font-black uppercase tracking-[0.2em] text-xs">
              {t("home.about.subtitle")}
            </h4>

            <h2 className="text-2xl lg:text-3xl font-semibold font-black text-brand-navy leading-tight">
              {t("home.about.title")}
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed">
              {t("home.about.description")}
            </p>

            <Link to="/about">
              <button className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all flex items-center gap-2 mx-auto">
                {t("common.readMore")} <ArrowRight size={18} />
              </button>
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
};


// --- Section Components ---
const ServicesSection = () => {

  const services = [
    { title: "home.services.savings.title", description: "home.services.savings.desc", icon: Landmark },
    { title: "home.services.excellence.title", description: "home.services.excellence.desc", icon: ShieldCheck },
    { title: "home.services.term.title", description: "home.services.term.desc", icon: History },
    { title: "home.services.double.title", description: "home.services.double.desc", icon: Calculator },
    { title: "home.services.monthlyFD.title", description: "home.services.monthlyFD.desc", icon: Building2 },
    { title: "home.services.periodic.title", description: "home.services.periodic.desc", icon: CheckCircle }
  ];

  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <SectionHeader
          title="home.deposit.title"
          subtitle="home.deposit.subtitle"
          description="home.deposit.description"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} delay={index * 100} />
          ))}
        </div>

      </div>

    </section>
  );
};


const LoansSection = () => {

  const loans = [
    { title: "home.loans.personal.title", description: "home.loans.personal.desc", icon: Users },
    { title: "home.loans.vehicle.title", description: "home.loans.vehicle.desc", icon: Car },
    { title: "home.loans.home.title", description: "home.loans.home.desc", icon: Home },
    { title: "home.loans.property.title", description: "home.loans.property.desc", icon: Building2 },
    { title: "home.loans.gold.title", description: "home.loans.gold.desc", icon: Coins },
    { title: "home.loans.deposit.title", description: "home.loans.deposit.desc", icon: Banknote }
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <SectionHeader
          title="home.loanFacility.title"
          subtitle="home.loanFacility.subtitle"
          description="home.loanFacility.description"
          centered={false}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loans.map((loan, index) => (
            <ServiceCard key={index} {...loan} delay={index * 100} variant="navy" />
          ))}
        </div>

      </div>

    </section>
  );
};


// --- Stats Counter Section ---
const StatsSection = () => {

  const stats = [
    { title: "home.stats.years", value: 25, icon: ShieldCheck },
    { title: "home.stats.members", value: 24522, icon: Users },
    { title: "home.stats.turnover", value: 15000000000, icon: Landmark },
    { title: "home.stats.branches", value: 15, icon: MapPin },
  ];

  const [start, setStart] = useState(false);
  const sectionRef = React.useRef(null);

  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

  }, []);

  return (

    <section
      ref={sectionRef}
      className="py-15 bg-yellow-400 text-gray-900"
    >

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {stats.map((stat, index) => (
          <CounterCard key={index} stat={stat} start={start} />
        ))}

      </div>

    </section>

  );
};


const CounterCard = ({ stat, start }) => {

  const { t } = useTranslation();

  const { title, value, icon: Icon } = stat;
  const [count, setCount] = useState(0);

  useEffect(() => {

    if (!start) return;

    let current = 0;
    const duration = 2000;
    const increment = value / (duration / 20);

    const timer = setInterval(() => {

      current += increment;

      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(current));
      }

    }, 20);

    return () => clearInterval(timer);

  }, [start, value]);

  return (

    <div className="bg-red-600 rounded-3xl p-8 text-center text-white hover:bg-red-700 hover:-translate-y-2 transition-all duration-300 shadow-xl">

      <div className="flex justify-center mb-5">
        <Icon size={40} />
      </div>

      <h3 className="uppercase tracking-widest text-xs font-semibold mb-3">
        {t(title)}
      </h3>

      <p className="text-3xl font-black">
        {count.toLocaleString()}
      </p>

    </div>

  );
};


// --- Main App Component ---
// const App = () => {

//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const navigate = useNavigate();

//   useEffect(() => {

//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev === SLIDE_DATA.length - 1 ? 0 : prev + 1));
//     }, 5000);
// import { useTranslation } from "react-i18next";

const App = () => {

  const { t } = useTranslation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === SLIDE_DATA.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer);

  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">

      <div className="flex flex-col lg:flex-row">

        {/* ================= SLIDER (LEFT) ================= */}
        <div className="w-full lg:w-[75%]">
          <div className="relative overflow-hidden bg-white h-[420px] lg:h-[480px]">

            <div
              className="flex transition-transform duration-700 ease-in-out h-full"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >

              {SLIDE_DATA.map((slide, index) => (

                <div
                  key={index}
                  className={`min-w-full flex flex-col lg:flex-row items-center justify-between ${slide.bg} py-10 px-6 lg:px-16 gap-8 h-full`}
                >

                  {/* LEFT TEXT */}
                  <div className="w-full lg:w-1/2 space-y-5">

                    <div className="inline-block px-4 py-1 bg-brand-orange text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
                      {t("home.slider.newScheme")}
                    </div>

                    <h2 className="text-3xl lg:text-4xl font-black text-brand-navy leading-tight">
                      {t(slide.title)}
                    </h2>

                    <h3 className="text-lg font-bold text-brand-orange">
                      {t(slide.subtitle)}
                    </h3>

                    <p className="text-slate-600 leading-relaxed max-w-md">
                      {t(slide.description)}
                    </p>

                    <div className="flex items-center gap-6 pt-2">

                      <div>

                        <div className="text-3xl font-black text-brand-navy">
                          {slide.rate}
                        </div>

                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          {t("home.slider.interestRate")}
                        </div>

                      </div>

                    </div>

                  </div>

                  {/* RIGHT IMAGE */}
                  <div className="w-full lg:w-1/2">

                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-[250px] lg:h-[350px] object-cover rounded-2xl shadow-xl"
                    />

                  </div>

                </div>

              ))}

            </div>
          </div>
        </div>


        {/* ================= GOVERNMENT SCHEME SIDEBAR ================= */}
        <div className="w-full lg:w-[25%] bg-[#f5f5f5] border border-gray-300 h-[480px] flex flex-col overflow-hidden shadow-sm">

          {/* 1. SAVINGS PLAN */}
          <div className="bg-yellow-400 text-gray-800 px-4 py-2 text-[15px] font-bold uppercase border-b border-gray-300">
            {t("home.sidebar.savingsPlan")}
          </div>


          {/* SCROLLING ZONE 1 */}
          <div className="flex-1 overflow-hidden relative group">
            <div className="animate-scroll-vertical flex flex-col">

              <ul>

                <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
                  <span className="text-red-600 font-bold">•</span>
                  {t("home.sidebar.savings1")}
                </li>

                <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
                  <span className="text-red-600 font-bold">•</span>
                  {t("home.sidebar.savings2")}
                </li>

              </ul>

              {/* Duplicate for seamless loop */}

              <ul aria-hidden="true">

                <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
                  <span className="text-red-600 font-bold">•</span>
                  {t("home.sidebar.savings1")}
                </li>

              </ul>

            </div>
          </div>
{/* 2. DEPOSIT SCHEME */}
<div className="bg-yellow-400 text-gray-800 px-4 py-2 text-[15px] font-bold uppercase border-b border-gray-300">
  {t("home.sidebar.depositScheme")}
</div>

{/* SCROLLING ZONE 2 */}
<div className="flex-1 overflow-hidden relative group">
  <div className="animate-scroll-vertical flex flex-col">
    <ul>
      <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
        <span className="text-red-600 font-bold">•</span>
        {t("home.sidebar.lakhLakshmi")}
      </li>

      <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
        <span className="text-red-600 font-bold">•</span>
        {t("home.sidebar.welfareDeposit")}
      </li>

      <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
        <span className="text-red-600 font-bold">•</span>
        {t("home.sidebar.retirementScheme")}
      </li>
    </ul>

    <ul aria-hidden="true">
      <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
        <span className="text-red-600 font-bold">•</span>
        {t("home.sidebar.lakhLakshmi")}
      </li>
    </ul>
  </div>
</div>


{/* 3. LOAN SCHEME */}
<div className="bg-yellow-400 text-gray-800 px-4 py-2 text-[15px] font-bold uppercase border-b border-gray-300">
  {t("home.sidebar.loanScheme")}
</div>

{/* SCROLLING ZONE 3 */}
<div className="flex-1 overflow-hidden relative group">
  <div className="animate-scroll-vertical flex flex-col">
    <ul>

      <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
        <span className="text-red-600 font-bold">•</span>
        {t("home.sidebar.generalLoan")}
      </li>

      <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
        <span className="text-red-600 font-bold">•</span>
        {t("home.sidebar.vehicleLoan")}
      </li>

      <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
        <span className="text-red-600 font-bold">•</span>
        {t("home.sidebar.homeLoan")}
      </li>

    </ul>

    <ul aria-hidden="true">
      <li className="px-4 py-2 text-[14px] font-medium text-red-700 border-b border-gray-200 flex gap-2">
        <span className="text-red-600 font-bold">•</span>
        {t("home.sidebar.generalLoan")}
      </li>
    </ul>
  </div>
</div>


<style
  dangerouslySetInnerHTML={{
    __html: `
      @keyframes scrollVertical {
        0% { transform: translateY(0); }
        100% { transform: translateY(-50%); }
      }
      .animate-scroll-vertical {
        animation: scrollVertical 12s linear infinite;
      }
      .group:hover .animate-scroll-vertical {
        animation-play-state: paused;
      }
    `,
  }}
/>
</div>
</div>


{/* New About Intro Section Included Here */}
<AboutIntro />

{/* 4. Sections */}
<ServicesSection />
<StatsSection />
<LoansSection />

</div>
);
};


// Subcomponent for Navigation
const NavItem = ({ title, children }) => {

const [isOpen, setIsOpen] = useState(false);

return (

<div
  className="relative group"
  onMouseEnter={() => setIsOpen(true)}
  onMouseLeave={() => setIsOpen(false)}
>

<button className="flex items-center gap-1 py-7 px-3 font-bold text-slate-700 hover:text-brand-orange transition-colors cursor-pointer uppercase text-[11px] tracking-wider">
  {title}
  <ChevronDown
    size={12}
    className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
  />
</button>

<div
  className={`absolute top-full left-0 w-64 bg-white shadow-2xl rounded-b-xl border-t-4 border-brand-orange transition-all duration-300 z-[100] ${
    isOpen
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-2 pointer-events-none"
  }`}
>

<div className="py-2">{children}</div>

</div>

</div>

);
};


const DropdownLink = ({ icon: Icon, title, onClick }) => {

return (

<button
  onClick={onClick}
  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-700 hover:bg-brand-orange hover:text-white transition-all"
>
  <Icon size={16} />
  {title}
</button>

);

};

export default App;