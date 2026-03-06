// import React from 'react';
// import { MapPin, Mail, Phone, ChevronRight, Instagram, Facebook, Shield } from 'lucide-react';

// const Footer = () => {
//   return (
//     <footer className="bg-[#0a0a0a] text-white pt-20 pb-10 border-t border-brand-orange/30">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
//           {/* Contact Section */}
//           <div className="space-y-8">
//             <div>
//               <h4 className="text-xl font-black tracking-tighter text-white mb-2 underline decoration-brand-orange decoration-4 underline-offset-8 uppercase">संपर्क</h4>
//               <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-4">Administrative Office</p>
//             </div>
//             <div className="space-y-6">
//               <div className="flex gap-4 group">
//                 <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-orange transition-colors">
//                   <MapPin size={18} className="text-brand-orange group-hover:text-white" />
//                 </div>
//                 <p className="text-sm text-slate-400 leading-relaxed">Natraj Co-op. Housing Society Ltd., Shop No. 5A, Plot No. 15, Sector 4, Sanpada, Navi Mumbai - 400705</p>
//               </div>
//               <div className="flex gap-4 group">
//                 <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-orange transition-colors">
//                   <Mail size={18} className="text-brand-orange group-hover:text-white" />
//                 </div>
//                 <p className="text-sm text-slate-400 self-center">ballaleshwar18@yahoo.in</p>
//               </div>
//               <div className="flex gap-4 group">
//                 <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-orange transition-colors">
//                   <Phone size={18} className="text-brand-orange group-hover:text-white" />
//                 </div>
//                 <div className="text-sm text-slate-400 self-center">
//                   <p className="font-bold text-white">022-27750568</p>
//                   <p className="font-bold text-white">022-27750569</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Loan Facility */}
//           <div>
//             <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-10 border-b border-white/10 pb-4">Loan facility</h5>
//             <ul className="space-y-4">
//               {['Personal loan', 'Vehicle mortgage', 'Home / Shop Loan', 'Real estate mortgage loan', 'Sonetaran loan', 'Deposit loan'].map((item) => (
//                 <li key={item} className="flex items-center gap-2 text-sm text-slate-500 hover:text-brand-orange cursor-pointer transition-colors group">
//                   <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /> {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Deposit Facility */}
//           <div>
//             <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-10 border-b border-white/10 pb-4">Deposit facility</h5>
//             <ul className="space-y-4">
//               {['Savings deposits', 'Excellence Savings Deposit', 'Term deposit', 'Double deposit', 'Monthly fixed deposit', 'periodic melting', 'Lakshadhish keep', 'keep child development'].map((item) => (
//                 <li key={item} className="flex items-center gap-2 text-sm text-slate-500 hover:text-brand-orange cursor-pointer transition-colors group">
//                   <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /> {item}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Branches */}
//           <div>
//             <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-10 border-b border-white/10 pb-4">Our branches</h5>
//             <div className="grid grid-cols-2 gap-x-4 gap-y-3">
//               {['Dongri', 'Kanjurmarg', 'Sanpada', 'Ghatkopar', 'Junnar', 'Nerul', 'Manchar', 'Bankarfata', 'Bhandup', 'Kalyan', 'Otur', 'Ghansoli', 'Badlapur'].map((branch) => (
//                 <div key={branch} className="flex items-center gap-2 text-[10px] font-bold text-slate-600 hover:text-white transition-colors cursor-default uppercase">
//                   <span className="w-1 h-1 rounded-full bg-brand-orange"></span> {branch}
//                 </div>
//               ))}
//             </div>
//             <div className="mt-12 pt-8 border-t border-white/5 flex items-center gap-4">
//               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Follow us:</span>
//               <div className="flex gap-3">
//                 <Instagram size={20} className="text-slate-400 hover:text-brand-orange transition-all cursor-pointer" />
//                 <Facebook size={20} className="text-slate-400 hover:text-brand-orange transition-all cursor-pointer" />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
//           <div className="flex items-center gap-4">
//             <div className="bg-brand-orange/10 p-2 rounded flex items-center gap-2 border border-brand-orange/20">
//               <Shield size={16} className="text-brand-orange" />
//               <span className="text-[10px] font-bold uppercase tracking-tighter text-brand-orange">Audit Class A+</span>
//             </div>
//             <p className="text-[10px] text-slate-600 uppercase font-bold tracking-widest">© {new Date().getFullYear()} Ballaleshwar Sahakari Patpedhi Ltd.</p>
//           </div>
//           <div className="flex gap-8 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
//             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
//             <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from 'react';
import { MapPin, Mail, Phone, ChevronRight, Instagram, Facebook, Shield } from 'lucide-react';
import { useTranslation } from "react-i18next";

