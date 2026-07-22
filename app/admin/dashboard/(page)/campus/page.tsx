"use client";

import React, { useState, useEffect } from 'react';
import { 
  Building2, CheckCircle2, GraduationCap, Plus, 
  Search, MapPin, ChevronDown, Filter, 
  Eye, Edit3, Trash2
} from 'lucide-react';
import toast from 'react-hot-toast'; 

import AddCampusModal from '../../../../Component/admin/campus/CampusModal';
import EditCampusModal from '../../../../Component/admin/campus/EditCampusModal';

export default function CampusPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCampus, setSelectedCampus] = useState(null);
  
  const [campuses, setCampuses] = useState<any[]>([]);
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

  const [stats, setStats] = useState({
    totalCampuses: 0,
    activeCampuses: 0,
    totalColleges: 0,
  });
  
  // --- SEARCH FILTER STATE ---
  const [searchQuery, setSearchQuery] = useState("");

  const fetchCampuses = async (
    pageNo = page,
    search = searchQuery
  ) => {
    setIsLoading(true);

    try {
      const params = new URLSearchParams({
        page: pageNo.toString(),
        search,
      });

      const res = await fetch(`/api/campuses?${params}`);
      const result = await res.json();

      if (res.ok) {
        setCampuses(result.data);
        setPagination(result.pagination);
        setStats(result.stats);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load campuses.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCampuses(page, searchQuery);
  }, [page, searchQuery]);

  const handleAddClick = () => setIsAddModalOpen(true);
  const handleEditClick = (campus: any) => {
    setSelectedCampus(campus);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = async (id: number, name: string) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${name}?`);
    if (confirmDelete) {
      const toastId = toast.loading("Deleting campus...");
      try {
        const res = await fetch(`/api/campuses?id=${id}`, { method: 'DELETE' });
        if (res.ok) {
          toast.success("Campus deleted successfully!", { id: toastId });
          fetchCampuses();
        } else {
          toast.error("Failed to delete campus.", { id: toastId });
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
              <Building2 size={28} />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Campuses</p>
              <h3 className="text-2xl font-bold text-[#0B132B]">{stats.totalCampuses}</h3>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1 self-end">Across all locations</p>
        </div>

        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl flex items-center justify-between hover:border-[#E6B964]/50 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
              <CheckCircle2 size={28} />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Active Campuses</p>
              <h3 className="text-2xl font-bold text-[#0B132B]">{stats.activeCampuses}</h3>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1 self-end">Currently active</p>
        </div>

        {/* --- DYNAMIC TOTAL COLLEGES --- */}
        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl flex items-center justify-between hover:border-[#E6B964]/50 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <GraduationCap size={28} />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Colleges</p>
              <h3 className="text-2xl font-bold text-[#0B132B]">{stats.totalColleges}</h3>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1 self-end">Associated colleges</p>
        </div>
      </div>

      {/* 2. MAIN TABLE SECTION */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-2xl flex flex-col flex-1 min-h-[500px]">
        
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="text-xl font-bold text-[#0B132B]">All Campuses</h2>
            <p className="text-sm text-gray-500 mt-1">View and manage all university campuses</p>
          </div>
          <button onClick={handleAddClick} className="bg-[#0B132B] hover:bg-[#E6B964] text-white hover:text-black font-semibold py-2.5 px-5 rounded-lg transition-all flex items-center gap-2 text-sm shadow-sm">
            <Plus size={18} /> Add Campus
          </button>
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
          campuses
        </p> : ""}

        {/* --- SEARCH BAR ACTIVE --- */}
        <div className="p-4 bg-gray-50 flex flex-wrap items-center gap-4 shrink-0 border-b border-gray-100">
          <div className="relative flex-1 min-w-[250px]">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setPage(1);
                setSearchQuery(e.target.value);
              }}              
              placeholder="Search by campus name, city or location..." 
              className="w-full bg-white border border-gray-300 rounded-lg py-2 pl-10 pr-4 text-sm text-gray-700 focus:outline-none focus:border-[#E6B964] focus:ring-1 focus:ring-[#E6B964] transition-all" 
            />
          </div>
        </div>

        {/* 3. SCROLLABLE TABLE AREA */}
        <div className="overflow-auto flex-1 custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="sticky top-0 bg-white shadow-sm z-10">
              <tr className="border-b border-gray-200 text-gray-500 text-[11px] font-bold uppercase tracking-wider">
                <th className="py-4 pl-6 pr-4 w-16">S.No.</th>
                <th className="py-4 px-4">Campus Name</th>
                <th className="py-4 px-4">Location</th>
                <th className="py-4 px-4 text-center">Colleges</th>
                <th className="py-4 pr-6 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            
            <tbody className="text-sm divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-gray-500 font-medium">Loading Campuses...</td>
                </tr>
              ) : campuses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-gray-500 font-medium">No campuses found matching your search.</td>
                </tr>
              ) : (
                campuses.map((campus, index) => (
                  <tr key={campus.id} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-4 pl-6 pr-4 text-gray-500 font-medium">#{(pagination.page - 1) * pagination.pageSize + index + 1}</td>
                    
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        {campus.image ? (
                          <img src={campus.image} alt="Campus" className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100 shrink-0">
                            <Building2 size={16} className="text-blue-600" />
                          </div>
                        )}
                        <span className="font-semibold text-gray-900">{campus.name}</span>
                      </div>
                    </td>
                    
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <MapPin size={14} className="text-gray-400 shrink-0" />
                        <span className="truncate max-w-[200px]" title={`${campus.location}, ${campus.city}`}>{campus.location}, {campus.city}</span>
                      </div>
                    </td>
                    
                    {/* --- DYNAMIC COLLEGE COUNT PER CAMPUS --- */}
                    <td className="py-4 px-4 text-center">
                      <span className="bg-gray-100 border border-gray-200 text-gray-700 font-semibold py-1 px-3 rounded-md text-xs">
                        {campus.college_count || 0}
                      </span>
                    </td>
                    
                    <td className="py-4 pr-6 pl-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" title="View">
                          <Eye size={16} />
                        </button>
                        <button onClick={() => handleEditClick(campus)} className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-transparent hover:border-green-100" title="Edit">
                          <Edit3 size={16} />
                        </button>
                        <button onClick={() => handleDeleteClick(campus.id, campus.name)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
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
              campuses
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

          <AddCampusModal 
            isOpen={isAddModalOpen} 
            onClose={() => setIsAddModalOpen(false)} 
            onSuccess={fetchCampuses} 
          />
          
          <EditCampusModal 
            isOpen={isEditModalOpen} 
            onClose={() => setIsEditModalOpen(false)} 
            campusData={selectedCampus}
            onSuccess={fetchCampuses} // Edit hone ke baad bhi list refresh hogi
          />
        </div>

      </div>
    </div>
  );
}