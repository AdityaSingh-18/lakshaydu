"use client";

import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, Building, BookOpen, Plus, 
  Search, ChevronDown, Filter, Download,
  Eye, Edit3, Trash2, MapPin, Map 
} from 'lucide-react';
import toast from 'react-hot-toast';

// --- MODALS IMPORTS (Add aur Edit alag alag kar diye hain) ---
import AddCollegeModal from '../../../../Component/admin/colleges/CollegeModal';
import EditCollegeModal from '../../../../Component/admin/colleges/EditCollegeModal';
import NearbyPlacesModal from '../../../../Component/admin/colleges/NearbyPlacesModal';

export default function CollegesPage() {
  // --- REAL DATA STATES ---
  const [colleges, setColleges] = useState<any[]>([]);
  const [stats, setStats] = useState({totalColleges: 0, totalCampuses: 0, constituentColleges: 0});
  const [isLoading, setIsLoading] = useState(true);

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 20,
    total: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // --- STATE FOR FILTER & SEARCH ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCampus, setSelectedCampus] = useState("All Campuses");

  // --- ADD/EDIT COLLEGE MODAL KI STATE ---
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState(null);

  // --- NEARBY PLACES MODAL KI STATE ---
  const [isNearbyModalOpen, setIsNearbyModalOpen] = useState(false);
  const [nearbyCollegeData, setNearbyCollegeData] = useState<any>(null);

  const [campusList, setCampusList] = useState<string[]>([]);

  // --- FETCH DATA FROM DATABASE ---
  const fetchColleges = async (
    pageNo = page,
    search = searchQuery,
    campus = selectedCampus
  ) => {
    setIsLoading(true);

    try {
      const params = new URLSearchParams({
        page: pageNo.toString(),
        search,
      });

      if (campus !== "All Campuses") {
        params.append("campus", campus);
      }

      const res = await fetch(`/api/colleges?${params}`);
      const result = await res.json();

      if (res.ok) {
        setColleges(result.data);
        setPagination(result.pagination);
        setStats(result.stats);
        setCampusList(result.campuses || []);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load colleges");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges(page, searchQuery, selectedCampus);
  }, [page, searchQuery, selectedCampus]);

  // --- FUNCTIONS ---
  const handleAddClick = () => {
    setIsAddModalOpen(true);
  };

  const handleEditClick = (college: any) => {
    setSelectedCollege(college);
    setIsEditModalOpen(true);
  };

  const handleNearbyClick = (college: any) => {
    setNearbyCollegeData(college); 
    setIsNearbyModalOpen(true); 
  };

  // --- DELETE FUNCTION ---
  const handleDeleteClick = async (id: number, name: string) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${name}?`);
    if (confirmDelete) {
      const toastId = toast.loading("Deleting college...");
      try {
        const res = await fetch(`/api/colleges?id=${id}`, { method: 'DELETE' });
        if (res.ok) {
          toast.success("College deleted successfully!", { id: toastId });
          fetchColleges();
        } else {
          toast.error("Failed to delete college.", { id: toastId });
        }
      } catch (error) {
        toast.error("Something went wrong.", { id: toastId });
      }
    }
  };

  return (
    <div className="font-sans text-gray-900 min-h-full flex flex-col">
      
      {/* 1. TOP STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0 mb-6">
        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl flex items-center justify-between hover:border-[#E6B964]/50 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <GraduationCap size={28} />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Colleges</p>
              <h3 className="text-2xl font-bold text-[#0B132B]">{stats.totalColleges}</h3>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1 self-end">All Colleges</p>
        </div>

        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl flex items-center justify-between hover:border-[#E6B964]/50 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
              <Building size={28} />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Affiliated Campus</p>
              <h3 className="text-2xl font-bold text-[#0B132B]">{stats.totalCampuses}</h3>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1 self-end">Active Campuses</p>
        </div>

        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl flex items-center justify-between hover:border-[#E6B964]/50 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <BookOpen size={28} />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Constituent Colleges</p>
              <h3 className="text-2xl font-bold text-[#0B132B]">{stats.constituentColleges}</h3>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1 self-end">Constituent</p>
        </div>
      </div>

      {/* 2. MAIN TABLE SECTION */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-2xl flex flex-col flex-1 overflow-hidden min-h-[500px]">
        
        <div className="px-6 py-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="text-xl font-bold text-[#0B132B]">All Colleges</h2>
            <p className="text-sm text-gray-500 mt-1">View and manage all colleges</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center gap-2 text-sm shadow-sm">
              <Download size={16} /> Export
            </button>
            <button onClick={handleAddClick} className="bg-[#0B132B] hover:bg-[#E6B964] text-white hover:text-black font-semibold py-2.5 px-5 rounded-lg transition-all flex items-center gap-2 text-sm shadow-sm">
              <Plus size={18} /> Add College
            </button>
          </div>
        </div>
        {pagination.total ? <p className="text-sm text-gray-500 mb-2 px-6">
          Showing{" "}
          <span className="font-medium">
            {(pagination.page - 1) * pagination.pageSize + 1}
            {" - "}
            {Math.min(
              pagination.page * pagination.pageSize,
              pagination.total
            )}
            </span>
          {" "}
          of
          {" "}
          <span className="font-medium">
            {pagination.total}
          </span>
          {" "}
          colleges
        </p> : ""}

        <div className="p-4 bg-gray-50 flex flex-wrap items-center gap-4 shrink-0 border-b border-gray-100">
          <div className="relative flex-1 min-w-[250px]">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search college name or code..." 
              className="w-full bg-white border border-gray-300 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#E6B964]"
            />
          </div>
          <div className="relative min-w-[160px]">
            <select 
              value={selectedCampus}
              onChange={(e) => setSelectedCampus(e.target.value)}
              className="w-full appearance-none bg-white border border-gray-300 rounded-lg py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-[#E6B964] cursor-pointer"
            >
              <option value="All Campuses">All Campuses</option>
              {campusList.map((campusName) => (
                <option key={campusName} value={campusName}>
                  {campusName}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" size={16} />
          </div>
        </div>

        {/* 3. SCROLLABLE TABLE AREA */}
        <div className="overflow-auto flex-1 custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="sticky top-0 bg-white shadow-sm z-10">
              <tr className="border-b border-gray-200 text-gray-500 text-[11px] font-bold uppercase tracking-wider">
                <th className="py-4 pl-6 pr-4 w-12">S.No.</th>
                <th className="py-4 px-4">College Name</th>
                <th className="py-4 px-4">Campus</th>
                <th className="py-4 px-4">Location</th>
                <th className="py-4 px-4 text-center">Courses</th>
                <th className="py-4 pr-6 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            
            <tbody className="text-sm divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500 font-medium">Loading Colleges...</td>
                </tr>
              ) : colleges.length > 0 ? (
                colleges.map((college, index) => (
                  <tr key={college.id} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-4 pl-6 pr-4 text-gray-500">#{(pagination.page - 1) * pagination.pageSize + index + 1}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        {college.image ? (
                           <img src={college.image} alt={college.short_name} className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100 shrink-0 text-blue-600 font-bold text-xs">
                            {college.short_name || "N/A"}
                          </div>
                        )}
                        <div>
                          <span className="font-semibold text-gray-900 block">{college.name}</span>
                          <span className="text-xs text-gray-500">{college.short_name}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-gray-700 font-medium">{college.campus_name || "N/A"}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <MapPin size={14} className="text-gray-400 shrink-0" />
                        <span className="truncate max-w-[150px]" title={college.location}>{college.location}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="bg-gray-100 border border-gray-200 text-gray-700 font-semibold py-1 px-3 rounded-md text-xs truncate max-w-[100px] inline-block" title={college.courses}>
                        {college.courses || "Not specified"}
                      </span>
                    </td>
                    <td className="py-4 pr-6 pl-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        
                        <button 
                          onClick={() => handleNearbyClick(college)} 
                          className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors border border-transparent hover:border-purple-100" 
                          title="Nearby Facilities"
                        >
                          <Map size={16} />
                        </button>

                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View"><Eye size={16} /></button>
                        <button onClick={() => handleEditClick(college)} className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit"><Edit3 size={16} /></button>
                        <button onClick={() => handleDeleteClick(college.id, college.name)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500">
                    No colleges found. Add a new one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-300 bg-white">
            {pagination.total ? <div className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium">
                {(pagination.page - 1) * pagination.pageSize + 1}
                {" - "}
                {Math.min(
                  pagination.page * pagination.pageSize,
                  pagination.total
                )}
                </span>
              {" "}
              of
              {" "}
              <span className="font-medium">
                {pagination.total}
              </span>
              {" "}
              colleges
            </div> : ""}

            <div className="flex items-center gap-2">
              <button
                disabled={!pagination.hasPreviousPage}
                onClick={() => setPage((p) => p - 1)}
                className="text-gray-700 font-semibold py-2 px-4 rounded-lg shadow-sm border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
              >
                Previous
              </button>

              <span className="px-3 text-sm font-medium">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                disabled={!pagination.hasNextPage}
                onClick={() => setPage((p) => p + 1)}
                className="text-gray-700 font-semibold py-2 px-4 rounded-lg shadow-sm border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
              >
                Next
              </button>
            </div>
          </div>

          {/* MODALS RENDER HONGE YAHAN */}
          
          <AddCollegeModal 
            isOpen={isAddModalOpen}
            onClose={() => setIsAddModalOpen(false)}
            onSuccess={fetchColleges}
          />

          <EditCollegeModal 
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            editData={selectedCollege}
            onSuccess={fetchColleges}
          />

          <NearbyPlacesModal 
            isOpen={isNearbyModalOpen}
            onClose={() => setIsNearbyModalOpen(false)}
            collegeData={nearbyCollegeData}
          />
          
        </div>
      </div>
    </div>
  );
}