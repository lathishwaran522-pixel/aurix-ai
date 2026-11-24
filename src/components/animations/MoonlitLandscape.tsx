import React from 'react';

export const MoonlitLandscape: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-aurix-bg">
      {/* Deep Midnight Japanese Gradient Background */}
      <div 
        className="absolute inset-0" 
        style={{
          background: 'radial-gradient(ellipse 90% 80% at 75% 20%, #0F1D38 0%, #080D18 70%, #050810 100%)'
        }}
      />

      {/* Luminous Full Moon */}
      <div className="absolute top-12 right-[12%] sm:right-[18%] md:right-[22%] pointer-events-none">
        {/* Soft atmospheric lunar halos */}
        <div className="absolute -inset-16 rounded-full bg-cyan-400/5 blur-3xl animate-pulse-slow" />
        <div className="absolute -inset-8 rounded-full bg-aurix-sakura/10 blur-2xl" />
        <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-[#FFF8E7] via-[#EAF2FF] to-[#CBD5E1] shadow-[0_0_50px_rgba(234,242,255,0.45)] relative overflow-hidden">
          {/* Subtle moon crater details */}
          <div className="absolute top-4 left-6 w-8 h-8 rounded-full bg-slate-400/15 blur-sm" />
          <div className="absolute bottom-6 right-8 w-12 h-10 rounded-full bg-slate-400/20 blur-md" />
          <div className="absolute top-12 right-6 w-6 h-6 rounded-full bg-slate-400/10 blur-xs" />
        </div>
      </div>

      {/* Distant Mountains Silhouette (Mount Fuji inspired) */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-48 sm:h-64 md:h-80 opacity-40"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Deep background mountains */}
        <path
          d="M0 320L180 230L340 270L580 160L720 220L920 130L1100 240L1280 190L1440 320Z"
          fill="#0C1425"
        />
        {/* Majestic Fuji-like mountain silhouette */}
        <path
          d="M680 320L840 90L890 90L1020 320Z"
          fill="#101A2E"
        />
        {/* Snowcap hint */}
        <path
          d="M840 90L865 140L890 90Z"
          fill="#1E2E4A"
          opacity="0.6"
        />
        {/* Foreground rolling ridges */}
        <path
          d="M0 320L120 280L320 290L520 250L760 300L980 260L1220 290L1440 320Z"
          fill="#080E1C"
        />
      </svg>

      {/* Traditional Japanese Temple / Pagoda & Torii Gate Silhouette */}
      <div className="absolute bottom-12 left-6 sm:left-16 md:left-24 opacity-35">
        <svg width="120" height="150" viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Pagoda Tiers */}
          {/* Spire */}
          <line x1="60" y1="10" x2="60" y2="35" stroke="#162544" strokeWidth="2.5" />
          {/* Tier 1 Roof */}
          <path d="M35 50C45 46 75 46 85 50C92 48 95 44 95 44C85 40 35 40 25 44C25 44 28 48 35 50Z" fill="#162544" />
          <rect x="48" y="50" width="24" height="16" fill="#0E172A" />
          {/* Tier 2 Roof */}
          <path d="M25 76C40 70 80 70 95 76C104 73 108 68 108 68C95 62 25 62 12 68C12 68 16 73 25 76Z" fill="#162544" />
          <rect x="42" y="76" width="36" height="20" fill="#0E172A" />
          {/* Tier 3 Base Roof */}
          <path d="M12 108C35 98 85 98 108 108C118 104 122 98 122 98C108 90 12 90 -2 98C-2 98 2 104 12 108Z" fill="#162544" />
          <rect x="36" y="108" width="48" height="38" fill="#0C1425" />
          {/* Warm paper lantern glow in pagoda window */}
          <circle cx="60" cy="124" r="3.5" fill="#FFB7C9" opacity="0.75" />
        </svg>
      </div>

      {/* Cherry Blossom Silhouette Branch (Top Right Corner) */}
      <svg
        className="absolute top-0 right-0 w-72 h-64 sm:w-96 sm:h-80 opacity-30 pointer-events-none"
        viewBox="0 0 350 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M350 0 C280 20 220 80 180 60 C140 40 100 80 60 90"
          stroke="#162238"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M220 80 C190 110 170 150 120 160"
          stroke="#162238"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M280 20 C240 40 210 20 180 30"
          stroke="#162238"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Subtle blossom clusters on branch */}
        <circle cx="60" cy="90" r="5" fill="#FFB7C9" opacity="0.6" />
        <circle cx="120" cy="160" r="6" fill="#FFB7C9" opacity="0.6" />
        <circle cx="180" cy="60" r="7" fill="#FFB7C9" opacity="0.7" />
        <circle cx="210" cy="85" r="5" fill="#FFB7C9" opacity="0.5" />
        <circle cx="250" cy="35" r="6" fill="#FFB7C9" opacity="0.6" />
      </svg>

      {/* Reflective Water at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#060A13] via-[#091122]/60 to-transparent">
        {/* Subtle horizontal water shimmer lines */}
        <div className="w-full h-[1px] bg-cyan-400/10 mb-2" />
        <div className="w-2/3 mx-auto h-[1px] bg-aurix-sakura/15 mb-3" />
        <div className="w-1/2 mx-auto h-[1px] bg-cyan-300/10" />
      </div>

      {/* Atmospheric Mist Layer */}
      <div 
        className="absolute bottom-6 left-0 right-0 h-24 opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(0, 217, 255, 0.12), transparent)'
        }}
      />
    </div>
  );
};
