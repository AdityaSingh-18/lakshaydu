"use client";

import React, { useState, useEffect, useRef } from 'react';
import { X, Image as ImageIcon, Images, Plus, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EditNearbyPlaceModal({ isOpen, onClose, placeData, onSuccess }: any) {
  // --- FORM STATES ---
  const [formData, setFormData] = useState({
    id: '',
    category: '',
    name: '',
    slug: '',
    distance: '',
    shortDescription: '',
    status: 'Active',
  });

  // --- AMENITIES STATES ---
  const [amenities, setAmenities] = useState<string[]>([]);
  const [amenityInput, setAmenityInput] = useState('');

  // --- IMAGE UPLOAD STATES ---
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // Gallery ke liye purani aur nayi images alag-alag handle karni padengi
  const [existingGallery, setExistingGallery] = useState<string[]>([]); 
  const [newGalleryFiles, setNewGalleryFiles] = useState<File[]>([]);
  const [newGalleryPreviews, setNewGalleryPreviews] = useState<string[]>([]);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  // --- LOADING STATE ---
  const [isLoading, setIsLoading] = useState(false);

  // --- POPULATE DATA ON OPEN ---
  useEffect(() => {
    if (isOpen && placeData) {
      setFormData({
        id: placeData.id,
        category: placeData.category || '',
        name: placeData.name || '',
        slug: placeData.slug || '',
        distance: placeData.distance || '',
        shortDescription: placeData.short_description || placeData.shortDescription || '',
        status: placeData.status || 'Active',
      });

      // Load Amenities
      if (placeData.amenities) {
        try {
          const parsed = typeof placeData.amenities === 'string' ? JSON.parse(placeData.amenities) : placeData.amenities;
          setAmenities(parsed || []);
        } catch (e) { setAmenities([]); }
      } else {
        setAmenities([]);
      }

      // Load Cover Image
      setCoverImagePreview(placeData.cover_image || null);
      setCoverImageFile(null);

      // Load Gallery Images
      if (placeData.gallery_images) {
        try {
          const parsed = typeof placeData.gallery_images === 'string' ? JSON.parse(placeData.gallery_images) : placeData.gallery_images;
          setExistingGallery(parsed || []);
        } catch (e) { setExistingGallery([]); }
      } else {
        setExistingGallery([]);
      }

      setNewGalleryFiles([]);
      setNewGalleryPreviews([]);
    }
  }, [isOpen, placeData]);

  if (!isOpen) return null;

  // --- HANDLERS ---
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    const generatedSlug = newName.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/[\s-]+/g, '-');      
    setFormData({ ...formData, name: newName, slug: generatedSlug });
  };

  const handleAddAmenity = (e?: React.MouseEvent | React.KeyboardEvent) => {
    if (e) e.preventDefault();
    if (amenityInput.trim() !== '') {
      setAmenities([...amenities, amenityInput.trim()]);
      setAmenityInput('');
    }
  };

  const removeAmenity = (indexToRemove: number) => {
    setAmenities(amenities.filter((_, index) => index !== indexToRemove));
  };

  // --- IMAGE HANDLERS ---
  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImageFile(file);
      setCoverImagePreview(URL.createObjectURL(file));
    }
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setNewGalleryFiles(prev => [...prev, ...files]);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setNewGalleryPreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeExistingGalleryImage = (index: number) => {
    setExistingGallery(prev => prev.filter((_, i) => i !== index));
  };

  const removeNewGalleryImage = (index: number) => {
    setNewGalleryFiles(prev => prev.filter((_, i) => i !== index));
    setNewGalleryPreviews(prev => prev.filter((_, i) => i !== index));
  };

  // --- MAIN SUBMIT HANDLER (API INTEGRATION) ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const toastId = toast.loading("Updating place details...");

    try {
      let finalCoverUrl = placeData.cover_image; // Purani image default
      let finalGalleryUrls = [...existingGallery]; // Purani images jo bachi hain

      // A. Upload New Cover Image (if changed)
      if (coverImageFile) {
        toast.loading("Uploading new cover image...", { id: toastId });
        const coverFormData = new FormData();
        coverFormData.append("file", coverImageFile);
        const coverRes = await fetch('/api/upload', { method: 'POST', body: coverFormData });
        const coverData = await coverRes.json();
        if (!coverRes.ok) throw new Error(coverData.error);
        finalCoverUrl = coverData.url;
      }

      // B. Upload New Gallery Images (if added)
      if (newGalleryFiles.length > 0) {
        toast.loading(`Uploading ${newGalleryFiles.length} new gallery images...`, { id: toastId });
        const uploadPromises = newGalleryFiles.map(async (file) => {
          const fd = new FormData();
          fd.append("file", file);
          const res = await fetch('/api/upload', { method: 'POST', body: fd });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error);
          return data.url;
        });
        const uploadedUrls = await Promise.all(uploadPromises);
        finalGalleryUrls = [...finalGalleryUrls, ...uploadedUrls]; // Merge old + new
      }

      // C. Submit PUT Request
      toast.loading("Saving changes...", { id: toastId });
      
      const payload = {
        ...formData,
        amenities: amenities,
        cover_image: finalCoverUrl,
        gallery_images: finalGalleryUrls
      };

      const res = await fetch('/api/nearby-places', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success("Place updated successfully!", { id: toastId });
        if (onSuccess) onSuccess(); 
        onClose();
      } else {
        const err = await res.json();
        throw new Error(err.error || "Failed to update place");
      }

    } catch (error: any) {
      console.error("Update Error:", error);
      toast.error(error.message || "Something went wrong", { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0B132B]/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold text-[#0B132B]">Edit Nearby Place</h2>
            <p className="text-sm text-gray-500 mt-1">Update details for <strong className="text-black">{placeData?.name || "this place"}</strong></p>
          </div>
          <button 
            onClick={onClose} 
            disabled={isLoading}
            className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form className="p-6 space-y-6" onSubmit={handleSubmit}>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category <span className="text-red-500">*</span></label>
              <input 
                list="edit-category-options"
                type="text"
                value={formData.category} 
                onChange={(e) => setFormData({...formData, category: e.target.value})} 
                placeholder="Select or type category" 
                required
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all"
              />
              <datalist id="edit-category-options">
                <option value="Hostel" />
                <option value="PG" />
                <option value="Temple" />
                <option value="Hospital" />
                <option value="Market" />
                <option value="Cafe" />
                <option value="Library" />
              </datalist>
            </div>
            
            {/* 2. Place Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Place Name <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={formData.name} 
                onChange={handleNameChange}
                placeholder="Enter place name" 
                required
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all" 
              />
            </div>

            {/* 3. Slug */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Slug <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={formData.slug} 
                onChange={(e) => setFormData({...formData, slug: e.target.value})} 
                placeholder="place-slug" 
                required
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all" 
              />
            </div>
            
            {/* 4. Distance */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Distance <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={formData.distance} 
                onChange={(e) => setFormData({...formData, distance: e.target.value})} 
                placeholder="e.g. 500 m, 1.2 km" 
                required
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all" 
              />
            </div>

            {/* 5. Short Description */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Short Description <span className="text-red-500">*</span></label>
              <textarea 
                value={formData.shortDescription} 
                onChange={(e) => setFormData({...formData, shortDescription: e.target.value})} 
                rows={3} 
                required
                maxLength={150}
                placeholder="Brief description about this place" 
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all resize-none"
              ></textarea>
              <p className="text-right text-[10px] text-gray-400 mt-1">{formData.shortDescription.length}/150</p>
            </div>
            
            {/* 6. Status */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Status <span className="text-red-500">*</span></label>
              <select 
                value={formData.status} 
                onChange={(e) => setFormData({...formData, status: e.target.value})} 
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all cursor-pointer"
              >
                <option value="Active">🟢 Active</option>
                <option value="Inactive">🔴 Inactive</option>
              </select>
            </div>

          </div>

          {/* AMENITIES SECTION */}
          <div className="border-t border-gray-100 pt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Amenities / Features</label>
            <div className="flex gap-3 mb-4">
              <input 
                type="text" 
                value={amenityInput} 
                onChange={(e) => setAmenityInput(e.target.value)} 
                onKeyDown={(e) => e.key === 'Enter' && handleAddAmenity(e)} 
                placeholder="Type feature name (e.g., Free Wi-Fi)" 
                className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] transition-all" 
              />
              <button 
                type="button" 
                onClick={handleAddAmenity}
                className="px-5 py-2.5 bg-[#0B132B] text-white rounded-xl text-sm font-semibold hover:bg-[#E6B964] hover:text-black transition-colors flex items-center gap-2"
              >
                <Plus size={16} /> Add
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {amenities.map((amenity, index) => (
                <span key={index} className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-md text-xs font-semibold flex items-center gap-2">
                  {amenity} 
                  <X size={14} className="cursor-pointer text-blue-400 hover:text-red-500 transition-colors" onClick={() => removeAmenity(index)} />
                </span>
              ))}
            </div>
          </div>

          {/* IMAGE UPLOADS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-100 pt-6">
            
            {/* Cover Image Update */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Image</label>
              <input type="file" accept="image/*" ref={coverInputRef} onChange={handleCoverImageChange} className="hidden" />
              <div 
                onClick={() => coverInputRef.current?.click()} 
                className="h-40 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 hover:border-[#E6B964] transition-all cursor-pointer relative overflow-hidden"
              >
                {coverImagePreview ? (
                  <img src={coverImagePreview} className="object-cover w-full h-full" alt="Cover Preview" />
                ) : (
                  <>
                    <ImageIcon className="text-[#0B132B] mb-2" size={28} />
                    <p className="text-sm font-bold text-[#0B132B]">Update Cover Image</p>
                  </>
                )}
              </div>
            </div>

            {/* Gallery Images Add */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Add Gallery Images</label>
              <input type="file" multiple accept="image/*" ref={galleryInputRef} onChange={handleGalleryChange} className="hidden" />
              <div 
                onClick={() => galleryInputRef.current?.click()} 
                className="h-40 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 hover:border-[#E6B964] transition-all cursor-pointer"
              >
                <Images className="text-[#0B132B] mb-2" size={28} />
                <p className="text-sm font-bold text-[#0B132B]">Add More Images</p>
              </div>
            </div>
          </div>

          {/* COMBINED GALLERY PREVIEWS */}
          {(existingGallery.length > 0 || newGalleryPreviews.length > 0) && (
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mt-2">
              <label className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">
                Gallery Images ({existingGallery.length + newGalleryPreviews.length})
              </label>
              <div className="flex flex-wrap gap-3">
                
                {/* Purani Images */}
                {existingGallery.map((src, idx) => (
                  <div key={`old-${idx}`} className="relative w-16 h-16 border border-gray-200 rounded-lg overflow-hidden group">
                    <img src={src} className="object-cover w-full h-full" alt="Existing gallery" />
                    <button 
                      type="button" 
                      onClick={() => removeExistingGalleryImage(idx)}
                      className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}

                {/* Nayi Images */}
                {newGalleryPreviews.map((src, idx) => (
                  <div key={`new-${idx}`} className="relative w-16 h-16 border-2 border-green-400 rounded-lg overflow-hidden group">
                    <img src={src} className="object-cover w-full h-full" alt="New gallery" />
                    <div className="absolute top-0 right-0 bg-green-500 text-white text-[8px] font-bold px-1 rounded-bl-sm z-10">NEW</div>
                    <button 
                      type="button" 
                      onClick={() => removeNewGalleryImage(idx)}
                      className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity z-20"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}

              </div>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-3 mt-4">
            <button 
              type="button" 
              onClick={onClose} 
              disabled={isLoading}
              className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isLoading}
              className="px-6 py-2.5 rounded-xl bg-[#0B132B] hover:bg-[#E6B964] text-white hover:text-black font-bold text-sm shadow-sm transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading && <Loader2 size={16} className="animate-spin" />}
              {isLoading ? "Updating..." : "Update Place"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}