// import React from 'react';

// const MembershipApplication = () => {
//   return (
//     <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
//       <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        
//         {/* Header with Matched Red #D10007 */}
//         <div className="bg-[#D10007] py-8 px-4 text-center shadow-md">
//           <h1 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
//             Fill out the membership application form
//           </h1>
//           <div className="h-1 w-24 bg-white/30 mx-auto mt-2 rounded-full"></div>
//         </div>

//         <form className="p-6 md:p-10 space-y-12">
          
//           {/* Section 1: Administrative & Identity */}
//           <section>
//             <div className="flex items-center mb-6 border-b border-gray-100 pb-2">
//               <span className="bg-[#D10007] text-white text-xs font-bold px-2 py-1 rounded mr-3">01</span>
//               <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">Office Use & Identity</h3>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <InputField label="Member No." placeholder="Member No." disabled className="bg-gray-50" />
//               <InputField label="MWF No." placeholder="स. क. नि. क्र." />
//               <InputField label="Savings Account No" placeholder="Savings Account No" />
//               <InputField label="Client ID" placeholder="client id" />
//               <SelectField label="Branch" options={['Main Branch', 'Branch A', 'Branch B']} />
//               <div>
//                 <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Applicant's photo</label>
//                 <input type="file" className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-red-50 file:text-[#D10007] hover:file:bg-red-100 transition-all cursor-pointer" />
//               </div>
//             </div>
//           </section>

//           {/* Section 2: Applicant Personal Details */}
//           <section>
//             <div className="flex items-center mb-6 border-b border-gray-100 pb-2">
//               <span className="bg-[#D10007] text-white text-xs font-bold px-2 py-1 rounded mr-3">02</span>
//               <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">Applicant Details</h3>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//               <InputField label="Applicant First Name" placeholder="Applicant First Name" />
//               <InputField label="Applicant's middle name" placeholder="Applicants middle name" />
//               <InputField label="Applicant Surname" placeholder="Applicant Surname" />
//               <InputField label="Applicant age" placeholder="अर्जादार वय" />
//               <InputField label="Applicant Date of Birth" type="date" />
//               <div className="flex flex-col justify-center">
//                 <span className="text-xs font-bold text-gray-500 uppercase mb-2">Member of other financial institution</span>
//                 <div className="flex space-x-6">
//                   <label className="flex items-center cursor-pointer group">
//                     <input type="radio" name="other_inst" className="w-4 h-4 text-[#D10007] focus:ring-[#D10007] border-gray-300" />
//                     <span className="ml-2 text-sm text-gray-700 group-hover:text-[#D10007] transition-colors">Yes</span>
//                   </label>
//                   <label className="flex items-center cursor-pointer group">
//                     <input type="radio" name="other_inst" className="w-4 h-4 text-[#D10007] focus:ring-[#D10007] border-gray-300" defaultChecked />
//                     <span className="ml-2 text-sm text-gray-700 group-hover:text-[#D10007] transition-colors">No</span>
//                   </label>
//                 </div>
//               </div>
//             </div>
//             <div className="space-y-4">
//               <InputField label="Current residential address" placeholder="Current residential address" fullWidth />
//               <InputField label="Permanent village address" placeholder="Permanent village address" fullWidth />
//               <InputField label="Business/work address" placeholder="Business/work address" fullWidth />
//             </div>
//           </section>

//           {/* Section 3: Financial Details (Values exactly as per image) */}
//           <section className="bg-gray-50 p-6 rounded-xl border border-gray-200">
//             <div className="flex items-center mb-6 border-b border-gray-200 pb-2">
//               <span className="bg-[#D10007] text-white text-xs font-bold px-2 py-1 rounded mr-3">03</span>
//               <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">Financial Information (Rs.)</h3>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <InputField label="Member share amount Rs." defaultValue="500" />
//               <InputField label="Member Welfare Fund Rs." defaultValue="200" />
//               <InputField label="Savings deposit amount Rs." defaultValue="250" />
//               <InputField label="Membership Admission Fee Rs." defaultValue="10" />
//               <InputField label="Other deposits Rs." defaultValue="40" />
//               <InputField label="Total membership subscription Rs." defaultValue="1000" className="bg-white border-[#D10007] text-[#D10007] font-bold" />
//               <InputField label="Monthly Income Rs" placeholder="Monthly Income Rs" />
//               <InputField label="Annual income Rs" placeholder="Annual income Rs" />
//             </div>
//           </section>

