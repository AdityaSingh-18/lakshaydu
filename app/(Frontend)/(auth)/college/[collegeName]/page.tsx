"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

import CollegeHeroSection from '../../../../Component/college/CollegeHeroSection';
import CollegeAboutStats from '../../../../Component/college/CollegeAboutStats';
import NearbyFacilities from '../../../../Component/college/NearbyCollege'; 
import Amenities from '../../../../Component/college/Amenities'; 
import GallerySection from '../../../../Component/college/GallerySection';

export default function SingleCollegePage() {
  const params = useParams<{ collegeName: string }>();
  const [collegeData, setCollegeData] = useState<any>(null);
  const [loading, setLoading] = useState(true); // Loading state add ki
  
  // URL se naam nikala aur lower case me kar diya
  const collegeNameFromUrl = params.collegeName 
    ? decodeURIComponent(params.collegeName).replace(/-/g, ' ').trim().toLowerCase() 
    : null;

  useEffect(() => {
    if (collegeNameFromUrl) {

      fetch(`/api/colleges?name=${encodeURIComponent(collegeNameFromUrl)}`)
        .then(res => res.json())
        .then(data => {

          if(data && data.id){
            setCollegeData(data);
          } else {
            setCollegeData(null);
          }

        })
        .catch(err => console.error("Data load nahi hua", err))
        .finally(() => setLoading(false));

    }
  }, [collegeNameFromUrl]);

  if (loading) return <div className="text-white p-20 text-center font-bold text-xl">Loading College Details...</div>;
  
  // Agar galat URL daala ya match nahi hua
  if (!collegeData) return <div className="text-red-500 p-20 text-center font-bold text-2xl">College Not Found! Check URL.</div>;

  return (
    <>
      <CollegeHeroSection 
         collegeName={collegeData.name} 
         description={collegeData.description} 
      />
      <CollegeAboutStats />
      
      <NearbyFacilities collegeId={collegeData.id} />
      
      <Amenities amenitiesData={collegeData?.amenities} />
      
      <GallerySection galleryData={collegeData.gallery_images} />
    </>
  )
}