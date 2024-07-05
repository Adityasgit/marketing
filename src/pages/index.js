"use client";
// client sice componet for the animations of framermotion

// imports section of home page
import CustomFooter from '@/components/CustomFooter'
import HeroSection from '@/components/home/HeroSection'
import AssessmentWorks from '@/components/home/AssessmentWorks'
import { ScoreConcept, ScoreConceptCarousel } from '@/components/home/ScoreConcept'
import ReportWorks from '@/components/home/ReportWorks'
import Testimonials from '@/components/home/Testimonials'


import React, { useEffect, useState } from 'react'

const Index = () => {
  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    console.log(window)

    // Initial check
    handleResize();

    // Listen for window resize events
    window.addEventListener('resize', handleResize);

  }, []);

  return (
    <div id='home'>
      <HeroSection />
      <AssessmentWorks />
      {isDesktop ? <ScoreConcept /> : <ScoreConceptCarousel />}
      <ReportWorks />
      <Testimonials />
      <CustomFooter />
    </div>
  )
}

export default Index