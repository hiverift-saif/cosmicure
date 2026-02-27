import React from 'react';
import HeroSection from './HeroSection';
import ActionCTABar from './ActionCTABar';
import SurgerySection from './SurgerySection';
import InternationalPatients from './InternationalPatients';
import WhyChooseUs from './WhyChooseUs';
import Testimonials from './Testimonials';
import TreatmentJourney from './TreatmentJourney';
import BlogCarousel from './BlogCarousel';
import VideoPlaylist from './VideoPlaylist';
import HospitalNetwork from './HospitalNetwork';
import SurgeryBanner from './SurgeryBanner';
import DoctorGallery from './DoctorGallery';

const Home = () => {
  return (

    <>
    
    <HeroSection/>
    <ActionCTABar/>
    <SurgerySection/>
    <InternationalPatients/>
    <WhyChooseUs/>
    <DoctorGallery />

    <Testimonials/>
    <TreatmentJourney/>
    <BlogCarousel/>
    {/* <VideoPlaylist/> */}
    {/* <HospitalNetwork/> */}
    <SurgeryBanner/>
    
    </>

  );
};

export default Home;