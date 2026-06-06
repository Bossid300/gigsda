import React, { useState } from 'react';
import { Calendar, MapPin, ArrowLeft, Ticket, Search, Music } from 'lucide-react';

export default function GuestEvents({ onBack, onTriggerGate, currentCity = "Braunau" }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Die simulierte Live-Event-Datenbank für den Gast-Modus
  const [mockEvents] = useState([
    { id: "G-EVT-01", title: "Winston Jud Unplugged", type: "Clubshow", date: "Fr, 18. Sept 2026", venue: "Backstage Halle", city: "Braunau", status: "Fast Ausverkauft", price: "VVK: 15€" },
    { id: "G-EVT-02", title: "Stadtpark OpenAir Festival", type: "Festival", date: "Sa, 15. Aug 2026", venue: "Stadtpark Wiese", city: "Braunau", status: "Eintritt Frei", price: "0€" },
    { id: "G-EVT-03", title: "The Neon Sparks Live", type: "Clubshow", date: "Sa, 10. Okt 2026", venue: "The Jazz Cave", city: "Linz", status: "Tickets Verfügbar", price: "VVK: 12€" },
    { id: "G-EVT-04", title: "Salzburg Rock-Gala", type: "Open Air", date: "Fr, 04. Sept 2026", venue: "Festungsgelände", city: "Salzburg", status: "Tickets Verfügbar", price: "VVK: 25€" }
  ]);

  // Filtert die Gigs messerscharf nach der gesuchten Stadt UND dem Suchbegriff
  const filteredGigs = mockEvents.filter(gig => {
    const matchesCity = gig.city.toLowerCase() === currentCity.toLowerCase();
    const matchesSearch = gig.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          gig.venue.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6 my-6 p-4 text-xs text-slate-300 font-mono animate-fade-in">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl gap-4">
        <div>
          <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">// Regionaler Gigsda-Scanner</span>
          <h2 className="text-xl font-bold text-white mt-0.5">Anstehende Gigs in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 font-black">{currentCity}</span></h2>
          <p className="text-slate-400 text-[11px]">Hier siehst du alle Live-Termine und Locations in deiner direkten Umgebung.</p>
        </div>
        <button 
          type="button" 
          onClick={onBack} 
          className="w-full sm:w-auto bg-slate-950 border border-slate-800 text-slate-300 hover:text-white px-4 h-10 rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" /> Zurück zur Suche
        </button>
      </div>

      {/* FILTER-LEISTE FÜR DEN GAST */}
      <div className="relative w-full bg-slate-900/40 border border-slate-900 rounded-3xl p-4">
        <Search className="absolute left-7 top-6 w-4 h-4 text-slate-600" />
        <input
          type="text"
          placeholder="Events oder Locations in dieser Stadt durchsuchen..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-950 border border-slate-900 rounded-xl pl-10 pr-4 py-2 text-white focus:outline-none focus:border-cyan-400 text-xs h-9"
        />
      </div>

      {/* EVENT GRID */}
      <div className="space-y-4">
        {filteredGigs.length > 0 ? (
          filteredGigs.map((gig) => (
            <div key={gig.id} className="bg-slate-900/40 border border-slate-900 rounded-3xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-800 transition-all shadow-xl">
              
              {/* Links: Datum & Titel */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex flex-col items-center justify-center text-cyan-400 text-center shrink-0">
                  <Calendar className="w-4 h-4 mb-0.5" />
                  <span className="text-[8px] font-black uppercase">LIVE</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase font-bold">#{gig.id} // {gig.type}</span>
                  <h4 className="text-sm font-black text-white mt-0.5">{gig.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-600" /> {gig.venue} ({gig.date})
                  </p>
                </div>
              </div>

              {/* Rechts: Status & Ticket-Sperre (Gäste dürfen laut Lastenheft nur gucken) */}
              <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-between sm:justify-end border-t border-slate-950 sm:border-0 pt-3 sm:pt-0">
                <div className="text-right sm:mr-2">
                  <span className="text-[9px] text-slate-500 block uppercase">Eintritt:</span>
                  <span className="text-white font-bold block">{gig.price}</span>
                </div>
                
                <button
                  type="button"
                  onClick={() => {
                    // Lastenheft-Regel: Gäste müssen sich registrieren, um Tickets zu buchen!
                    if (onTriggerGate) {
                      onTriggerGate("Um Tickets zu reservieren oder echten Crew-Workflow zu starten, erstelle bitte zuerst ein kostenloses Gigsda-Konto!");
                    }
                  }}
                  className="bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-cyan-500/40 px-4 h-10 rounded-xl font-bold uppercase tracking-wider transition-all active:scale-[0.97] flex items-center gap-1.5 cursor-pointer text-[10px]"
                >
                  <Ticket className="w-3.5 h-3.5 text-cyan-400" /> Tickets sichern ➔
                </button>
              </div>

            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-slate-900/20 border border-dashed border-slate-900 rounded-3xl text-slate-600">
            Aktuell keine Live-Termine für "{currentCity}" im Gigsda-Scanner hinterlegt. Try "Braunau"!
          </div>
        )}
      </div>

    </div>
  );
}