const Footer = () => {

  const { t } = useTranslation();

  const loanList = [
    t("footer.loan.personal"),
    t("footer.loan.vehicle"),
    t("footer.loan.home"),
    t("footer.loan.realestate"),
    t("footer.loan.sonetaran"),
    t("footer.loan.deposit")
  ];

  const depositList = [
    t("footer.deposit.savings"),
    t("footer.deposit.excellence"),
    t("footer.deposit.term"),
    t("footer.deposit.double"),
    t("footer.deposit.monthly"),
    t("footer.deposit.periodic"),
    t("footer.deposit.lakshadhish"),
    t("footer.deposit.child")
  ];

  const branchList = [
    t("footer.branches.dongri"),
    t("footer.branches.kanjurmarg"),
    t("footer.branches.sanpada"),
    t("footer.branches.ghatkopar"),
    t("footer.branches.junnar"),
    t("footer.branches.nerul"),
    t("footer.branches.manchar"),
    t("footer.branches.bankarfata"),
    t("footer.branches.bhandup"),
    t("footer.branches.kalyan"),
    t("footer.branches.otur"),
    t("footer.branches.ghansoli"),
    t("footer.branches.badlapur")
  ];

  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-10 border-t border-brand-orange/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">

          {/* Contact Section */}
          <div className="space-y-8">
            <div>
              <h4 className="text-xl font-black tracking-tighter text-white mb-2 underline decoration-brand-orange decoration-4 underline-offset-8 uppercase">
                {t("footer.contact")}
              </h4>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-4">
                {t("footer.office")}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-orange transition-colors">
                  <MapPin size={18} className="text-brand-orange group-hover:text-white" />
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {t("footer.address")}
                </p>
              </div>

              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-orange transition-colors">
                  <Mail size={18} className="text-brand-orange group-hover:text-white" />
                </div>
                <p className="text-sm text-slate-400 self-center">
                  ballaleshwar18@yahoo.in
                </p>
              </div>

              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-orange transition-colors">
                  <Phone size={18} className="text-brand-orange group-hover:text-white" />
                </div>
                <div className="text-sm text-slate-400 self-center">
                  <p className="font-bold text-white">022-27750568</p>
                  <p className="font-bold text-white">022-27750569</p>
                </div>
              </div>
            </div>
          </div>

          {/* Loan Facility */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-10 border-b border-white/10 pb-4">
              {t("footer.loan.title")}
            </h5>

            <ul className="space-y-4">
              {loanList.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-500 hover:text-brand-orange cursor-pointer transition-colors group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Deposit Facility */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-10 border-b border-white/10 pb-4">
              {t("footer.deposit.title")}
            </h5>

            <ul className="space-y-4">
              {depositList.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-500 hover:text-brand-orange cursor-pointer transition-colors group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-10 border-b border-white/10 pb-4">
              {t("footer.branches.title")}
            </h5>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {branchList.map((branch) => (
                <div key={branch} className="flex items-center gap-2 text-[10px] font-bold text-slate-600 hover:text-white transition-colors cursor-default uppercase">
                  <span className="w-1 h-1 rounded-full bg-brand-orange"></span> {branch}
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-white/5 flex items-center gap-4">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                {t("footer.follow")}
              </span>

              <div className="flex gap-3">
                <Instagram size={20} className="text-slate-400 hover:text-brand-orange transition-all cursor-pointer" />
                <Facebook size={20} className="text-slate-400 hover:text-brand-orange transition-all cursor-pointer" />
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-brand-orange/10 p-2 rounded flex items-center gap-2 border border-brand-orange/20">
              <Shield size={16} className="text-brand-orange" />
              <span className="text-[10px] font-bold uppercase tracking-tighter text-brand-orange">
                {t("footer.audit")}
              </span>
            </div>

            <p className="text-[10px] text-slate-600 uppercase font-bold tracking-widest">
              © {new Date().getFullYear()} Ballaleshwar Sahakari Patpedhi Ltd.
            </p>
          </div>

          <div className="flex gap-8 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">{t("footer.privacy")}</a>
            <a href="#" className="hover:text-white transition-colors">{t("footer.terms")}</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;