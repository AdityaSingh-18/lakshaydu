"use client";

import React from 'react';
import { useParams } from 'next/navigation'; 
import CampusHeroSection from '../../../../Component/campus/CampusHeroSection';
import CampusAboutStats from '../../../../Component/campus/CampusAboutStats';
import ExploreCollege from '../../../../Component/campus/ExploreCollege';

export default function CampusPage() {
  // useParams ko type define kar do taki error na aaye
  const params = useParams<{ campusName: string }>(); 
  
  // Ab params.campusName par error nahi aayega
  const campusName = params.campusName 
    ? decodeURIComponent(params.campusName).replace(/-/g, ' ').trim() 
    : null;

  return (
    <>
      <CampusHeroSection campusName={campusName} />
      <CampusAboutStats />
      <ExploreCollege selectedCampusName={campusName} />
    </>
  );
}