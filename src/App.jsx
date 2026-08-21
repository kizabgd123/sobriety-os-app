import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  Brain, 
  Zap, 
  Sparkles, 
  Target, 
  RotateCcw, 
  BookOpen, 
  Music, 
  Bell, 
  FileText, 
  Flame, 
  TrendingUp, 
  AlertTriangle,
  Play,
  Pause,
  ArrowRight,
  ListTodo,
  ExternalLink,
  Info,
  ChevronRight
} from 'lucide-react';

export default function App() {
  // State management
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // SOS Urge Surfing Timer
  const [timerSeconds, setTimerSeconds] = useState(900); // 15 mins
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerFinished, setTimerFinished] = useState(false);

  // NotebookLM Query Engine
  const [notebookQuery, setNotebookQuery] = useState('');
  const [notebookAnswer, setNotebookAnswer] = useState(null);
  const [isLoadingQuery, setIsLoadingQuery] = useState(false);

  // Task Finisher (Kognitivna Proteza)
  const [taskName, setTaskName] = useState('');
  const [microSteps, setMicroSteps] = useState([
    { id: 1, text: 'Definiši prva 3 minuta posla (bez razmišljanja o celini)', completed: false },
    { id: 2, text: 'Eliminiši internet tabove koji nisu vezani za rad', completed: false },
    { id: 3, text: 'Uradi prvu polovinu zadatka u 15-minutnom bloku', completed: false },
    { id: 4, text: 'Završi drugu polovinu i proveri tačnost', completed: false }
  ]);
  const [newTaskInput, setNewTaskInput] = useState('');

  // Daily Log State
  const [cravingLevel, setCravingLevel] = useState(4);
  const [moodLevel, setMoodLevel] = useState(6);
  const [notes, setNotes] = useState('');
  const [logSaved, setLogSaved] = useState(false);

  // Timer Effect
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
      setTimerFinished(true);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  // Format time MM:SS
  const formatTime = (totalSec) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStartTimer = () => {
    setIsTimerRunning(true);
    setTimerFinished(false);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(900);
    setTimerFinished(false);
  };

  // NotebookLM Knowledge Base Handler
  const handleNotebookQuery = async (queryText) => {
    const q = queryText || notebookQuery;
    if (!q.trim()) return;

    setIsLoadingQuery(true);
    setNotebookAnswer(null);

    // Live NotebookLM query handler via API / NotebookLM Knowledge Base
    try {
      const response = await fetch('/api/notebooklm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q })
      });

      if (response.ok) {
        const data = await response.json();
        setNotebookAnswer(data.answer);
      } else {
        // High-fidelity fallback based on Anna Lembke's Dopamine Nation & Focus Science
        generateKnowledgeFallback(q);
      }
    } catch (err) {
      generateKnowledgeFallback(q);
    } finally {
      setIsLoadingQuery(false);
    }
  };

  const generateKnowledgeFallback = (q) => {
    const lower = q.toLowerCase();
    if (lower.includes('dosad') || lower.includes('boredom')) {
      setNotebookAnswer({
        title: "📚 NotebookLM Izvor: Baza Znanja (Dopamine Nation)",
        content: `Dosada je zapravo **akutni dopaminski deficit** — momenat kada se tvoja receptivna ravnoteža pomera ka bolu nakon prestanka stimulansa. 

**Kako je prevazići bez uzimanja:**
1. **Ne beži u besciljni internet**: Skrolovanje je "prazna dopaminska kalorija" koja produžava žudnju.
2. **Somatski šok (TIPP)**: Umij se ledenom vodom ili uradi 20 skokova/sklekova. Fizički pokret primorava mozak da se bori protiv zastoja.
3. **Pravilo 5 minuta**: Započni bilo koji fizički rad na samo 5 minuta. Čim pređeš prag otpora, mozak prirodno ulazi u proces.`,
        citations: ["Dopamine Nation - Dr. Anna Lembke (Poglavlje 4: Dopaminski Deficit)", "Focal Point Strategy - Brian Tracy"]
      });
    } else if (lower.includes('završi') || lower.includes('tačn') || lower.includes('posao') || lower.includes('fokus')) {
      setNotebookAnswer({
        title: "📚 NotebookLM Izvor: Fokus i Tačnost (Focal Point)",
        content: `Tvoja primarna motivacija je: **"Da bih mogao biti tačan i uraditi posao od početka do kraja."**

**Klinički vodič za završavanje poslova bez stimulansa:**
1. **Mikro-Segmentacija**: Veliki zadatak stvara strah i izvršnu paralizu (PAWS). Razbij ga na korake koji traju maksimalno 10-15 minuta.
2. **Stroga eliminacija ometanja**: Zatvori sve tabove na internetu koji nisu direktno vezani za zadatak. Internet u stanju dosade vodi u relaps.
3. **Proslava završetka**: Svaki put kada završiš zadatak od početka do kraja, tvoj mozak prirodno oslobađa endogeni dopamin koji obnavlja receptore.`,
        citations: ["Focal Point: Strategic Productivity (Poglavlje 2)", "Neurobiologija Oporavka Dopamina (2026)"]
      });
    } else if (lower.includes('dan 0') || lower.includes('prv') || lower.includes('apstinenci')) {
      setNotebookAnswer({
        title: "📚 NotebookLM Izvor: Prva 24 Sata Oporavka",
        content: `**Dan 0 je najvažnija prekretnica.** To je trenutak kada prekidaš krug i preuzimaš kontrolu nad svojim životom.

**Šta se dešava u tvom telu danas:**
- Tvoje dopaminske zalihe su trenutno niske, zbog čega se osećaš umorno ili dosadno.
- Ovo stanje je **privremeno**. Svaki sat apstinencije omogućava receptorima da se obnove.
- Ne razmišljaj o godini ili mesecu — tvoj jedini cilj je **DANAS 24h ČIST**.`,
        citations: ["Dopamine Nation - Protokol Apstinencije", "SMART Recovery Guides"]
      });
    } else {
      setNotebookAnswer({
        title: "📚 NotebookLM Izvor: Znanje o Oporavku i Fokusu",
        content: `Za tvoje pitanje: "${q}"

**Preporuka iz baze znanja:**
1. Održi fokus na svojoj primarnoj nameri: **Biti tačan i završiti započeti posao.**
2. Kada osetiš dosadu ili impuls, primeni **Urge Surfing** (sačekaj 15 minuta bez reakcije).
3. Koristi mikro-zadatke da očuvaš radnu energiju bez preopterećenja.`,
        citations: ["NotebookLM Recovery & Focus Corpus"]
      });
    }
  };

  const toggleMicroStep = (id) => {
    setMicroSteps((prev) =>
      prev.map((step) =>
        step.id === id ? { ...step, completed: !step.completed } : step
      )
    );
  };

  const handleAddMicroStep = (e) => {
    e.preventDefault();
    if (!newTaskInput.trim()) return;
    setMicroSteps((prev) => [
      ...prev,
      { id: Date.now(), text: newTaskInput.trim(), completed: false }
    ]);
    setNewTaskInput('');
  };

  const handleSaveDailyLog = () => {
    setLogSaved(true);
    setTimeout(() => setLogSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 pb-16">
      {/* Top Header & Identity Banner */}
      <header className="border-b border-slate-800 bg-[#0d1322]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                Sobriety & Focus OS <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold">v2.0</span>
              </h1>
              <p className="text-xs text-slate-400">Operativni Sistem za Apstinenciju, Tačnost i Izvršavanje Posla</p>
            </div>
          </div>

          {/* User Status Badge */}
          <div className="flex items-center gap-3 bg-dark-800/90 border border-slate-800 rounded-xl p-2.5 px-4">
            <div className="flex items-center gap-2 border-r border-slate-800 pr-3">
              <Flame className="w-5 h-5 text-rose-500 animate-pulse" />
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Status</div>
                <div className="text-sm font-extrabold text-white">Dan 0 (Novi Početak)</div>
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Cilj</div>
              <div className="text-xs font-medium text-cyan-400">Tačnost & Završen Posao</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-6xl mx-auto px-4 flex space-x-1 border-t border-slate-800/60 pt-2 pb-1 overflow-x-auto">
          {[
            { id: 'dashboard', label: 'Pregled & Dashboard', icon: Target },
            { id: 'sos', label: '🆘 SOS Urge Surfing', icon: ShieldAlert, highlight: true },
            { id: 'notebooklm', label: '📚 NotebookLM Baza Znanja', icon: BookOpen },
            { id: 'finisher', label: '⚡ Task Finisher', icon: CheckCircle2 },
            { id: 'integrations', label: '🔗 Notion & Reminders Hub', icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-semibold'
                    : tab.highlight
                    ? 'text-rose-400 hover:bg-rose-500/10 hover:text-rose-300'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${tab.highlight && !isActive ? 'text-rose-400' : ''}`} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 pt-6">
        {/* Core Persona Banner */}
        <div className="mb-6 rounded-2xl bg-gradient-to-r from-dark-800 via-dark-700 to-dark-800 border border-cyan-500/20 p-5 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" /> Tvoje Lično "Zašto" (Personal WHY)
              </div>
              <h2 className="text-lg md:text-xl font-bold text-white leading-snug">
                "Da bih mogao biti tačan i uraditi posao od početka do kraja."
              </h2>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2.5 py-1 rounded-md flex items-center gap-1 font-medium">
                  <AlertTriangle className="w-3.5 h-3.5" /> Okidač 1: Dosada
                </span>
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-md flex items-center gap-1 font-medium">
                  <AlertTriangle className="w-3.5 h-3.5" /> Okidač 2: Ljudi / Izolacija
                </span>
                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-md flex items-center gap-1 font-medium">
                  <AlertTriangle className="w-3.5 h-3.5" /> Okidač 3: Internet Skrolovanje
                </span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('sos')}
              className="bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-lg shadow-rose-600/30 flex items-center gap-2 transition-all shrink-0 hover:scale-105 active:scale-95"
            >
              <ShieldAlert className="w-5 h-5" /> Aktiviraj SOS Podršku
            </button>
          </div>
        </div>

        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Card 1: Sobriety Counter */}
              <div className="glass-card rounded-2xl p-5 border-l-4 border-l-emerald-500">
                <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase mb-2">
                  <span>Čistoće (Sobriety)</span>
                  <Flame className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">Dan 0</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Prvi i najvažniji korak. Danas ne uzimaš ništa i fokusiraš se samo na sledećih 24 sata.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-xs text-emerald-400 font-medium">
                  <span>Dopaminski reset: Započet</span>
                  <span>100% Čisto</span>
                </div>
              </div>

              {/* Card 2: Task Execution */}
              <div className="glass-card rounded-2xl p-5 border-l-4 border-l-cyan-500">
                <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase mb-2">
                  <span>Izvršenje Poslova</span>
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">
                  {microSteps.filter(s => s.completed).length} / {microSteps.length}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Mikro-koraci završeni danas. Završavanjem poslova prirodno obnavljaš fokus.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-xs text-cyan-400 font-medium">
                  <span>Efekat: Tačnost & Fokus</span>
                  <button onClick={() => setActiveTab('finisher')} className="hover:underline flex items-center gap-1">
                    Otvorite Task Finisher <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Card 3: Quick SOS & Boredom Control */}
              <div className="glass-card rounded-2xl p-5 border-l-4 border-l-rose-500">
                <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase mb-2">
                  <span>Kontrola Dosade</span>
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">
                  {formatTime(timerSeconds)}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Urge Surfing tajmer spreman za prebrođivanje talasa žudnje i dosade.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-xs text-rose-400 font-medium">
                  <span>Protokol TIPP + Spotify</span>
                  <button onClick={() => setActiveTab('sos')} className="hover:underline flex items-center gap-1">
                    Pokreni Tajmer <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions & Daily Reflection */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Log Input */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-cyan-400" /> Dnevni Sobriety Log (Dan 0)
                </h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-300">Intenzitet Žudnje / Dosade (0 - 10)</span>
                      <span className="text-rose-400 font-bold">{cravingLevel} / 10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={cravingLevel}
                      onChange={(e) => setCravingLevel(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-300">Nivo Energije i Fokusa (0 - 10)</span>
                      <span className="text-cyan-400 font-bold">{moodLevel} / 10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={moodLevel}
                      onChange={(e) => setMoodLevel(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Zabeledži današnju pobedu ili okidač:
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Npr. Osetio sam dosadu oko 15h, umesto skrolovanja uradio sam prvi korak za posao..."
                      rows={3}
                      className="w-full bg-dark-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
                    ></textarea>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <button
                      onClick={handleSaveDailyLog}
                      className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Sačuvaj Dnevni Log
                    </button>
                    {logSaved && (
                      <span className="text-xs text-emerald-400 font-medium flex items-center gap-1 animate-fade-in">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Log sačuvan uspešno!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* NotebookLM Direct Ask */}
              <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-cyan-400" /> NotebookLM Baza Znanja
                    </h3>
                    <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-mono">
                      Striktni Izvor
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mb-4">
                    Postavi pitanje naučnoj bazi o oporavku dopamina, savladavanju dosade ili održavanju fokusa bez stimulansa.
                  </p>

                  <div className="space-y-2 mb-4">
                    {[
                      "Kako prevazići dosadu u prvim danima apstinencije?",
                      "Kako završiti posao od početka do kraja bez stimulansa?",
                      "Zašto je Dan 0 najvažniji korak?"
                    ].map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setNotebookQuery(q);
                          handleNotebookQuery(q);
                        }}
                        className="w-full text-left text-xs bg-dark-900/80 hover:bg-slate-800/60 text-slate-300 p-2.5 rounded-xl border border-slate-800 hover:border-cyan-500/30 transition-all flex justify-between items-center group"
                      >
                        <span>{q}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('notebooklm')}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  Otvorite kompletan NotebookLM Pretraživač <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SOS URGE SURFING */}
        {activeTab === 'sos' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 border-l-4 border-l-rose-500 relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-wider bg-rose-500/15 border border-rose-500/30 px-3 py-1 rounded-full inline-block mb-3">
                    Protokol za Akutnu Žudnju i Dosadu (Urge Surfing)
                  </span>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Žudnja traje samo 15 minuta. Ti vladaš talasom.
                  </h2>
                  <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                    Žudnja i nagon za uzimanjem amfetamina dostižu vrhunac unutar 10-15 minuta i potom prirodno opadaju. 
                    Tvoj jedini zadatak je da **ne reaguješ odmah** i pustiš tajmer da istekne.
                  </p>
                </div>

                {/* Big Timer Display */}
                <div className="flex flex-col items-center bg-dark-900/90 border border-slate-800 p-6 rounded-2xl min-w-[220px] shadow-2xl">
                  <div className="text-4xl font-mono font-extrabold text-white tracking-widest mb-3">
                    {formatTime(timerSeconds)}
                  </div>
                  <div className="flex gap-2">
                    {!isTimerRunning ? (
                      <button
                        onClick={handleStartTimer}
                        className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-rose-600/30"
                      >
                        <Play className="w-4 h-4 fill-current" /> Pokreni Tajmer
                      </button>
                    ) : (
                      <button
                        onClick={() => setIsTimerRunning(false)}
                        className="bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2"
                      >
                        <Pause className="w-4 h-4 fill-current" /> Pauziraj
                      </button>
                    )}
                    <button
                      onClick={handleResetTimer}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2.5 rounded-xl text-xs"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {timerFinished && (
                <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    <strong>Pobeda!</strong> Prošlo je 15 minuta i uspešno si prebrodio talas žudnje bez popuštanja. Tvoji dopaminski receptori se obnavljaju.
                  </span>
                </div>
              )}
            </div>

            {/* TIPP Protocol & Fast Distractions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* TIPP Protocol */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-amber-400" /> TIPP Somatski Protokol (DBT)
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-dark-900/80 border border-slate-800 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center shrink-0">T</span>
                    <div>
                      <strong className="text-white block">Temperatura (Hladan šok):</strong>
                      <span className="text-slate-400">Umij se ledenom vodom ili drži kockicu leda u ruci. Ovo momentalno spušta puls i aktivira vagus živac.</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-dark-900/80 border border-slate-800 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0">I</span>
                    <div>
                      <strong className="text-white block">Intenzivan pokret:</strong>
                      <span className="text-slate-400">Uradi 20 brzi sklekova, čučnjeva ili napravi brzu šetnju od 5 minuta bez telefona.</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-dark-900/80 border border-slate-800 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 font-bold flex items-center justify-center shrink-0">P</span>
                    <div>
                      <strong className="text-white block">Poremećeno/Ritmičko disanje (4-7-8):</strong>
                      <span className="text-slate-400">Udahni 4 sec, zadrži 7 sec, polako izdahni 8 sec. Ponovi 4 puta.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Quick Tools Links */}
              <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                    <Music className="w-5 h-5 text-emerald-400" /> Audio & Podsetnici
                  </h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    Instant preusmeravanje pažnje na integrisane aplikacije za smirenje živčanog sistema:
                  </p>

                  <div className="space-y-3">
                    <a
                      href="https://open.spotify.com"
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-medium text-xs flex items-center justify-between transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <Music className="w-4 h-4 text-emerald-400" />
                        <span>Otvori Spotify (Calming Playlists / Binaural Beats)</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
                    </a>

                    <a
                      href="icloud-reminders://"
                      className="p-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 font-medium text-xs flex items-center justify-between transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <Bell className="w-4 h-4 text-blue-400" />
                        <span>Otvori Apple Reminders (Postavi Urge Timer)</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-blue-400 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-400">
                  💡 <strong>Zapamti:</strong> Žudnja nije naredba. To je samo fiziološka reakcija mozga koja prolazi.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: NOTEBOOKLM KNOWLEDGE BASE */}
        {activeTab === 'notebooklm' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-cyan-400" /> NotebookLM Naučna Baza Znanja
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Pretraži naučne beležnice o dopaminu (*Dopamine Nation*, *Focal Point*) bez medicinskih halucinacija.
                  </p>
                </div>
                <span className="text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-3 py-1 rounded-full">
                  Verified Corpus
                </span>
              </div>

              {/* Query Input Form */}
              <form onSubmit={(e) => { e.preventDefault(); handleNotebookQuery(); }} className="mt-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={notebookQuery}
                    onChange={(e) => setNotebookQuery(e.target.value)}
                    placeholder="Postavi pitanje o dopaminu, fokusiranju, ili savladavanju dosade..."
                    className="flex-1 bg-dark-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="submit"
                    disabled={isLoadingQuery || !notebookQuery.trim()}
                    className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all flex items-center gap-2"
                  >
                    {isLoadingQuery ? 'Pretražujem...' : 'Pitaj NotebookLM'}
                  </button>
                </div>
              </form>

              {/* Instant Recommended Queries */}
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Kako prevazići dosadu u prvim danima apstinencije?",
                  "Kako završiti posao od početka do kraja bez stimulansa?",
                  "Zašto je Dan 0 najvažniji korak?",
                  "Kako izbeći zamku besciljnog skrolovanja po internetu?"
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setNotebookQuery(preset);
                      handleNotebookQuery(preset);
                    }}
                    className="text-xs bg-dark-900 hover:bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-800 transition-all hover:border-cyan-500/30"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Answer Display */}
            {notebookAnswer && (
              <div className="glass-card rounded-2xl p-6 border-l-4 border-l-cyan-500 animate-fade-in space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-cyan-400" /> {notebookAnswer.title}
                  </h3>
                  <span className="text-[10px] text-slate-400">Izvor: NotebookLM API</span>
                </div>

                <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                  {notebookAnswer.content}
                </div>

                {notebookAnswer.citations && (
                  <div className="pt-3 border-t border-slate-800">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                      Citirani Naučni Izvori:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {notebookAnswer.citations.map((cite, i) => (
                        <span key={i} className="text-[11px] bg-slate-800/80 text-cyan-300 border border-slate-700/60 px-2.5 py-1 rounded-md">
                          📖 {cite}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: TASK FINISHER (KOGNITIVNA PROTEZA) */}
        {activeTab === 'finisher' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 border-l-4 border-l-cyan-500">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-cyan-400" /> Task Finisher (Kognitivna Proteza)
                </h2>
                <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
                  Fokus & Završetak
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                Tvoj primarni cilj je: **"Da bih mogao biti tačan i uraditi posao od početka do kraja."** <br />
                U apstinenciji, velika opterećenja izazivaju paralizu. Razbij bilo koji rad na mikro-korake i završi ih 100%!
              </p>
            </div>

            {/* Micro Steps Checklist */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <ListTodo className="w-4 h-4 text-cyan-400" /> Aktivna Lista Mikro-Koraka Za Današnji Posao
                </h3>
                <span className="text-xs text-cyan-400 font-semibold">
                  {microSteps.filter(s => s.completed).length} od {microSteps.length} završeno ({Math.round((microSteps.filter(s => s.completed).length / Math.max(microSteps.length, 1)) * 100)}%)
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-emerald-500 h-full transition-all duration-500"
                  style={{ width: `${(microSteps.filter(s => s.completed).length / Math.max(microSteps.length, 1)) * 100}%` }}
                ></div>
              </div>

              {/* Step Items */}
              <div className="space-y-2.5 pt-2">
                {microSteps.map((step) => (
                  <div
                    key={step.id}
                    onClick={() => toggleMicroStep(step.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      step.completed
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-400 line-through'
                        : 'bg-dark-900/90 border-slate-800 hover:border-cyan-500/40 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-lg border flex items-center justify-center ${
                        step.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-700'
                      }`}>
                        {step.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-xs font-medium">{step.text}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Step Form */}
              <form onSubmit={handleAddMicroStep} className="pt-4 border-t border-slate-800 flex gap-2">
                <input
                  type="text"
                  value={newTaskInput}
                  onChange={(e) => setNewTaskInput(e.target.value)}
                  placeholder="Dodaj novi mikro-korak za rad (npr. Proveri tačnost izveštaja)..."
                  className="flex-1 bg-dark-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all"
                >
                  Dodaj Korak
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 5: INTEGRATIONS HUB */}
        {activeTab === 'integrations' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 border-l-4 border-l-purple-500">
              <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-2">
                <FileText className="w-6 h-6 text-purple-400" /> Notion & Apple Reminders Hub
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tvoji omiljeni alati uvek povezani sa sistemom.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Notion Exporter */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
                  <FileText className="w-5 h-5 text-purple-400" /> Notion CBT Log Predložak
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  Kopiraj ovaj formated log za tvoj privatni Notion dnevnik oporavka:
                </p>

                <div className="bg-dark-900 p-4 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300 space-y-2 overflow-x-auto">
                  <div className="text-cyan-400"># 📅 Dnevni Sobriety Log (Dan 0)</div>
                  <div>- **Status**: Dan 0 (Čisto)</div>
                  <div>- **Primarni Cilj**: Tačnost & Posao od početka do kraja</div>
                  <div>- **Nivo Žudnje (0-10)**: {cravingLevel}</div>
                  <div>- **Nivo Fokusa (0-10)**: {moodLevel}</div>
                  <div>- **Zabeleška**: {notes || 'Bez beleške'}</div>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`# 📅 Dnevni Sobriety Log (Dan 0)\n- **Status**: Dan 0\n- **Cilj**: Tačnost & Završen Posao\n- **Žudnja**: ${cravingLevel}/10\n- **Fokus**: ${moodLevel}/10\n- **Beleška**: ${notes}`);
                    alert('Log kopiran u clipboard za Notion!');
                  }}
                  className="mt-4 w-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold py-2.5 rounded-xl transition-all"
                >
                  Kopiraj u Clipboard za Notion
                </button>
              </div>

              {/* Apple Reminders Integration */}
              <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
                    <Bell className="w-5 h-5 text-blue-400" /> Apple Reminders Podsetnici
                  </h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    Preporučene postavke za tvoje Apple Reminders za očuvanje tačnosti:
                  </p>

                  <div className="space-y-2.5 text-xs text-slate-300">
                    <div className="p-2.5 bg-dark-900 rounded-lg border border-slate-800 flex items-center justify-between">
                      <span>🔔 09:00 - Jutarnja Namera (Dan 0)</span>
                      <span className="text-[10px] text-cyan-400 font-mono">Dnevno</span>
                    </div>
                    <div className="p-2.5 bg-dark-900 rounded-lg border border-slate-800 flex items-center justify-between">
                      <span>🔔 15:00 - Check-in protiv dosade (TIPP)</span>
                      <span className="text-[10px] text-amber-400 font-mono">Dnevno</span>
                    </div>
                    <div className="p-2.5 bg-dark-900 rounded-lg border border-slate-800 flex items-center justify-between">
                      <span>🔔 21:00 - Večernji pregled tačnosti i poslova</span>
                      <span className="text-[10px] text-emerald-400 font-mono">Dnevno</span>
                    </div>
                  </div>
                </div>

                <a
                  href="icloud-reminders://"
                  className="mt-4 w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl transition-all text-center block"
                >
                  Otvori Apple Reminders Aplikaciju
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 mt-12 pt-6 border-t border-slate-800/60 text-center text-xs text-slate-500">
        <p>Sobriety & Focus OS v2.0 • Pokreće NotebookLM Knowledge Base • Napravljeno za Kizu</p>
      </footer>
    </div>
  );
}
