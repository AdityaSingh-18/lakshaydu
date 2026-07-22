import React from 'react'
import Hero from './Component/Hero'
import AboutSection from './Component/AboutSection'
import DelhiUniversity from './Component/DelhiUniversity'
// import ServicesSection from './Component/ServicesSection'
import RoadmapTimeline from './Component/RoadmapTimeline'
import SuccessStories from './Component/SuccessStories'
import CollegeExplorer from './Component/CollegeExplorer'
import Consultation from './Component/Consultation'
export default function page() {
  return (
    <>
    <Hero/>
    <AboutSection/>
    <DelhiUniversity/>
    {/* <ServicesSection/> */}
    <RoadmapTimeline/>
    {/* <SuccessStories/> */}
    <CollegeExplorer/>
    <Consultation/>
    </>
  )
}