//           {/* Section 4: Contact & Identification */}
//           <section>
//             <div className="flex items-center mb-6 border-b border-gray-100 pb-2">
//               <span className="bg-[#D10007] text-white text-xs font-bold px-2 py-1 rounded mr-3">04</span>
//               <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">Contact & ID Proofs</h3>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               <InputField label="PAN number" placeholder="PAN NUMBER" />
//               <InputField label="Aadhaar Card No" placeholder="Aadhaar Card No" />
//               <InputField label="E-mail" type="email" placeholder="E-mail" />
//               <InputField label="Telephone number" placeholder="Telephone number" />
//               <div className="md:col-span-2">
//                 <InputField label="Mobile Number (RTGS, NEFT, Mobile App, QR Code SMS facility)" placeholder="Mobile Number" fullWidth />
//               </div>
//             </div>
//           </section>

//           {/* Section 5: Heir / Nominee Details */}
//           <section className="bg-[#D10007]/5 p-6 rounded-xl border border-red-100">
//             <div className="flex items-center mb-6 border-b border-red-100 pb-2">
//               <span className="bg-[#D10007] text-white text-xs font-bold px-2 py-1 rounded mr-3">05</span>
//               <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">Heir Details</h3>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//               <InputField label="First name of the heir" placeholder="First name of the heir" />
//               <InputField label="Heir's middle name" placeholder="Heirs middle name" />
//               <InputField label="Heir surname" placeholder="Heir surname" />
//               <InputField label="Heir age" placeholder="Heir age" />
//               <InputField label="Heir's date of birth" type="date" />
//               <SelectField label="Relationship with the applicant" options={['Father', 'Mother', 'Spouse', 'Son', 'Daughter']} />
//             </div>
//             <InputField label="Heir's address" placeholder="Heirs address" fullWidth />
//           </section>

//           {/* Footer: Signature and Submission */}
//           <div className="pt-10 border-t flex flex-col md:flex-row items-center justify-between gap-10">
//             <div className="w-full md:w-1/3">
//               <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Applicant's signature</label>
//               <div className="relative group border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#D10007] hover:bg-red-50 transition-all cursor-pointer">
//                 <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
//                 <p className="text-sm text-gray-400 group-hover:text-[#D10007] font-medium">Choose File (No file chosen)</p>
//               </div>
//             </div>

//             <button 
//               type="submit" 
//               className="w-full md:w-1/2 bg-[#D10007] text-white py-5 px-10 rounded-xl font-black text-xl uppercase tracking-widest shadow-2xl hover:bg-[#b00006] hover:-translate-y-1 transform transition-all active:scale-95 focus:ring-4 focus:ring-red-200"
//             >
//               Apply Now
//             </button>
//           </div>
//         </form>
//       </div>
//       <p className="text-center text-gray-400 text-xs mt-8 pb-10">© 2026 Membership Registration System. All rights reserved.</p>
//     </div>
//   );
// };

// // Reusable Custom Input Component
// const InputField = ({ label, type = "text", fullWidth, className, ...props }) => (
//   <div className={fullWidth ? "w-full" : ""}>
//     <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">{label}</label>
//     <input
//       type={type}
//       className={`block w-full rounded-lg border-gray-300 border px-4 py-3 text-gray-900 shadow-sm transition-all duration-200 focus:border-[#D10007] focus:ring-2 focus:ring-[#D10007]/10 outline-none sm:text-sm placeholder:text-gray-300 ${className}`}
//       {...props}
//     />
//   </div>
// );

// // Reusable Custom Select Component
// const SelectField = ({ label, options }) => (
//   <div>
//     <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">{label}</label>
//     <select className="block w-full rounded-lg border-gray-300 border px-4 py-3 text-gray-900 shadow-sm focus:border-[#D10007] focus:ring-2 focus:ring-[#D10007]/10 outline-none sm:text-sm bg-white cursor-pointer appearance-none">
//       <option value="">Select option</option>
//       {options.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
//     </select>
//   </div>
// );

// export default MembershipApplication;

import React from "react";
import { useTranslation } from "react-i18next";

const MembershipApplication = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        
        <div className="bg-[#D10007] py-8 px-4 text-center shadow-md">
          <h1 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
            {t("membership.title")}
          </h1>
        </div>

        <form className="p-6 md:p-10 space-y-12">

{/* SECTION 1 */}

