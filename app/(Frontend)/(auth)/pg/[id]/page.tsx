"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

import SingleHeroSection from '../../../../Component/single/SingleHeroSection';
import CollegeAboutStats from '../../../../Component/single/SingleAboutStats';
import GallerySection from '../../../../Component/single/GallerySection';
import Amenities from '../../../../Component/single/Amenities';
import Timings from '../../../../Component/single/Timings';
import LocationSection from '../../../../Component/single/LocationSection';

export default function Page() {
  // 1. URL se PG ki ID nikalna
  const params = useParams<{ id: string }>(); 
  const [pgData, setPgData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 2. ID ke base par database se specific PG ka data lana
  useEffect(() => {
    if (params.id) {
      fetch(`/api/nearby-places?id=${params.id}`)
        .then(res => res.json())
        .then(data => {
          setPgData(Array.isArray(data) ? data[0] : data);
        })
        .catch(err => console.error("Error fetching PG data:", err))
        .finally(() => setLoading(false));
    }
  }, [params.id]);

  // Loading aur Error Handle karna
  if (loading) return <div className="min-h-screen flex items-center justify-center text-white text-xl">Loading PG Details...</div>;
  if (!pgData) return <div className="min-h-screen flex items-center justify-center text-red-500 text-xl font-bold">Place Not Found!</div>;

  return (
    <>
      {/* 3. Ab data ko props ke through components mein bhej rahe hain */}
      <SingleHeroSection data={pgData} />
      <CollegeAboutStats/>
      <GallerySection galleryData={pgData.gallery_images} />
      <Amenities amenitiesData={pgData.amenities} />
      <Timings timingsData={pgData.timings} />
      <LocationSection locationData={pgData.location} />
    </>
  )
}