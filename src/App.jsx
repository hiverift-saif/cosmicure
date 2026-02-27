import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { ModalProvider } from './components/ModalContext'; 
import ConsultationModal from './components/ConsultationModal';
// import ScrollToTop from './components/ScrollToTop';

// --- 1. COSMETIC ---
import BreastImplant from './components/Cosmetic/BreastImplant';
import Blepharoplasty from './components/Cosmetic/Blepharoplasty';
import Gynecomastia from './components/Cosmetic/Gynecomastia';
import HairTransplant from './components/Cosmetic/HairTransplant';
import Facelift from './components/Cosmetic/Facelift';
import Liposuction from './components/Cosmetic/Liposuction';
import Rhinoplasty from './components/Cosmetic/Rhinoplasty';

// --- 2. PROCTOLOGY ---
import Piles from './components/Proctology/Piles';
import AnalFissure from './components/Proctology/AnalFissure';
import AnalFistula from './components/Proctology/AnalFistula';
import PilonidalSinus from './components/Proctology/PilonidalSinus';
import RectalProlapse from './components/Proctology/RectalProlapse';

// --- 3. LAPAROSCOPY ---
import LapChole from './components/Laparoscopy/LapChole';
import HerniaSurgery from './components/Laparoscopy/HerniaSurgery';
import Lipoma from './components/Laparoscopy/Lipoma';

// --- 4. GYNAECOLOGY ---
import LAVH from './components/Gynaecology/LAVH';
import NormalDelivery from './components/Gynaecology/NormalDelivery';
import CSection from './components/Gynaecology/CSection';

// --- 5. ENT ---
import CochlearImplant from './components/ENT/CochlearImplant';
import Septoplasty from './components/ENT/Septoplasty';
import Tympanoplasty from './components/ENT/Tympanoplasty';
import FESS from './components/ENT/FESS';

// --- 6. UROLOGY ---
import KidneyStoneTreatment from './components/Urology/KidneyStoneTreatment';
import Cystoscopy from './components/Urology/Cystoscopy';
import ProstateSurgery from './components/Urology/ProstateSurgery';

// --- 7. ORTHOPEDICS ---
import TotalKneeReplacement from './components/Orthopedics/TotalKneeReplacement';
import TotalHipReplacement from './components/Orthopedics/TotalHipReplacement';
import ACLReconstruction from './components/Orthopedics/ACLReconstruction';

// --- 8. WEIGHT LOSS ---
import BariatricSurgery from './components/WeightLoss/BariatricSurgery';
import SpatzIntragastricBalloon from './components/WeightLoss/SpatzIntragastricBalloon';

// --- 9. FERTILITY ---
import IVFTreatment from './components/Fertility/IVFTreatment';
import IUITreatment from './components/Fertility/IUITreatment';
import FemaleInfertility from './components/Fertility/FemaleInfertility';
import MaleInfertility from './components/Fertility/MaleInfertility';
import EggFreezing from './components/Fertility/EggFreezing';
import EmbryoTransfer from './components/Fertility/EmbryoTransfer';

// --- 10. NEURO & SPINE ---
import SpineSurgery from './components/NeuroSpine/SpineSurgery';
import SpineInjections from './components/NeuroSpine/SpineInjections';
import BlockInjections from './components/NeuroSpine/BlockInjections';

// --- 11. ONCOLOGY ---
import BreastCancer from './components/Oncology/BreastCancer';
import CervicalCancer from './components/Oncology/CervicalCancer';
import OralCancer from './components/Oncology/OralCancer';

// Special Component
import Uro from './components/Uro'; 
import ConsultationForm from './components/ConsultationModal';
import AboutUs from './components/AboutUs';
import BreastReduction from './components/Cosmetic/Breastreduction';
import CystRemoval from './components/Cosmetic/Cystremoval';
import Abdominoplasty from './components/Cosmetic/Abdominoplasty';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import DoctorGallery from './pages/DoctorGallery';
import FloatingWhatsApp from './components/FloatingWhatsApp';


