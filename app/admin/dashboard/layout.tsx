"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Building2, GraduationCap, University, 
  MapPin, Star, Image as ImageIcon, FileText, Bell, 
  Users, Settings, LogOut, ChevronDown 
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
    { name: 'Campus', icon: Building2, href: '/admin/dashboard/campus' },
    { name: 'Colleges', icon: GraduationCap, href: '/admin/dashboard/colleges' },  
    { name: 'Gallery', icon: ImageIcon, href: '/admin/dashboard/gallery' },
    { name: 'Blog', icon: FileText, href: '/admin/dashboard/blog' },
    { name: 'News', icon: Bell, href: '/admin/dashboard/news' },
    { name: 'Users', icon: Users, href: '/admin/dashboard/users' },
    { name: 'Student Logins', icon: Users, href: '/admin/dashboard/student-logins' },
    { name: 'Settings', icon: Settings, href: '/admin/dashboard/settings' },
  ];

  return (
    <div className="flex h-screen text-white font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#0b1329] border-r border-white/10 flex flex-col h-full">
        {/* Logo Area */}
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="p-2 bg-[#040814] rounded-lg border border-white/10">
            <University className="text-[#E6B964]" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider text-white">LAXSERAJ</h1>
            <p className="text-[10px] text-[#E6B964] uppercase tracking-widest">Admin Panel</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          <nav className="space-y-1 px-3">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'bg-[#E6B964] text-black font-semibold shadow-lg shadow-[#E6B964]/20' 
                      : 'text-white hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon size={20} className={isActive ? 'text-black' : 'text-white'} />
                  <span className="text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile / Logout (Sidebar Bottom) */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 bg-[#040814] rounded-xl border border-white/10 cursor-pointer hover:border-white/20 transition-all">
            <div className="w-10 h-10 rounded-full bg-[#E6B964] flex items-center justify-center text-black font-bold">
              AU
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold">Admin User</h4>
              <p className="text-xs text-white/50">Super Admin</p>
            </div>
            <LogOut size={18} className="text-black/50 hover:text-red-400" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Navbar */}
        <header className="h-20 flex items-center justify-between px-8">
          <div>
            <h2 className="text-2xl font-bold text-black">Dashboard</h2>
            <p className="text-sm text-black/50">Home {'>'} Dashboard</p>
          </div>

          <div className="flex items-center gap-5">
            
            {/* Notification Bell */}
            <button className="relative p-2.5 text-white/70 hover:text-white transition-colors bg-[#040814] rounded-full border border-white/10">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#040814]"></span>
            </button>

            {/* Divider */}
            <div className="h-8 w-px bg-white/10 mx-1"></div>

            {/* User Profile (Header) */}
            <div className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-2 rounded-xl transition-all border border-transparent hover:border-white/10">
              <div className="text-right hidden sm:block">
                <h4 className="text-sm font-bold text-black leading-tight">Admin User</h4>
                <p className="text-[11px] text-[#E6B964] font-medium leading-tight mt-0.5">Super Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#040814] border border-white/10 flex items-center justify-center text-[#E6B964] font-bold shadow-inner">
                AU
              </div>
              <ChevronDown size={16} className="text-white/50" />
            </div>

          </div>
        </header>

        {/* Yahan aapka page.tsx wala content render hoga */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}