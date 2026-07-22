"use client";

import React, { useState, useEffect } from 'react';
import { Plus, Eye, Edit3, Trash2, ArrowLeft, MapPin, Building2 } from 'lucide-react';
import toast from 'react-hot-toast';

// Yahan hum apne Add aur Edit modals import karenge
import AddNearbyPlaceModal from '../../../Component/admin/colleges/AddNearbyPlaceModal';
import EditNearbyPlaceModal from '../../../Component/admin/colleges/EditNearbyPlaceModal';

interface NearbyPlacesModalProps {
  isOpen: boolean;
  onClose: () => void;
  collegeData: any;
}

export default function NearbyPlacesModal({ isOpen, onClose, collegeData }: NearbyPlacesModalProps) {
  // --- REAL DATA STATES ---
  const [places, setPlaces] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [activeCategory, setActiveCategory] = useState("All");
  
  // State for Add & Edit Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);

  const categories = ["All", "Hostel", "PG", "Temple", "Hospital", "Market", "Cafe", "Library"];

  // --- FETCH PLACES FROM API ---
  const fetchPlaces = async () => {
    if (!collegeData?.id) return;
    
    setIsLoading(true);
    try {
      const res = await fetch(`/api/nearby-places?college_id=${collegeData.id}`);
      const data = await res.json();
      if (res.ok) {
        setPlaces(data);
      } else {
        toast.error("Failed to load nearby places");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error("Error fetching places");
    } finally {
      setIsLoading(false);
    }
  };

  // Jab bhi Modal khule, data fetch karo
  useEffect(() => {
    if (isOpen && collegeData?.id) {
      fetchPlaces();
      setActiveCategory("All"); // Reset category filter
    }
  }, [isOpen, collegeData]);

  // --- DELETE FUNCTION ---
  const handleDelete = async (id: number, name: string) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete "${name}"?`);
    if (!confirmDelete) return;

    const toastId = toast.loading("Deleting place...");
    try {
      const res = await fetch(`/api/nearby-places?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success(`${name} deleted successfully`, { id: toastId });
        setPlaces(places.filter(p => p.id !== id)); // UI se turant hatao
      } else {
        toast.error("Failed to delete place", { id: toastId });
      }
    } catch (error) {
      toast.error("Something went wrong", { id: toastId });
    }
  };

  // --- FILTERING LOGIC ---
  const filteredPlaces = activeCategory === "All" 
    ? places 
    : places.filter(place => place.category === activeCategory);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B132B]/70 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-gray-50 rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
          
          {/* Header */}
          <div className="bg-white p-6 border-b border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border border-gray-200 p-1 flex shrink-0 items-center justify-center bg-white shadow-sm">
                <div className="w-full h-full rounded-full bg-red-50 flex items-center justify-center text-red-700 font-bold text-xl">
                  {collegeData?.short_name || "CLG"}
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#0B132B]">{collegeData?.name || "College Name"}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  <MapPin size={14} className="inline mr-1" />
                  {collegeData?.location || "Delhi"} • {collegeData?.campus_name || "Campus"}
                </p>
              </div>
            </div>
            <button onClick={onClose} className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 font-semibold text-sm flex items-center gap-2 hover:bg-gray-50 transition-colors">
              <ArrowLeft size={16} /> Back to Colleges
            </button>
          </div>

          {/* Action Bar */}
          <div className="bg-white px-6 py-5 border-b border-gray-200 shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="text-xl font-bold text-[#0B132B]">Nearby Places</h3>
                <p className="text-sm text-gray-500 mt-1">Manage places around {collegeData?.name}</p>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(true)} 
                className="bg-[#0B132B] hover:bg-[#E6B964] text-white hover:text-black font-semibold py-2.5 px-5 rounded-lg transition-all flex items-center gap-2 text-sm shadow-sm"
              >
                <Plus size={18} /> Add Nearby Place
              </button>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full border text-sm font-semibold transition-all ${
                    activeCategory === cat 
                    ? 'bg-blue-50 border-blue-200 text-blue-700' 
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-auto flex-1 custom-scrollbar bg-white">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead className="sticky top-0 bg-white shadow-sm z-10">
                <tr className="border-b border-gray-200 text-gray-500 text-[11px] font-bold uppercase tracking-wider">
                  <th className="py-4 pl-6 pr-4 w-12">#</th>
                  <th className="py-4 px-4">Place Name</th>
                  <th className="py-4 px-4 text-center">Category</th>
                  <th className="py-4 px-4">Distance</th>
                  <th className="py-4 px-4 text-center">Status</th>
                  <th className="py-4 pr-6 pl-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-100">
                
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-gray-500 font-medium">Loading places...</td>
                  </tr>
                ) : filteredPlaces.length > 0 ? (
                  filteredPlaces.map((place, i) => (
                    <tr key={place.id} className="hover:bg-blue-50/40 transition-colors">
                      <td className="py-4 pl-6 pr-4 text-gray-500 font-medium">{i + 1}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0 relative border border-gray-200 flex items-center justify-center">
                            {place.cover_image ? (
                              <img src={place.cover_image} alt={place.name} className="object-cover w-full h-full" />
                            ) : (
                              <Building2 size={20} className="text-gray-400" />
                            )}
                          </div>
                          <div>
                            <span className="font-bold text-gray-900 block">{place.name}</span>
                            <span className="text-xs text-gray-400">{place.slug}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-semibold border border-blue-100">
                          {place.category}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 font-medium">{place.distance}</td>
                      <td className="py-4 px-4 text-center">
                        <span className={`px-3 py-1 rounded-md text-xs font-semibold ${
                          place.status === 'Active' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'
                        }`}>
                          {place.status || 'Active'}
                        </span>
                      </td>
                      <td className="py-4 pr-6 pl-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View"><Eye size={16} /></button>
                          
                          {/* Edit Button */}
                          <button 
                            onClick={() => { setSelectedPlace(place); setIsEditModalOpen(true); }} 
                            className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit3 size={16} />
                          </button>
                          
                          {/* Delete Button */}
                          <button 
                            onClick={() => handleDelete(place.id, place.name)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-gray-500">
                      No nearby places found for this category.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Render Add Form Modal */}
      <AddNearbyPlaceModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        collegeData={collegeData} 
        onSuccess={fetchPlaces} // Jab naya place add hoga, table refresh ho jayegi
      />
      
      {/* Render Edit Form Modal */}
      <EditNearbyPlaceModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        placeData={selectedPlace} 
        onSuccess={fetchPlaces} // Jab place edit hoga, table refresh ho jayegi
      />
    </>
  );
}