import React, { useState } from 'react';
import { Search, SlidersHorizontal, ArrowLeft, Award, Layers, Eye, Landmark, Edit3 } from 'lucide-react';

export default function SearchExplorer({ onBack, setFavorites }) {
  // --- ZUSTÄNDE (HOOKS) ---
  const [loadingIds, setLoadingIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // 📡 MASTER-DATEN-ANSTICH: Kombiniert User und Profile zu einer unzerstörbaren Liste!
  const [profiles, setProfiles] = useState(() => {
    try {
      const registeredUsers = JSON.parse(localStorage.getItem('gigsda_users')) || [];
      const savedProfiles = JSON.parse(localStorage.getItem('gigsda_profiles')) || [];
      
      if (registeredUsers.length === 0 && savedProfiles.length === 0) {
        return [
          { id: "Jud-Winston", name: "Winston Jud", loginName: "Winston Jud", type: "Künstler", typeLabel: "⚡ Rock / Alternative" },
          { id: "Bundy", name: "Bundy", loginName: "Bundy", type: "Künstler", typeLabel: "⚡ Hard Rock" }
        ];
      }

      return registeredUsers.map(user => {
        if (!user || !user.name) return null;

        const portfolio = savedProfiles.find(
          p => p && p.name && p.name.trim().toLowerCase() === user.name.trim().toLowerCase()
        );

        const rawRole = portfolio?.role || user.role || portfolio?.type || user.type || "Künstler";
        let cleanType = "Künstler";
        if (rawRole.toLowerCase().includes('tech')) cleanType = "Techniker";
        if (rawRole.toLowerCase().includes('venue') || rawRole.toLowerCase().includes('loca')) cleanType = "Location";
        if (rawRole.toLowerCase().includes('rent') || rawRole.toLowerCase().includes('leih')) cleanType = "Verleih";

        return {
          id: user.id || user.name.toLowerCase().replace(/\s+/g, '-'),
          name: portfolio?.project_name || user.project_name || user.name,
          loginName: user.name, // Sichert den echten Festplatten-Schlüssel (Bundy/Winston Jud)
          type: cleanType,
          typeLabel: `⚡ ${portfolio?.genre || user.genre || "ROCK / ALTERNATIVE"}`,
          location: portfolio?.location || user.location,
          plz: portfolio?.plz || user.plz,
          rawProfile: portfolio
        };
      }).filter(Boolean);

    } catch (e) {
      console.error("SearchExplorer Master-Load Error", e);
      return [];
    }
  });

  // 📡 DER LIVE-SPRUNG MIT DIREKTEN EVENT-TREIBERN
  const handleProfileClick = (artistObj) => {
    // 🚨 UNSERE ALARMANLAGE FÜR DEN MAUSKLICK:
    console.log("🟢 PROFILBUTTON WURDE PHYSISCH GEKLICKT! Name des Künstlers:", artistObj?.loginName);
    console.log("🛰️ Ist das setFavorites-Kabel in App.jsx vorhanden?", typeof setFavorites);

    const targetId = artistObj.id;

    const dbKey = artistObj.loginName; // Holt den echten Festplatten-Schlüssel (z.B. "Bundy" / "Winston Jud")

    // 1. Das Laderad exakt auf DIESER geklickten Karte starten
    setLoadingIds(prev => [...prev, targetId]);

    // 2. Nach einer kurzen Cyberpunk-Gedenksekunde den Hebel umlegen
    setTimeout(() => {
      // Laderad wieder ausschalten
      setLoadingIds(prev => prev.filter(id => id !== targetId));
      
      // ⚡ DIE ULTIMATIVE RETTUNG: Schießt den Namen schnurgerade in das Empfängerkabel der App.jsx!
      if (typeof setFavorites === 'function') {
        setFavorites(dbKey);
      }
    }, 400);
  };



  // REAKTIVES FILTER-UHRWERK
  const filteredProfiles = profiles.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.typeLabel.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || p.type.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  return (
    <div className="max-w-6xl mx-auto my-6 p-4 space-y-6 text-slate-300 font-mono text-xs select-none animate-fade-in">
      
      {/* HEADER BAR */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-950/40 border border-slate-900 rounded-2xl p-4 gap-4 shadow-xl">
        <div className="space-y-0.5">
          <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">// Gigsda Realtime-Radar</span>
          <h2 className="text-xl font-black text-white uppercase tracking-tight font-sans">Künstler- & Crewsucher</h2>
        </div>
        <button type="button" onClick={onBack} className="bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 px-4 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition-colors">
          🎛️ Dashboard
        </button>
      </div>

      {/* FILTER SEARCHBAR */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-950/20 border border-slate-900 p-3 rounded-2xl shadow-lg">
        <div className="md:col-span-8 relative">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Suche nach Name, Projekt oder Genre..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 rounded-xl pl-10 pr-4 h-9 text-white font-sans text-xs focus:outline-none focus:border-cyan-400"
          />
        </div>
        <div className="md:col-span-4 flex gap-2">
          {['all', 'Künstler', 'Techniker', 'Location'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 h-9 rounded-xl border font-black uppercase text-[10px] cursor-pointer transition-colors ${activeTab === tab ? 'bg-cyan-500 text-slate-950 border-cyan-500' : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-white'}`}
            >
              {tab === 'all' ? 'Alle' : tab}
            </button>
          ))}
        </div>
      </div>

      {/* RESULT MATRIX GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProfiles.map((p) => (
          <div 
            key={p.id} 
            className="bg-[#050b14]/90 border border-slate-900 rounded-3xl overflow-hidden shadow-2xl relative group hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between h-[280px]"
          >
            {/* ZONE 1: CLOUD-BANNER */}
            <div className="w-full h-20 relative bg-slate-950 overflow-hidden shrink-0 border-b border-slate-900">
              <img 
                src={p.rawProfile?.slide1_url || "/profiles/Jud-Winston/banner.jpg"} 
                alt="Artist Banner" 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-300"
                onError={(e) => { e.target.src = "/profiles/Jud-Winston/banner.jpg"; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-[#050b14]/10 to-transparent" />
              <span className="absolute top-2.5 left-3.5 text-[8px] font-mono font-black tracking-widest text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20 uppercase">
                // {p.type}
              </span>
            </div>

            {/* ZONE 2: INFO */}
            <div className="px-4 pb-2 flex-1 flex flex-col justify-center space-y-1">
              <h3 className="text-sm font-black text-white uppercase tracking-tight group-hover:text-cyan-400 transition-colors font-sans truncate">
                {p.name}
              </h3>
              <p className="text-[10px] text-cyan-400 font-mono tracking-wider uppercase truncate">
                {p.typeLabel}
              </p>
              <div className="flex items-center gap-1 text-[9px] text-slate-500 font-mono pt-1">
                <span>📍</span> 
                <span className="uppercase tracking-tight">
                  {p.plz || "5280"} {p.location || "Region Gigsda"}
                </span>
                <span className="text-slate-700 ml-1">• LIVE DATEN</span>
              </div>
            </div>

            {/* ZONE 3: BUTTON INTERFACE */}
            <div className="p-3 bg-slate-950/40 border-t border-slate-900/60 grid grid-cols-2 gap-2 shrink-0">
              {/* 👤 LINKER BUTTON: PROFIL-DIREKTANSICHT (REPARIERT!) */}
              <button 
                type="button"
                // ⚡ HIER WAR DIE VERWECHSLUNG: Ruft jetzt sauber handleProfileClick auf!
                onClick={() => handleProfileClick(p)}
                className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900 text-slate-300 hover:text-white text-[10px] font-sans font-black rounded-xl h-7 uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-md"
              >
                👤 Profil
              </button>

              <button
                type="button"
                onClick={() => alert(`📩 Verhandlung gestartet für ${p.name}...`)}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-sans font-black rounded-xl h-7 text-[9px] uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg flex items-center justify-center"
              >
                {loadingIds.includes(p.id) ? (
                  <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Anfragen ✓"
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
