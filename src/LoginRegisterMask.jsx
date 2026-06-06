import React, { useState } from 'react';
import { Mail, Lock, User, CheckCircle2 } from 'lucide-react';

export default function LoginRegisterMask({ isRegisteringInitial, onLoginSuccess }) {
  const [isRegistering, setIsRegistering] = useState(isRegisteringInitial);
  
  // ⚡ FEHLERFREIE SPEICHER-ZUSTÄNDE (Exakt an die Inputs gekoppelt)
  const [loginField, setLoginField] = useState('Winston Jud');
  const [loginPass, setLoginPass] = useState('******');
  
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regRole, setRegRole] = useState('Künstler');

  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // 💥 FUNKTION 1: DAS INTELLIGENTE LOGIN (Durchsucht die Festplatte)
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    const inputName = loginField.trim();
    if (!inputName) {
      setErrorMsg('Bitte gib deine Künstler-ID oder deinen Namen ein!');
      return;
    }

    // 1. Entwickler-Schnellzugriff abfangen
    if (inputName.toLowerCase() === 'winston jud') {
      setErrorMsg('');
      onLoginSuccess('Winston Jud', 'Veranstalter');
      return;
    }

    // 2. Durchsuche die Festplatte nach registrierten Nutzern (Browser-Safe-Parsing)
    let registeredUsers = [];
    try {
      const localData = localStorage.getItem('gigsda_users');
      // Verhindert Typen-Konflikte im Browser-Cache
      if (localData) {
        registeredUsers = JSON.parse(localData);
      }
    } catch (err) {
      registeredUsers = [];
    }

    // Sicherstellen, dass wir mit einem echten Array arbeiten
    const userArray = Array.isArray(registeredUsers) ? registeredUsers : [];
    
    // Messerscharfer Abgleich ohne Leerzeichen-Fehler
    const matchedUser = userArray.find(
      user => user && user.name && user.name.trim().toLowerCase() === inputName.toLowerCase()
    );

    if (matchedUser) {
      setErrorMsg('');
      onLoginSuccess(matchedUser.name, matchedUser.role);
    } else {
      setErrorMsg(`Der Name "${inputName}" ist im Gigsda-Protokoll des Browsers nicht registriert. Bitte erstelle zuerst ein Konto!`);
    }
  };

  // 💥 FUNKTION 2: DIE REGISTRIERUNG
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regPass.trim()) {
      setErrorMsg('Bitte fülle alle Pflichtfelder vollständig aus!');
      return;
    }
    if (captchaAnswer !== '8') {
      setErrorMsg('Sicherheitscode fehlerhaft! Bitte rechne noch einmal nach. 🤖');
      return;
    }
    setErrorMsg('');
    onLoginSuccess(regName, regRole); 
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 my-6 p-4 font-mono text-xs text-slate-300 animate-fade-in">
      
      {errorMsg && (
        <div className="bg-rose-950/40 border border-rose-500/20 text-rose-400 p-4 rounded-2xl text-[11px] animate-pulse">
          ⚠️ SYSTEM-ALERT // {errorMsg}
        </div>
      )}

      {/* RESPONSIVE ZWEISPALTEN-FLEXGRID */}
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        
        {/* LINKSEITE: FORMULAR-ZENTRALE */}
        <div className="flex-1 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-2xl flex flex-col justify-between">
          
          {isRegistering ? (
            /* REGISTRIERUNGS-VIEW */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight leading-none uppercase">
                  Erstelle dein <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-black">Konto</span>.
                </h2>
                <span className="text-[9px] text-slate-500 uppercase tracking-widest block mt-1">// MITGLIEDER ÖKOSYSTEM INITIALISIERUNG</span>
              </div>

              {/* DIE 6 SYSTEM-ROLLEN */}
              <div className="space-y-1.5 pt-2">
                <label className="text-[9px] text-slate-500 uppercase tracking-wider block">// Benutzerart festlegen</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'Fan', icon: '🎫', label: 'Fan', code: '[FAN_ZONE]' },
                    { id: 'Veranstalter', icon: '💼', label: 'Promoter', code: '[ORG_CENTER]' },
                    { id: 'Künstler', icon: '🧑‍🎤', label: 'Künstler', code: '[ACT_READY]' },
                    { id: 'Techniker', icon: '⚙️', label: 'Crew', code: '[CREW_PATCH]' },
                    { id: 'Caterer', icon: '🍻', label: 'Catering', code: '[FOOD_SUPP]' },
                    { id: 'Material', icon: '🔊', label: 'Rental', code: '[PA_BACKLINE]' }
                  ].map(role => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setRegRole(role.id)}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-14 ${
                        regRole === role.id 
                          ? 'bg-cyan-500/10 border-cyan-400 text-white shadow-[0_0_10px_rgba(34,211,238,0.15)]' 
                          : 'bg-slate-950 border-slate-900 text-slate-500 hover:border-slate-800'
                      }`}
                    >
                      <span className="text-xs font-black">{role.icon} {role.label}</span>
                      <span className="text-[8px] text-cyan-500/60 block font-mono">{role.code}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-600" />
                  <input type="text" placeholder="Dein Name / Bandname" value={regName} onChange={(e) => setRegName(e.target.value)} className="w-full bg-slate-950 border border-slate-900 rounded-xl pl-9 pr-4 py-2 text-white text-xs focus:outline-none focus:border-cyan-400" />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-600" />
                  <input type="email" placeholder="E-Mail-Adresse" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} className="w-full bg-slate-950 border border-slate-900 rounded-xl pl-9 pr-4 py-2 text-white text-xs focus:outline-none focus:border-cyan-400" />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-600" />
                  <input type="password" placeholder="Passwort vergeben" value={regPass} onChange={(e) => setRegPass(e.target.value)} className="w-full bg-slate-950 border border-slate-900 rounded-xl pl-9 pr-4 py-2 text-white text-xs focus:outline-none focus:border-cyan-400" />
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-900 flex justify-between items-center gap-4 pt-2">
                <div>
                  <span className="text-[9px] text-slate-500 uppercase block font-bold">// Security Verification</span>
                  <span className="text-white text-xs">Bitte ausrechnen: <span className="text-cyan-400 font-bold">5 + 3</span></span>
                </div>
                <input 
                  type="text" 
                  placeholder="Ergebnis" 
                  value={captchaAnswer}
                  onChange={(e) => setCaptchaAnswer(e.target.value)}
                  className="w-20 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-center text-white text-xs focus:outline-none focus:border-cyan-400 font-mono" 
                />
              </div>

              <button type="submit" className="w-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black h-11 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer mt-2 shadow-lg font-mono">
                Konto erstellen & Einloggen ✨
              </button>
            </form>
          ) : (
            /* LOGIN-VIEW */
            <form onSubmit={handleLoginSubmit} className="space-y-5 my-auto py-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight leading-none uppercase">
                  Control Center <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 font-black">Login</span>.
                </h2>
                <span className="text-[9px] text-slate-500 uppercase tracking-widest block mt-1">// PROFI-ZUGANG SEKTION_03</span>
              </div>

              <div className="space-y-3">
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-600" />
                  <input 
                    type="text" 
                    placeholder="Künstler-ID oder registrierter Name" 
                    value={loginField} 
                    onChange={(e) => setLoginField(e.target.value)} 
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl pl-9 pr-4 py-2.5 text-white text-xs focus:outline-none focus:border-cyan-400 font-mono" 
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-600" />
                  <input 
                    type="password" 
                    placeholder="Passwort" 
                    value={loginPass} 
                    onChange={(e) => setLoginPass(e.target.value)} 
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl pl-9 pr-4 py-2.5 text-white text-xs focus:outline-none focus:border-cyan-400 font-mono" 
                  />
                </div>
              </div>

              <button type="submit" className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black h-11 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xl font-mono">
                Einloggen 💥
              </button>
            </form>
          )}

          <div className="text-center pt-4 border-t border-slate-950 mt-4">
            <button 
              type="button" 
              onClick={() => { setErrorMsg(''); setIsRegistering(!isRegistering); }} 
              className="text-[10px] text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer font-mono"
            >
              {isRegistering ? "Bereits registriert? Hier anmelden" : "Noch kein Konto? Jetzt registrieren"}
            </button>
          </div>

        </div>

        {/* RECHTSEITE: SOCIAL MEDIA NETZWERK */}
        <div className="w-full md:w-64 bg-slate-900/60 border border-slate-900 rounded-3xl p-6 flex flex-col justify-between gap-4 shrink-0">
          <div className="space-y-3">
            <div>
              <span className="text-[9px] text-slate-600 uppercase block tracking-wider font-mono">// External Ports</span>
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-tight font-mono">Schnellzugriff</h4>
            </div>
            
            <div className="grid grid-cols-2 gap-2 font-mono">
              <button type="button" onClick={() => onLoginSuccess('FB-User', 'Fan')} className="bg-blue-900/20 border border-blue-900/30 hover:bg-blue-900/40 text-blue-400 p-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer text-center">Facebook</button>
              <button type="button" onClick={() => onLoginSuccess('Google-User', 'Fan')} className="bg-red-900/20 border border-red-900/30 hover:bg-red-900/40 text-red-400 p-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer text-center">Google</button>
              <button type="button" onClick={() => onLoginSuccess('X-User', 'Fan')} className="bg-slate-950 border border-slate-800 hover:bg-slate-900 text-slate-400 p-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer text-center">Twitter</button>
              <button type="button" onClick={() => onLoginSuccess('LN-User', 'Techniker')} className="bg-blue-950 border border-blue-900/40 hover:bg-blue-900/20 text-blue-300 p-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer text-center">LinkedIn</button>
              <button type="button" onClick={() => onLoginSuccess('Y!-User', 'Fan')} className="bg-purple-900/10 border border-purple-900/20 hover:bg-purple-900/30 text-purple-400 p-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer text-center">Yahoo</button>
              <button type="button" onClick={() => onLoginSuccess('MS-User', 'Veranstalter')} className="bg-sky-900/10 border border-sky-900/20 hover:bg-sky-900/30 text-sky-400 p-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer text-center">Windows</button>
            </div>
          </div>

          <button 
            type="button" 
            onClick={() => onLoginSuccess('Facebook Agent', 'Veranstalter')}
            className="w-full bg-[#1877f2] hover:bg-[#166fe5] text-white font-black h-9 rounded-xl text-[9px] uppercase tracking-wider transition-all active:scale-[0.97] flex items-center justify-center gap-1.5 cursor-pointer mt-4 font-mono"
          >
            Mit Facebook anmelden
          </button>
        </div>

      </div>

    </div>
  );
}
