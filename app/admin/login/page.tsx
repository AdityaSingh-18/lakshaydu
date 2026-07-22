"use client";

import React, { useState } from 'react';
import { Mail, Lock } from "lucide-react";
import { useRouter } from 'next/navigation'; // <-- Ye add kiya redirect ke liye

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter(); // <-- Ye add kiya

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Dummy Login: Yahan API call aayega baad mein
      console.log('Admin login with:', { email, password });
      
      // Seedha dashboard pr redirect karega bina wait kiye
      router.push('/admin/dashboard');
      
    } catch (error) {
      console.error("Login failed", error);
      setIsLoading(false);
    }
  };

  return (
    // Pura page dark background pe rahega
    <div className="min-h-screen flex items-center justify-center bg-[#040814] p-4 font-sans pt-25">
      
      <div className="bg-[#0b1329] border border-white/10 p-10 rounded-3xl w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in duration-300">
        
        {/* Header / Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
             <div className="bg-[#040814] border border-white/10 p-4 rounded-xl flex items-center justify-center shadow-inner">
                {/* Gold Admin Logo Icon */}
                <svg className="w-10 h-10 text-[#E6B964]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
             </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Admin Portal
          </h2>
          <p className="text-white/70 text-sm">
            Secure login to Laxseraj Dashboard
          </p>
        </div>

        {/* Login Form */}
        <form className="space-y-5" onSubmit={handleLogin}>
          
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-white/70" size={18} />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#040814] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm outline-none focus:border-[#E6B964] transition-colors"
              placeholder="Admin Email"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-white/70" size={18} />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#040814] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm outline-none focus:border-[#E6B964] transition-colors"
              placeholder="Password"
            />
          </div>

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                className="h-4 w-4 rounded border border-white/10 bg-[#040814] checked:bg-[#E6B964] cursor-pointer appearance-none relative checked:after:content-[''] checked:after:block checked:after:w-1.5 checked:after:h-2.5 checked:after:border-r-2 checked:after:border-b-2 checked:after:border-black checked:after:rotate-45 checked:after:absolute checked:after:left-[5px] checked:after:top-[1px]"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-white/70 cursor-pointer hover:text-white transition-colors">
                Remember me
              </label>
            </div>

            <a href="#" className="text-sm font-medium text-[#E6B964] hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 mt-4 bg-[#E6B964] hover:bg-[#d4a853] text-black font-bold rounded-xl text-sm transition-all ${
              isLoading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? 'Verifying...' : 'Login to Dashboard'}
          </button>
        </form>

      </div>
    </div>
  );
}