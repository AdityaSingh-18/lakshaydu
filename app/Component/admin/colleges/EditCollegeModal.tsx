"use client";

import React, { useState, useEffect, useRef } from 'react';
import { X, UploadCloud, MapPin, Building2, Image as ImageIcon, GraduationCap, BookOpen, Images, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

interface EditCollegeModalProps {
  isOpen: boolean;
  onClose: () => void;
  editData: any; 
  onSuccess?: () => void;
}

export default function EditCollegeModal({ isOpen, onClose, editData, onSuccess }: EditCollegeModalProps) {
  const [formData, setFormData] = useState({
    name: '', shortName: '', campus_id: '', location: '', courses: '', description: '',
  });

  const [campuses, setCampuses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Single Image State
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Gallery States
  const [existingGallery, setExistingGallery] = useState<string[]>([]);
  const [newGalleryFiles, setNewGalleryFiles] = useState<File[]>([]); 
  const [newGalleryPreviews, setNewGalleryPreviews] = useState<string[]>([]);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  // NAYA: Amenities States
  const [amenities, setAmenities] = useState<string[]>([]);
  const [amenityInput, setAmenityInput] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetch('/api/campuses')
        .then(res => res.json())
        .then(result => setCampuses(result.data || []));
          
      if (editData) {
        setFormData({
          name: editData.name || '',
          shortName: editData.short_name || '',
          campus_id: editData.campus_id || '',
          location: editData.location || '',
          courses: editData.courses || '',
          description: editData.description || '',
        });
        
        setImagePreview(editData.image || null);
        setImageFile(null);

        // Set Existing Gallery
        if (editData.gallery_images) {
          try {
            const parsedGallery = typeof editData.gallery_images === 'string' 
              ? JSON.parse(editData.gallery_images) : editData.gallery_images;
            setExistingGallery(parsedGallery || []);
          } catch (error) { setExistingGallery([]); }
        } else {
          setExistingGallery([]);
        }

        // NAYA: Set Existing Amenities
        if (editData.amenities) {
          try {
            const parsedAmenities = typeof editData.amenities === 'string'
              ? JSON.parse(editData.amenities) : editData.amenities;
            setAmenities(parsedAmenities || []);
          } catch(e) { setAmenities([]); }
        } else {
          setAmenities([]);
        }
        
        setNewGalleryFiles([]);
        setNewGalleryPreviews([]);
      }
    }
  }, [editData, isOpen]);

  if (!isOpen) return null;

  // Handlers
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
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

  // NAYA: Amenities Handlers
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const toastId = toast.loading("Updating college...");
    setIsLoading(true);

    try {
      let imageUrl = editData.image;
      let finalGalleryUrls = [...existingGallery]; 

      if (imageFile) {
        toast.loading("Uploading new main image...", { id: toastId });
        const imageFormData = new FormData();
        imageFormData.append("file", imageFile);
        const uploadRes = await fetch('/api/upload', { method: 'POST', body: imageFormData });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploadData.error);
        imageUrl = uploadData.url;
      }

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
        finalGalleryUrls = [...finalGalleryUrls, ...uploadedUrls];
      }

      const res = await fetch('/api/colleges', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          id: editData.id, 
          ...formData, 
          image: imageUrl,
          gallery_images: JSON.stringify(finalGalleryUrls),
          amenities: JSON.stringify(amenities) // NAYA: Send Amenities
        }),
      });

      if (res.ok) {
        toast.success("College Updated!", { id: toastId });
        if (onSuccess) onSuccess();
        onClose();
      } else {
        throw new Error("Failed to update college");
      }
    } catch (error: any) {
      toast.error(error.message || "Something went wrong!", { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B132B]/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto custom-scrollbar animate-in zoom-in-95 duration-200">
        
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
          <div><h2 className="text-2xl font-bold text-[#0B132B]">Edit College Details</h2></div>
          <button onClick={onClose} disabled={isLoading} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:text-red-500 hover:bg-red-50"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">College Full Name *</label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-3 text-gray-400" size={18} />
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964]" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Short Name (Code)</label>
              <input type="text" value={formData.shortName} onChange={(e) => setFormData({...formData, shortName: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964]" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Campus *</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3 text-gray-400" size={18} />
                <select required value={formData.campus_id} onChange={(e) => setFormData({...formData, campus_id: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] cursor-pointer appearance-none">
                  <option value="" disabled>Choose a campus...</option>
                  {campuses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Courses Offered</label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-3 text-gray-400" size={18} />
                <input type="text" value={formData.courses} onChange={(e) => setFormData({...formData, courses: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964]" />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Location / Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964]" />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">College Description</label>
              <textarea rows={3} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#E6B964] resize-none"></textarea>
            </div>

            {/* NAYA: AMENITIES SECTION */}
            <div className="md:col-span-2 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <label className="block text-sm font-semibold text-gray-700 mb-2">College Amenities / Facilities</label>
              <div className="flex gap-3 mb-4">
                <input 
                  type="text" 
                  value={amenityInput} 
                  onChange={(e) => setAmenityInput(e.target.value)} 
                  onKeyDown={(e) => e.key === 'Enter' && handleAddAmenity(e)} 
                  placeholder="e.g. Wi-Fi Campus (Press Enter to add)" 
                  className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#E6B964]" 
                />
                <button 
                  type="button" 
                  onClick={handleAddAmenity}
                  className="px-4 py-2 bg-[#0B132B] text-white rounded-lg text-sm hover:bg-[#E6B964] hover:text-black transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {amenities.map((amenity, index) => (
                  <span key={index} className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-md text-xs font-semibold flex items-center gap-2">
                    {amenity} 
                    <X size={14} className="cursor-pointer hover:text-red-600" onClick={() => removeAmenity(index)} />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* IMAGES SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Update Main Image</label>
              <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
              <div onClick={() => fileInputRef.current?.click()} className="h-32 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 hover:border-[#E6B964] transition-all cursor-pointer relative overflow-hidden">
                {imagePreview ? (
                  <img src={imagePreview} className="object-contain w-full h-full" alt="Preview"/>
                ) : (
                  <><div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-2"><ImageIcon className="text-gray-400" size={20} /></div><p className="text-xs font-semibold text-[#0B132B]">Click to change main image</p></>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Add Gallery Images</label>
              <input type="file" multiple accept="image/*" ref={galleryInputRef} onChange={handleGalleryChange} className="hidden" />
              <div onClick={() => galleryInputRef.current?.click()} className="h-32 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 hover:border-[#E6B964] transition-all cursor-pointer">
                 <Images className="text-gray-400 mb-2" size={24} />
                 <p className="text-xs font-semibold text-[#0B132B]">Click to add more images</p>
              </div>
            </div>
          </div>

          {(existingGallery.length > 0 || newGalleryPreviews.length > 0) && (
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <label className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">
                Gallery Images ({existingGallery.length + newGalleryPreviews.length})
              </label>
              
              <div className="flex flex-wrap gap-3">
                {existingGallery.map((src, idx) => (
                  <div key={`existing-${idx}`} className="relative w-20 h-20 border-2 border-gray-200 rounded-lg overflow-hidden group">
                    <img src={src} className="object-cover w-full h-full" alt={`Existing gallery ${idx}`}/>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button type="button" onClick={() => removeExistingGalleryImage(idx)} className="bg-red-500 text-white rounded-full p-1 hover:scale-110 transition-transform"><X size={14} /></button>
                    </div>
                  </div>
                ))}

                {newGalleryPreviews.map((src, idx) => (
                  <div key={`new-${idx}`} className="relative w-20 h-20 border-2 border-green-400 rounded-lg overflow-hidden group">
                    <img src={src} className="object-cover w-full h-full" alt={`New gallery ${idx}`}/>
                    <div className="absolute top-0 right-0 bg-green-500 text-white text-[9px] font-bold px-1 rounded-bl-md z-10">NEW</div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button type="button" onClick={() => removeNewGalleryImage(idx)} className="bg-red-500 text-white rounded-full p-1 hover:scale-110 transition-transform"><X size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
            <button type="button" onClick={onClose} disabled={isLoading} className="px-6 py-2.5 rounded-xl border text-gray-700 text-sm hover:bg-gray-50">Cancel</button>
            <button type="submit" disabled={isLoading} className="px-6 py-2.5 rounded-xl bg-[#0B132B] hover:bg-[#E6B964] text-white text-sm flex items-center gap-2"><UploadCloud size={18} /> {isLoading ? "Updating..." : "Update College"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}