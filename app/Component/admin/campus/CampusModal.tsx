"use client";

import React, { useState, useRef } from 'react'; // useRef add kiya
import { X, UploadCloud, MapPin, Building2, Map, Navigation, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

interface AddCampusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function AddCampusModal({ isOpen, onClose, onSuccess }: AddCampusModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    location: '',
    city: '',
    description: '',
  });
  
  const [isLoading, setIsLoading] = useState(false);
  
  // Image Upload ke liye naye states aur ref
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Image select hone par ye function chalega
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      // Preview dikhane ke liye URL banaya
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

 const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const toastId = toast.loading("Saving campus details...");
    setIsLoading(true);

    try {
      let imageUrl = null;

      // 1. Agar user ne image select ki hai, toh pehle usko AWS par bhejo
      if (imageFile) {
        toast.loading("Uploading image to AWS...", { id: toastId });
        const imageFormData = new FormData();
        imageFormData.append("file", imageFile);

        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: imageFormData,
        });

        const uploadData = await uploadRes.json();

        if (!uploadRes.ok) {
          throw new Error(uploadData.error || "Failed to upload image to AWS");
        }
        
        imageUrl = uploadData.url; 
      }

      toast.loading("Saving data to database...", { id: toastId });
      
      const response = await fetch('/api/campuses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          image: imageUrl 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("New Campus Added Successfully!", { id: toastId });
        setFormData({ name: '', address: '', location: '', city: '', description: '' });
        setImageFile(null);
        setImagePreview(null);
        if (onSuccess) onSuccess();
        onClose();
      } else {
        toast.error(data.error || "Failed to add campus to DB.", { id: toastId });
      }
    } catch (error: any) {
      console.error("Error saving campus:", error);
      toast.error(error.message || "Something went wrong! Please try again.", { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B132B]/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar animate-in zoom-in-95 duration-200">
        
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold text-[#0B132B]">Add New Campus</h2>
            <p className="text-sm text-gray-500 mt-1">Enter details to register a new campus.</p>
          </div>
          <button onClick={onClose} disabled={isLoading} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Campus Name *</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type="text" required
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g. North Campus" 
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type="text" required
                  value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})}
                  placeholder="e.g. New Delhi" 
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Address *</label>
              <div className="relative">
                <Map className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type="text" required
                  value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="e.g. University Enclave, Delhi - 110007" 
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Location / Landmark *</label>
              <div className="relative">
                <Navigation className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type="text" required
                  value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder="e.g. Near Metro Station" 
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all bg-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea 
              rows={4}
              value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Write a short description about this campus..." 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all bg-white resize-none"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Campus Image</label>
            
            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef} 
              onChange={handleImageChange} 
              className="hidden" 
            />

            <div 
              onClick={() => fileInputRef.current?.click()} 
              className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 hover:border-[#E6B964] transition-all cursor-pointer group overflow-hidden relative"
            >
              {imagePreview ? (
             
                <div className="relative w-full h-32">
                  <img src={imagePreview} alt="Preview" className="object-contain w-full h-full" />
                  <p className="text-xs text-[#E6B964] font-semibold mt-2">Click to change image</p>
                </div>
              ) : (
                
                <>
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                    <ImageIcon className="text-gray-400 group-hover:text-[#E6B964]" size={28} />
                  </div>
                  <p className="text-sm font-semibold text-[#0B132B]">Click to upload image</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG (max. 5MB)</p>
                </>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-3 mt-8">
            <button type="button" onClick={onClose} disabled={isLoading} className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="px-6 py-2.5 rounded-xl bg-[#0B132B] hover:bg-[#E6B964] text-white hover:text-black font-bold text-sm transition-all shadow-sm flex items-center gap-2 disabled:opacity-70">
              <UploadCloud size={18} /> {isLoading ? "Saving..." : "Save Campus"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}