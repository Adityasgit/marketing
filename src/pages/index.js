"use client"

import CustomFooter from '@/components/CustomFooter'
import HeroSection from '@/components/home/HeroSection'
import AssessmentWorks from '@/components/home/AssessmentWorks'
import ScoreConcept from '@/components/home/ScoreConcept'
import ReportWorks from '@/components/home/ReportWorks'
import Testimonials from '@/components/home/Testimonials'
import React from 'react'

const index = () => {
  return (
    <div id='home'>
      <HeroSection />
      <AssessmentWorks />
      <ScoreConcept />
      <ReportWorks />
      <Testimonials />
      <CustomFooter />
    </div>
  )
}

export default index