const App = () => {
  return (
    <div className="font-sans antialiased">
      {/* <ScrollToTop />   */}
      <ModalProvider>

      
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* COSMETIC ROUTES */}
          <Route path="/treatment/breast-implant" element={<BreastImplant />} />
          <Route path="/treatment/blepharoplasty" element={<Blepharoplasty />} />
          <Route path="/treatment/gynecomastia" element={<Gynecomastia />} />
          <Route path="/treatment/hair-transplant" element={<HairTransplant />} />
          <Route path="/treatment/facelift" element={<Facelift />} />
          <Route path="/treatment/liposuction" element={<Liposuction />} />
          <Route path="/treatment/rhinoplasty" element={<Rhinoplasty />} />
          <Route path="/treatment/breast-reduction" element={<BreastReduction />} />
          <Route path="/treatment/cyst-removal-surgery" element={<CystRemoval />} />
          <Route path="/treatment/abdominoplasty" element={<Abdominoplasty />} />
          
          {/* PROCTOLOGY ROUTES */}
          <Route path="/treatment/piles" element={<Piles />} />
          <Route path="/treatment/anal-fissure" element={<AnalFissure />} />
          <Route path="/treatment/anal-fistula" element={<AnalFistula />} />
          <Route path="/treatment/pilonidal-sinus" element={<PilonidalSinus />} />
          <Route path="/treatment/rectal-prolapse" element={<RectalProlapse />} />

          {/* LAPAROSCOPY ROUTES */}
          <Route path="/treatment/lap-chole" element={<LapChole />} />
          <Route path="/treatment/hernia-surgery" element={<HerniaSurgery />} />
          <Route path="/treatment/lipoma" element={<Lipoma />} />

          {/* GYNAECOLOGY ROUTES */}
          <Route path="/treatment/lavh" element={<LAVH />} />
          <Route path="/treatment/normal-delivery" element={<NormalDelivery />} />
          <Route path="/treatment/c-section" element={<CSection />} />

          {/* ENT ROUTES */}
          <Route path="/treatment/cochlear-implant" element={<CochlearImplant />} />
          <Route path="/treatment/septoplasty" element={<Septoplasty />} />
          <Route path="/treatment/tympanoplasty" element={<Tympanoplasty />} />
          <Route path="/treatment/fess" element={<FESS />} />

          {/* UROLOGY ROUTES */}
          <Route path="/treatment/kidney-stone-treatment" element={<KidneyStoneTreatment />} />
          <Route path="/treatment/cystoscopy" element={<Cystoscopy />} />
          <Route path="/treatment/prostate-surgery" element={<ProstateSurgery />} />

          {/* ORTHOPEDICS ROUTES */}
          <Route path="/treatment/total-knee-replacement" element={<TotalKneeReplacement />} />
          <Route path="/treatment/total-hip-replacement" element={<TotalHipReplacement />} />
          <Route path="/treatment/acl-reconstruction" element={<ACLReconstruction />} />

          {/* WEIGHT LOSS ROUTES */}
          <Route path="/treatment/bariatric-surgery" element={<BariatricSurgery />} />
          <Route path="/treatment/spatz-intragastric-balloon" element={<SpatzIntragastricBalloon />} />

          {/* FERTILITY ROUTES */}
          <Route path="/treatment/ivf-treatment" element={<IVFTreatment />} />
          <Route path="/treatment/iui-treatment" element={<IUITreatment />} />
          <Route path="/treatment/female-infertility" element={<FemaleInfertility />} />
          <Route path="/treatment/male-infertility" element={<MaleInfertility />} />
          <Route path="/treatment/egg-freezing" element={<EggFreezing />} />
          <Route path="/treatment/embryo-transfer" element={<EmbryoTransfer />} />

          {/* NEURO & SPINE ROUTES */}
          <Route path="/treatment/spine-surgery" element={<SpineSurgery />} />
          <Route path="/treatment/spine-injections" element={<SpineInjections />} />
          <Route path="/treatment/block-injections" element={<BlockInjections />} />

          {/* ONCOLOGY ROUTES */}
          <Route path="/treatment/breast-cancer" element={<BreastCancer />} />
          <Route path="/treatment/cervical-cancer" element={<CervicalCancer />} />
          <Route path="/treatment/oral-cancer" element={<OralCancer />} />
                    <Route path="/ConsultationForm" element={<ConsultationForm />} />
                    <Route path='/AboutUs' element={<AboutUs/>}/>
<Route path="/blog" element={<Blog />} />
<Route path="/blog/:id" element={<BlogDetails />} />
{/* <Route path="/FloatingWhatsApp.jsx" element={<FloatingWhatsAp />} /> */}


          {/* Special Route */}
          <Route path="/treatment/urogynaecology" element={<Uro />} />

          {/* 404 Redirect */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
      
      <ConsultationModal /> {/* Yeh har page par globally available rahega */}
      <FloatingWhatsApp />
      </ModalProvider>
    </div>
  );
};

export default App;