"use client";

import React from 'react';
import { 
  Building2, GraduationCap, University, Users, UserCheck, 
  ArrowRight, Settings
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

// --- MOCK DATA FOR CHARTS ---
const lineChartData = [
  { name: '17 May', colleges: 15000, campus: 8000, students: 2000 },
  { name: '24 May', colleges: 18000, campus: 9000, students: 2200 },
  { name: '31 May', colleges: 20000, campus: 11000, students: 2100 },
  { name: '7 Jun', colleges: 19000, campus: 9500, students: 2300 },
  { name: '14 Jun', colleges: 22000, campus: 11000, students: 2500 },
  { name: '21 Jun', colleges: 20000, campus: 9000, students: 1800 },
  { name: '28 Jun', colleges: 23000, campus: 10000, students: 2400 },
  { name: '5 Jul', colleges: 21000, campus: 10000, students: 2000 },
  { name: '12 Jul', colleges: 22000, campus: 10500, students: 2100 },
  { name: '17 Jul', colleges: 25000, campus: 12000, students: 2800 },
];

const pieData = [
  { name: 'Active Logins', value: 6521, color: '#10B981' }, // Green
  { name: 'New Logins', value: 1853, color: '#2563EB' }, // Blue
  { name: 'Inactive Logins', value: 368, color: '#D1D5DB' }, // Gray
];

// --- MOCK DATA FOR TABLES ---
const topCampuses = [
  { id: 1, name: "North Campus", colleges: 48, students: "12,456" },
  { id: 2, name: "South Campus", colleges: 36, students: "7,842" },
  { id: 3, name: "East Campus", colleges: 28, students: "3,652" },
  { id: 4, name: "West Campus", colleges: 16, students: "1,875" },
  { id: 5, name: "Central Campus", colleges: 12, students: "743" },
];

const topColleges = [
  { id: 1, name: "Shri Ram College of Commerce", campus: "North Campus", students: "4,356" },
  { id: 2, name: "Hindu College", campus: "North Campus", students: "3,245" },
  { id: 3, name: "Miranda House", campus: "North Campus", students: "2,987" },
  { id: 4, name: "Hansraj College", campus: "North Campus", students: "2,654" },
  { id: 5, name: "Kirori Mal College", campus: "North Campus", students: "2,156" },
];

const recentStudents = [
  { id: 1, name: "Aanya Sharma", college: "Hindu College", date: "17 Jul 2025" },
  { id: 2, name: "Rohan Gupta", college: "SRCC", date: "17 Jul 2025" },
  { id: 3, name: "Priya Singh", college: "Miranda House", date: "16 Jul 2025" },
  { id: 4, name: "Arjun Mehta", college: "Hansraj College", date: "16 Jul 2025" },
  { id: 5, name: "Neha Verma", college: "Kirori Mal College", date: "15 Jul 2025" },
];

export default function DashboardHome() {
  return (
    
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500 pb-10 font-sans text-gray-900">
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { title: "Total Campus", value: "12", icon: Building2, color: "text-blue-600", bg: "bg-blue-100" },
          { title: "Total Colleges", value: "128", icon: GraduationCap, color: "text-green-600", bg: "bg-green-100" },
          { title: "Total Universities", value: "1", icon: University, color: "text-purple-600", bg: "bg-purple-100" },
          { title: "Total Students", value: "24,568", icon: Users, color: "text-orange-500", bg: "bg-orange-100" },
          { title: "Total Logins", value: "8,742", icon: UserCheck, color: "text-cyan-500", bg: "bg-cyan-100" },
        ].map((stat, index) => (
          <div key={index} className="bg-white border border-gray-200 shadow-sm p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition-all group">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.title.replace("Total ", "")}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-gray-400 text-xs mt-1">{stat.title}</p>
            </div>
            <button className="flex items-center gap-1 text-blue-600 text-xs mt-4 font-semibold group-hover:underline">
              View All <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* 2. CHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Line Chart */}
        <div className="lg:col-span-2 bg-white border border-gray-200 shadow-sm p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">Overview Analytics</h3>
            <select className="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-blue-500">
              <option>This Month</option>
              <option>Last Month</option>
            </select>
          </div>
          {/* Custom Legend */}
          <div className="flex items-center gap-6 mb-4 text-sm text-gray-600">
             <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Colleges</div>
             <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-green-500"></span> Campus</div>
             <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Students</div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}K`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderColor: '#e5e7eb', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="colleges" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 3, strokeWidth: 2 }} />
                <Line type="monotone" dataKey="campus" stroke="#10B981" strokeWidth={2} dot={{ r: 3, strokeWidth: 2 }} />
                <Line type="monotone" dataKey="students" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3, strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-gray-900">Student Logins Overview</h3>
            <select className="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-blue-500">
              <option>This Month</option>
            </select>
          </div>
          <div className="h-[220px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#fff', borderColor: '#e5e7eb', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-gray-900">8,742</span>
              <span className="text-gray-500 text-xs">Total Logins</span>
            </div>
          </div>
          {/* Legend */}
          <div className="flex flex-col gap-2 mt-2">
            {pieData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-xs text-gray-600">
                    {item.name} <span className="font-semibold text-gray-900 ml-1">{item.value.toLocaleString()}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-right">
            <button className="text-blue-600 text-xs font-semibold hover:underline border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors">
               View All Logins →
            </button>
          </div>
        </div>
      </div>

      {/* 3. TABLES SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Top Campus Table */}
        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-bold text-gray-900">Top Campus</h3>
            <button className="text-blue-600 text-xs hover:underline font-semibold">View All</button>
          </div>
          <div className="space-y-3">
            <div className="flex text-[11px] text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100 pb-2">
              <div className="w-6">#</div>
              <div className="flex-1">Campus Name</div>
              <div className="w-16 text-center">Colleges</div>
              <div className="w-16 text-right">Students</div>
            </div>
            {topCampuses.map((item) => (
              <div key={item.id} className="flex items-center text-xs border-b border-gray-50 pb-2">
                <div className="w-6 text-gray-500">{item.id}</div>
                <div className="flex-1 text-gray-900 font-medium flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-blue-50 flex items-center justify-center text-[10px]">🏢</div>
                  {item.name}
                </div>
                <div className="w-16 text-center text-gray-600">{item.colleges}</div>
                <div className="w-16 text-right text-gray-900 font-medium">{item.students}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Colleges Table */}
        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-bold text-gray-900">Top Colleges</h3>
            <button className="text-blue-600 text-xs hover:underline font-semibold">View All</button>
          </div>
          <div className="space-y-3">
            <div className="flex text-[11px] text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100 pb-2">
              <div className="w-6">#</div>
              <div className="flex-1">College Name</div>
              <div className="w-20">Campus</div>
              <div className="w-16 text-right">Students</div>
            </div>
            {topColleges.map((item) => (
              <div key={item.id} className="flex items-center text-xs border-b border-gray-50 pb-2">
                <div className="w-6 text-gray-500">{item.id}</div>
                <div className="flex-1 text-gray-900 font-medium flex items-center gap-2 truncate pr-2">
                  <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center text-[10px] shrink-0">🎓</div>
                  <span className="truncate">{item.name}</span>
                </div>
                <div className="w-20 text-gray-600 truncate">{item.campus}</div>
                <div className="w-16 text-right text-gray-900 font-medium">{item.students}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Students Table */}
        <div className="bg-white border border-gray-200 shadow-sm p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-bold text-gray-900">Recent Students Registered</h3>
            <button className="text-blue-600 text-xs hover:underline font-semibold">View All</button>
          </div>
          <div className="space-y-3">
            <div className="flex text-[11px] text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100 pb-2">
              <div className="w-6">#</div>
              <div className="flex-1">Student Name</div>
              <div className="w-24">College</div>
              <div className="w-20 text-right">Registered On</div>
            </div>
            {recentStudents.map((item) => (
              <div key={item.id} className="flex items-center text-xs border-b border-gray-50 pb-2">
                <div className="w-6 text-gray-500">{item.id}</div>
                <div className="flex-1 text-gray-900 font-medium flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">
                    {item.name.charAt(0)}
                  </div>
                  <span className="truncate">{item.name}</span>
                </div>
                <div className="w-24 text-gray-600 truncate">{item.college}</div>
                <div className="w-20 text-right text-gray-500">{item.date}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 4. BOTTOM BANNER */}
      <div className="bg-white border border-gray-200 shadow-sm p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between mt-2">
        <div className="flex items-center gap-6 mb-4 md:mb-0 divide-x divide-gray-200">
           {/* Mini Stats from Image */}
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><Building2 size={20}/></div>
              <div>
                <p className="text-[10px] text-gray-500 font-semibold uppercase">Total Campus</p>
                <p className="text-sm font-bold text-gray-900">12</p>
              </div>
           </div>
           <div className="flex items-center gap-3 pl-6">
              <div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center"><GraduationCap size={20}/></div>
              <div>
                <p className="text-[10px] text-gray-500 font-semibold uppercase">Total Colleges</p>
                <p className="text-sm font-bold text-gray-900">128</p>
              </div>
           </div>
           <div className="flex items-center gap-3 pl-6">
              <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center"><Users size={20}/></div>
              <div>
                <p className="text-[10px] text-gray-500 font-semibold uppercase">Total Students</p>
                <p className="text-sm font-bold text-gray-900">24,568</p>
              </div>
           </div>
        </div>

        <div className="flex items-center gap-4 bg-gray-50 px-5 py-3 rounded-xl border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-blue-600 border border-gray-200">
             <Settings size={20} />
          </div>
          <div>
            <h4 className="text-gray-900 text-sm font-bold">Keep your data up to date</h4>
            <p className="text-gray-500 text-[11px]">Regular updates ensure accurate information.</p>
          </div>
          <button className="ml-4 bg-[#0B132B] hover:bg-blue-900 text-white text-xs font-semibold py-2 px-6 rounded-lg transition-colors">
            Go to Settings
          </button>
        </div>
      </div>

    </div>
  );
}