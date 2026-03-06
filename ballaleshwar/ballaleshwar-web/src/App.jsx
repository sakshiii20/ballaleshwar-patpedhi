

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import MembershipForm from "./pages/MembershipForm";

import BoardOfDirectors from "./pages/BoardOfDirectors";
import Navbar from "./components/Navbar";
import NaviMumbaiBranches from "./pages/NaviMumbaiBranches";
import MumbaiBranches from "./pages/MumbaiBranches";
import ThaneBranch from "./pages/ThaneBranch";
import PuneBranch from "./pages/PuneBranch";
import BranchOfficers from "./pages/BranchOfficers";
import ApplyNow from "./pages/ApplyNow";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import { Import } from "lucide-react";
import MobileApp from "./pages/MobileApp";
import NEFT from "./pages/NEFT";
import PersonalLoan from "./pages/PersonalLoan";
import VehicleMortgage from "./pages/VehicleMortgage";
import HomeLoan from "./pages/HomeLoan";
import DepositLoan from "./pages/DepositLoan.jsx";
import RealEstateMortgage from "./pages/RealEstateMortgage";
import SonetaranLoan from "./pages/SonetaranLoan.jsx";
import term from "./pages/TermDeposit.jsx";
import SavingsDeposit from "./pages/SavingsDeposit.jsx";
import ExcellenceSavingsDeposit from "./pages/ExcellenceSavingsDeposit.jsx";
import TermDeposit from "./pages/TermDeposit.jsx";
import DoubleDeposit from "./pages/DoubleDeposit.jsx";
import MonthlyFixedDeposit from "./pages/MonthlyFixedDeposit.jsx";
import PeriodicMonthly from "./pages/PeriodicMeltingDeposit.jsx";
import Lakshadhish from "./pages/Lakshadhish";
import ChildDev from "./pages/ChildDev";
import Footer from "./components/Footer.jsx";
function App() {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/membership" element={<MembershipForm />} />
       
         <Route path="/board-of-directors" element={<BoardOfDirectors />} />
         <Route path="/navi-mumbai-branches" element={<NaviMumbaiBranches />} />
         <Route path="/mumbai-branches" element={<MumbaiBranches />} />
         <Route path="/thane" element={<ThaneBranch />} />
         <Route path="/pune-branch" element={<PuneBranch />} />
         <Route path="/branch-officers" element={<BranchOfficers />} />
         <Route path="/apply-now" element={<ApplyNow />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/about" element={<About />} />
         <Route path="/gallery" element={<Gallery />} />
         <Route path="/mobile-app" element={<MobileApp />} />
          <Route path="/neft-app" element={<NEFT />} />
          <Route path="/personal-loan" element={<PersonalLoan />} />
          <Route path="/vehicle-m" element={<VehicleMortgage />} />
          <Route path="/home-shop" element={<HomeLoan />} />
           <Route path="/real-estate" element={<RealEstateMortgage />} />
           <Route path="/sone-taran" element={<SonetaranLoan />} />
           <Route path="/deposit" element={<DepositLoan />} />
           <Route path="/saving" element={<SavingsDeposit />} />
            <Route path="/exc-saving" element={<ExcellenceSavingsDeposit />} />
            <Route path="/term" element={<TermDeposit />} />
            <Route path="/double" element={<DoubleDeposit />} />
            <Route path="/month" element={<MonthlyFixedDeposit />} />
            <Route path="/periodic" element={<PeriodicMonthly />} />
            <Route path="/lakshadhish" element={<Lakshadhish />} />
            <Route path="/child-dev" element={<ChildDev />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;