<section>
<h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
{t("membership.section1")}
</h3>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

<InputField label={t("membership.memberNo")} />
<InputField label={t("membership.mwfNo")} />
<InputField label={t("membership.savingsAccount")} />
<InputField label={t("membership.clientId")} />

<SelectField
label={t("membership.branch")}
options={[
t("membership.branchMain"),
t("membership.branchA"),
t("membership.branchB")
]}
/>

<div>
<label className="block text-xs font-bold text-gray-500 uppercase mb-1">
{t("membership.photo")}
</label>
<input type="file"/>
</div>

</div>
</section>


{/* SECTION 2 */}

<section>
<h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
{t("membership.section2")}
</h3>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

<InputField label={t("membership.firstName")} />
<InputField label={t("membership.middleName")} />
<InputField label={t("membership.surname")} />
<InputField label={t("membership.age")} />
<InputField label={t("membership.dob")} type="date"/>

<div>
<span className="text-xs font-bold text-gray-500 uppercase mb-2">
{t("membership.otherInstitution")}
</span>

<div className="flex space-x-6">
<label>
<input type="radio" name="other_inst"/>
{t("membership.yes")}
</label>

<label>
<input type="radio" name="other_inst"/>
{t("membership.no")}
</label>
</div>
</div>

</div>

<InputField label={t("membership.currentAddress")} fullWidth />
<InputField label={t("membership.permanentAddress")} fullWidth />
<InputField label={t("membership.workAddress")} fullWidth />

</section>


{/* SECTION 3 */}

<section>

<h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
{t("membership.section3")}
</h3>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

<InputField label={t("membership.shareAmount")} defaultValue="500"/>
<InputField label={t("membership.welfareFund")} defaultValue="200"/>
<InputField label={t("membership.savingsDeposit")} defaultValue="250"/>
<InputField label={t("membership.admissionFee")} defaultValue="10"/>
<InputField label={t("membership.otherDeposit")} defaultValue="40"/>
<InputField label={t("membership.totalSubscription")} defaultValue="1000"/>

<InputField label={t("membership.monthlyIncome")} />
<InputField label={t("membership.annualIncome")} />

</div>
</section>


{/* SECTION 4 */}

<section>

<h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
{t("membership.section4")}
</h3>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

<InputField label={t("membership.pan")} />
<InputField label={t("membership.aadhaar")} />
<InputField label={t("membership.email")} />
<InputField label={t("membership.telephone")} />

<InputField label={t("membership.mobile")} fullWidth/>

</div>

</section>


{/* SECTION 5 */}

<section>

<h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
{t("membership.section5")}
</h3>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

<InputField label={t("membership.heirFirst")} />
<InputField label={t("membership.heirMiddle")} />
<InputField label={t("membership.heirSurname")} />
<InputField label={t("membership.heirAge")} />
<InputField label={t("membership.heirDob")} type="date"/>

<SelectField
label={t("membership.relationship")}
options={[
t("membership.father"),
t("membership.mother"),
t("membership.spouse"),
t("membership.son"),
t("membership.daughter")
]}
/>

</div>

<InputField label={t("membership.heirAddress")} fullWidth />

</section>


<button type="submit" >
{t("membership.apply")}
</button>

</form>

</div>

</div>

);
};
// Reusable Input Component
const InputField = ({ label, type = "text", fullWidth, className = "", ...props }) => (
  <div className={fullWidth ? "w-full md:col-span-3" : ""}>
    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">
      {label}
    </label>

    <input
      type={type}
      className={`block w-full rounded-lg border-gray-300 border px-4 py-3 text-gray-900 shadow-sm transition-all duration-200 focus:border-[#D10007] focus:ring-2 focus:ring-[#D10007]/10 outline-none sm:text-sm placeholder:text-gray-300 ${className}`}
      {...props}
    />
  </div>
);


// Reusable Select Component
const SelectField = ({ label, options }) => (
  <div>
    <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">
      {label}
    </label>

    <select className="block w-full rounded-lg border-gray-300 border px-4 py-3 text-gray-900 shadow-sm focus:border-[#D10007] focus:ring-2 focus:ring-[#D10007]/10 outline-none sm:text-sm bg-white cursor-pointer appearance-none">
      <option value="">Select option</option>

      {options.map((opt, i) => (
        <option key={i} value={opt}>
          {opt}
        </option>
      ))}

    </select>
  </div>
);
export default MembershipApplication;

