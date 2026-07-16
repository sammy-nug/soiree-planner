import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  Users, 
  GlassWater, 
  Plus, 
  Trash2, 
  Check, 
  X,
  Edit3, 
  Save, 
  Copy,
  Info,
  ChevronRight,
  Heart,
  Moon,
  Sun,
  UserCheck,
  UserX,
  UserCheck2,
  Settings,
  MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Guest, Drink, SoireeConfig } from "./types";

// Dynamic calculation of default opening date (2 days from now at 7:30 PM)
const getInitialOpeningDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  d.setHours(19, 30, 0, 0);
  return d.toISOString().substring(0, 16); // "YYYY-MM-DDTHH:mm"
};

const DEFAULT_SOIREE_CONFIG: SoireeConfig = {
  hostName: "Juliet & Marcus",
  soireeName: "The Midsummer Solstice Soirée",
  openingNightDate: getInitialOpeningDate(),
  goldenHourTime: "19:42" // 7:42 PM
};

const DEFAULT_DRINKS: Drink[] = [
  {
    night: 1,
    name: "Lavender Solstice Collins",
    description: "A crisp, violet-hued celebration of midsummer nights, blending wild lavender, sparkling botanical tonic, and fresh lemon under the fading summer sun.",
    ingredients: [
      "2 oz Botanical Gin (or alcohol-free botanical spirit)",
      "1 oz Fresh Lemon Juice",
      "0.75 oz Lavender Simple Syrup",
      "Elderflower Tonic Water",
      "Sprig of Fresh Lavender & Lemon Wheel for garnish"
    ],
    instructions: "Shake gin, lemon juice, and lavender syrup with ice. Strain into a tall glass filled with fresh ice. Top with elderflower tonic, and garnish with a lavender sprig."
  },
  {
    night: 2,
    name: "Sunset Blood Orange Spritz",
    description: "A glowing amber tribute to the twilight sky. Bubbly, bittersweet, and infused with blood orange, fresh rosemary, and dry sparkling prosecco.",
    ingredients: [
      "3 oz Sparkling Prosecco",
      "2 oz Aperol or botanical bitter",
      "1 oz Fresh Blood Orange Juice",
      "Splash of Soda Water",
      "Fresh sprig of rosemary & blood orange wheel"
    ],
    instructions: "Fill a large wine glass with ice. Add Aperol and blood orange juice. Pour in prosecco and soda. Stir gently, garnish with bruised rosemary to release aromatic oils."
  },
  {
    night: 3,
    name: "Honeyed Fig & Bourbon Sour",
    description: "A rich, sophisticated nightcap for the final soirée evening. Smooth warm honeyed fig syrup with cardamon warmth and fresh velvet foam.",
    ingredients: [
      "2 oz Kentucky Bourbon Whiskey",
      "0.75 oz Homemade Fig & Cardamom Syrup",
      "0.75 oz Freshly Squeezed Lemon Juice",
      "1 Egg white (or aquafaba for velvet foam)",
      "Dehydrated fig slice for garnish"
    ],
    instructions: "Dry shake all ingredients without ice to emulsify. Add ice and shake vigorously. Fine-strain into a chilled coupe glass. Garnish with a dehydrated fig."
  }
];

const DEFAULT_GUESTS: Guest[] = [
  { id: "1", name: "Sophia Martinez", status: "Attending", plusOne: true, plusOneName: "Mateo" },
  { id: "2", name: "Julian Carter", status: "Pending", plusOne: false },
  { id: "3", name: "Clara Chen", status: "Attending", plusOne: false },
  { id: "4", name: "Marcus Vance", status: "Declined", plusOne: false },
  { id: "5", name: "Elena Rostov", status: "Attending", plusOne: true, plusOneName: "Dimitri" },
  { id: "6", name: "Oliver Higgins", status: "Pending", plusOne: true, plusOneName: "Sarah" }
];

// String Lights decorative component
function StringLights() {
  return (
    <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden pointer-events-none flex justify-between px-4 sm:px-12 items-start z-10 select-none">
      <div className="absolute top-1 left-0 right-0 h-[1px] bg-amber-900/30" />
      {[...Array(15)].map((_, i) => (
        <div key={i} className="flex flex-col items-center animate-sway" style={{ animationDelay: `${i * 0.35}s` }}>
          <div className="w-[1px] h-4 sm:h-6 bg-zinc-800" />
          <div 
            className="w-3.5 h-3.5 rounded-full bg-amber-400 animate-glow-bulb shadow-[0_0_12px_#fbbf24] transition-all duration-500" 
            style={{ animationDelay: `${i * 0.2}s` }} 
          />
        </div>
      ))}
    </div>
  );
}

export default function App() {
  // Load State from LocalStorage
  const [config, setConfig] = useState<SoireeConfig>(() => {
    const saved = localStorage.getItem("soiree_config");
    return saved ? JSON.parse(saved) : DEFAULT_SOIREE_CONFIG;
  });

  const [guests, setGuests] = useState<Guest[]>(() => {
    const saved = localStorage.getItem("soiree_guests");
    return saved ? JSON.parse(saved) : DEFAULT_GUESTS;
  });

  const [drinks, setDrinks] = useState<Drink[]>(() => {
    const saved = localStorage.getItem("soiree_drinks");
    return saved ? JSON.parse(saved) : DEFAULT_DRINKS;
  });

  // Local storage synchronization
  useEffect(() => {
    localStorage.setItem("soiree_config", JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem("soiree_guests", JSON.stringify(guests));
  }, [guests]);

  useEffect(() => {
    localStorage.setItem("soiree_drinks", JSON.stringify(drinks));
  }, [drinks]);

  // Countdown timer calculations
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: false });
  
  useEffect(() => {
    const calculateCountdown = () => {
      const targetDate = new Date(config.openingNightDate).getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isOver: false });
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, [config.openingNightDate]);

  // Active Drink Night tab
  const [activeDrinkNight, setActiveDrinkNight] = useState<number>(1);
  
  // Gemini AI Suggestion States
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [vibeTheme, setVibeTheme] = useState<string>("Herbal & Floral");
  const [drinkPref, setDrinkPref] = useState<string>("");
  const [showAiSuggest, setShowAiSuggest] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Drink manual editing states
  const [isEditingDrink, setIsEditingDrink] = useState<boolean>(false);
  const [editDrinkName, setEditDrinkName] = useState("");
  const [editDrinkDesc, setEditDrinkDesc] = useState("");
  const [editDrinkIngredients, setEditDrinkIngredients] = useState("");
  const [editDrinkInstructions, setEditDrinkInstructions] = useState("");

  // Guest manager UI states
  const [newGuestName, setNewGuestName] = useState("");
  const [newGuestStatus, setNewGuestStatus] = useState<'Attending' | 'Pending' | 'Declined'>("Attending");
  const [newGuestPlusOne, setNewGuestPlusOne] = useState(false);
  const [newGuestPlusOneName, setNewGuestPlusOneName] = useState("");
  const [guestFilter, setGuestFilter] = useState<'All' | 'Attending' | 'Pending' | 'Declined'>("All");
  const [guestSearch, setGuestSearch] = useState("");

  // Guest Public RSVP states
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpStatus, setRsvpStatus] = useState<'Attending' | 'Declined'>("Attending");
  const [rsvpPlusOne, setRsvpPlusOne] = useState(false);
  const [rsvpPlusOneName, setRsvpPlusOneName] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [rsvpError, setRsvpError] = useState("");

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) {
      setRsvpError("Please enter your name to RSVP.");
      return;
    }

    setRsvpError("");
    
    const newGuest: Guest = {
      id: Date.now().toString(),
      name: rsvpName.trim(),
      status: rsvpStatus,
      plusOne: rsvpStatus === "Attending" ? rsvpPlusOne : false,
      plusOneName: (rsvpStatus === "Attending" && rsvpPlusOne) ? rsvpPlusOneName.trim() || "Guest" : undefined
    };

    setGuests(prev => [newGuest, ...prev]);
    setRsvpSubmitted(true);
  };

  const handleResetRsvpForm = () => {
    setRsvpName("");
    setRsvpStatus("Attending");
    setRsvpPlusOne(false);
    setRsvpPlusOneName("");
    setRsvpSubmitted(false);
  };

  // Settings UI edit toggle
  const [showSettings, setShowSettings] = useState(false);

  // Invitation / Welcome Toast generator states
  const [toastLoading, setToastLoading] = useState(false);
  const [generatedToast, setGeneratedToast] = useState<string>("");
  const [toastVibe, setToastVibe] = useState("");
  const [toastCopied, setToastCopied] = useState(false);

  // Pre-fill fields when entering Drink edit mode
  const handleStartEditDrink = (drink: Drink) => {
    setEditDrinkName(drink.name);
    setEditDrinkDesc(drink.description);
    setEditDrinkIngredients(drink.ingredients.join("\n"));
    setEditDrinkInstructions(drink.instructions);
    setIsEditingDrink(true);
  };

  // Save manual drink changes
  const handleSaveDrink = () => {
    setDrinks(prev => prev.map(d => {
      if (d.night === activeDrinkNight) {
        return {
          ...d,
          name: editDrinkName,
          description: editDrinkDesc,
          ingredients: editDrinkIngredients.split("\n").filter(i => i.trim() !== ""),
          instructions: editDrinkInstructions
        };
      }
      return d;
    }));
    setIsEditingDrink(false);
  };

  // Call server API for Gemini Drink suggestions
  const handleSuggestDrinkWithGemini = async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch("/api/gemini/suggest-drink", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nightNumber: activeDrinkNight,
          theme: vibeTheme,
          preferences: drinkPref || "incorporate fresh summer botanicals"
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to fetch signature drink suggestion.");
      }

      const generatedDrink = await response.json();
      
      // Update the active night's drink
      setDrinks(prev => prev.map(d => {
        if (d.night === activeDrinkNight) {
          return {
            ...d,
            name: generatedDrink.name,
            description: generatedDrink.description,
            ingredients: generatedDrink.ingredients,
            instructions: generatedDrink.instructions
          };
        }
        return d;
      }));

      setShowAiSuggest(false);
      setDrinkPref("");
    } catch (err: any) {
      setAiError(err.message || "An unexpected error occurred. Please ensure your Gemini API key is active.");
    } finally {
      setAiLoading(false);
    }
  };

  // Call server API to generate custom Welcome toast
  const handleGenerateToast = async () => {
    setToastLoading(true);
    setGeneratedToast("");
    try {
      const response = await fetch("/api/gemini/generate-invitation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hostName: config.hostName,
          guests: guests,
          drinks: drinks,
          customizedNote: toastVibe || "warm midsummer twilight under string lights"
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate toast.");
      }

      const result = await response.json();
      setGeneratedToast(result.text);
    } catch (err: any) {
      setGeneratedToast(`Failed to compose invitation: ${err.message}. Please configure process.env.GEMINI_API_KEY in Secrets if not yet present.`);
    } finally {
      setToastLoading(false);
    }
  };

  // Copy toast to clipboard
  const handleCopyToast = () => {
    navigator.clipboard.writeText(generatedToast);
    setToastCopied(true);
    setTimeout(() => setToastCopied(false), 2000);
  };

  // Guest list controls
  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;

    const newGuest: Guest = {
      id: Date.now().toString(),
      name: newGuestName.trim(),
      status: newGuestStatus,
      plusOne: newGuestPlusOne,
      plusOneName: newGuestPlusOne ? newGuestPlusOneName.trim() || "Guest" : undefined
    };

    setGuests(prev => [newGuest, ...prev]);
    setNewGuestName("");
    setNewGuestPlusOne(false);
    setNewGuestPlusOneName("");
  };

  const handleDeleteGuest = (id: string) => {
    setGuests(prev => prev.filter(g => g.id !== id));
  };

  const handleTogglePlusOne = (id: string) => {
    setGuests(prev => prev.map(g => {
      if (g.id === id) {
        const active = !g.plusOne;
        return {
          ...g,
          plusOne: active,
          plusOneName: active ? "Guest" : undefined
        };
      }
      return g;
    }));
  };

  const handleUpdatePlusOneName = (id: string, name: string) => {
    setGuests(prev => prev.map(g => {
      if (g.id === id) {
        return { ...g, plusOneName: name };
      }
      return g;
    }));
  };

  const handleUpdateGuestStatus = (id: string, status: 'Attending' | 'Pending' | 'Declined') => {
    setGuests(prev => prev.map(g => {
      if (g.id === id) {
        return { ...g, status };
      }
      return g;
    }));
  };

  // Guest metrics
  const totalInvited = guests.length;
  const attendingGuests = guests.filter(g => g.status === "Attending");
  const attendingPlusOnes = attendingGuests.filter(g => g.plusOne).length;
  const totalHeadcount = attendingGuests.length + attendingPlusOnes;
  const pendingCount = guests.filter(g => g.status === "Pending").length;
  const declinedCount = guests.filter(g => g.status === "Declined").length;

  // Filtered guest list
  const filteredGuests = guests.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(guestSearch.toLowerCase()) || 
                          (g.plusOneName && g.plusOneName.toLowerCase().includes(guestSearch.toLowerCase()));
    const matchesFilter = guestFilter === "All" || g.status === guestFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div id="soiree_planner_app" className="bg-gradient-to-b from-indigo-950 via-purple-950 to-amber-950 min-h-screen text-amber-50/95 font-sans relative pb-16 overflow-x-hidden">
      
      {/* Visual String Lights hanging at top */}
      <StringLights />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 relative z-20">
        
        {/* Header Block */}
        <header className="text-center mb-10 max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/20 px-3 py-1.5 rounded-full text-xs text-amber-300 font-mono tracking-wider uppercase mb-3 animate-float"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Dusk Vibe Planner</span>
          </motion.div>
          
          <h1 id="planner_title" className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-200 to-amber-100 drop-shadow-[0_2px_10px_rgba(251,191,36,0.2)]">
            {config.soireeName}
          </h1>
          <p className="mt-3 text-lg text-orange-200/80 font-light italic">
            Hosted with love by {config.hostName}
          </p>
          
          <button 
            onClick={() => setShowSettings(!showSettings)} 
            className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg text-xs font-mono text-amber-300 transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Customize Event Info</span>
          </button>
        </header>

        {/* Settings Box */}
        <AnimatePresence>
          {showSettings && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="bg-indigo-950/45 border border-amber-500/20 rounded-2xl p-5 max-w-lg mx-auto backdrop-blur-md shadow-2xl">
                <div className="flex justify-between items-center mb-4 border-b border-indigo-900 pb-2">
                  <h3 className="font-serif text-lg font-medium text-amber-300 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-amber-400" />
                    Event Settings
                  </h3>
                  <button onClick={() => setShowSettings(false)} className="text-amber-200/50 hover:text-amber-200 cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-4 text-sm">
                  <div>
                    <label className="block text-amber-200/70 font-mono text-xs mb-1">Soirée Name</label>
                    <input 
                      type="text" 
                      value={config.soireeName}
                      onChange={(e) => setConfig({ ...config, soireeName: e.target.value })}
                      className="w-full bg-black/40 border border-indigo-800/80 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-amber-200/70 font-mono text-xs mb-1">Host Name(s)</label>
                      <input 
                        type="text" 
                        value={config.hostName}
                        onChange={(e) => setConfig({ ...config, hostName: e.target.value })}
                        className="w-full bg-black/40 border border-indigo-800/80 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-amber-200/70 font-mono text-xs mb-1">Golden Hour Time</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 19:42"
                        value={config.goldenHourTime}
                        onChange={(e) => setConfig({ ...config, goldenHourTime: e.target.value })}
                        className="w-full bg-black/40 border border-indigo-800/80 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-amber-200/70 font-mono text-xs mb-1">Opening Night Date & Time</label>
                    <input 
                      type="datetime-local" 
                      value={config.openingNightDate}
                      onChange={(e) => setConfig({ ...config, openingNightDate: e.target.value })}
                      className="w-full bg-black/40 border border-indigo-800/80 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Golden Hour Countdown Banner */}
        <section id="countdown_section" className="mb-10 text-center">
          <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/15 to-purple-500/10 border border-amber-500/20 rounded-3xl p-6 md:p-8 shadow-xl max-w-4xl mx-auto backdrop-blur-sm relative overflow-hidden">
            
            {/* Absolute Ambient Glow Backdrop */}
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            {!timeLeft.isOver ? (
              <div>
                <span className="font-mono text-xs text-amber-300 uppercase tracking-widest block mb-4">
                  Countdown to Golden Hour on Opening Night ({config.goldenHourTime})
                </span>
                
                <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto">
                  <div className="bg-black/30 border border-indigo-950 rounded-2xl p-2.5 sm:p-4">
                    <span className="block font-mono text-2xl sm:text-4xl md:text-5xl font-bold text-amber-300">
                      {String(timeLeft.days).padStart(2, '0')}
                    </span>
                    <span className="text-amber-200/50 text-[10px] sm:text-xs uppercase tracking-widest font-mono">Days</span>
                  </div>
                  
                  <div className="bg-black/30 border border-indigo-950 rounded-2xl p-2.5 sm:p-4">
                    <span className="block font-mono text-2xl sm:text-4xl md:text-5xl font-bold text-amber-300">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="text-amber-200/50 text-[10px] sm:text-xs uppercase tracking-widest font-mono">Hours</span>
                  </div>

                  <div className="bg-black/30 border border-indigo-950 rounded-2xl p-2.5 sm:p-4">
                    <span className="block font-mono text-2xl sm:text-4xl md:text-5xl font-bold text-amber-300">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-amber-200/50 text-[10px] sm:text-xs uppercase tracking-widest font-mono">Min</span>
                  </div>

                  <div className="bg-black/30 border border-indigo-950 rounded-2xl p-2.5 sm:p-4">
                    <span className="block font-mono text-2xl sm:text-4xl md:text-5xl font-bold text-amber-300">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-amber-200/50 text-[10px] sm:text-xs uppercase tracking-widest font-mono">Sec</span>
                  </div>
                </div>

                <p className="mt-4 text-xs text-orange-200/60 font-mono">
                  Opening Night: {new Date(config.openingNightDate).toLocaleString(undefined, { weekday: 'long', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            ) : (
              <div className="py-2">
                <span className="inline-block bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono text-xs uppercase px-3 py-1 rounded-full mb-3 tracking-widest animate-pulse">
                  Event Active
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-amber-200 font-semibold mb-2">
                  The Golden Hour has Arrived! ✨
                </h3>
                <p className="text-sm text-orange-200/75 max-w-md mx-auto">
                  String lights glow, music sways, and drinks pour. Let the soirée begin under the beautiful summer twilight!
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Main Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Area (Drinks & Invitation Tools) - 7 Columns */}
          <main className="lg:col-span-7 space-y-8">
            
            {/* Elegant RSVP Portal Card */}
            <section id="rsvp_portal_section" className="bg-gradient-to-br from-amber-500/10 via-purple-950/40 to-indigo-950/50 border border-amber-500/25 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-amber-400/10 p-3 rounded-2xl border border-amber-400/25 text-amber-300">
                  <Calendar className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-amber-200">
                    RSVP to the Soirée
                  </h2>
                  <p className="text-xs text-orange-200/60 font-mono mt-1">Join us for three magical nights under the twilight sky</p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!rsvpSubmitted ? (
                  <motion.form 
                    key="rsvp-form"
                    onSubmit={handleRsvpSubmit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-amber-200/70 mb-1.5">Your Full Name</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Clara Chen"
                          value={rsvpName}
                          onChange={(e) => setRsvpName(e.target.value)}
                          className="w-full bg-black/40 border border-indigo-900/80 rounded-xl px-4 py-3 text-amber-50 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs font-mono text-amber-200/70 mb-1.5">Are you attending?</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setRsvpStatus("Attending")}
                            className={`py-3 rounded-xl text-xs font-mono font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                              rsvpStatus === "Attending"
                                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.1)]"
                                : "bg-black/30 border-indigo-950 text-amber-200/40 hover:text-amber-200"
                            }`}
                          >
                            <UserCheck className="w-4 h-4" />
                            <span>Attending</span>
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => setRsvpStatus("Declined")}
                            className={`py-3 rounded-xl text-xs font-mono font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                              rsvpStatus === "Declined"
                                ? "bg-rose-500/20 border-rose-500/50 text-rose-300 shadow-[0_0_12px_rgba(244,63,94,0.1)]"
                                : "bg-black/30 border-indigo-950 text-amber-200/40 hover:text-amber-200"
                            }`}
                          >
                            <UserX className="w-4 h-4" />
                            <span>Regrets</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {rsvpStatus === "Attending" && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 pt-3 border-t border-indigo-950/60 overflow-hidden"
                      >
                        <label className="flex items-center gap-2.5 text-xs text-amber-200/80 cursor-pointer select-none">
                          <input 
                            type="checkbox"
                            checked={rsvpPlusOne}
                            onChange={(e) => setRsvpPlusOne(e.target.checked)}
                            className="rounded border-indigo-900 text-amber-500 bg-black/40 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                          />
                          <span className="flex items-center gap-1">
                            <Heart className={`w-3.5 h-3.5 text-rose-400 ${rsvpPlusOne ? 'fill-rose-400/20' : ''}`} />
                            I would like to bring a plus-one
                          </span>
                        </label>

                        {rsvpPlusOne && (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="grid grid-cols-1 gap-1.5"
                          >
                            <label className="block text-[10px] font-mono text-amber-200/60">Plus-One's Full Name</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Mateo"
                              value={rsvpPlusOneName}
                              onChange={(e) => setRsvpPlusOneName(e.target.value)}
                              className="w-full bg-black/40 border border-indigo-900/80 rounded-xl px-4 py-2.5 text-amber-50 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                            />
                          </motion.div>
                        )}
                      </motion.div>
                    )}

                    {rsvpError && (
                      <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-rose-200 text-xs flex gap-1.5 items-center">
                        <Info className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>{rsvpError}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-serif font-semibold text-sm rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_4px_20px_rgba(245,158,11,0.2)] hover:shadow-[0_4px_25px_rgba(245,158,11,0.35)]"
                      >
                        <Sparkles className="w-4 h-4 text-black" />
                        <span>Submit Response</span>
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="rsvp-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 space-y-4"
                  >
                    <div className="w-14 h-14 bg-amber-500/20 border border-amber-400/30 rounded-full flex items-center justify-center mx-auto text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                      <Heart className="w-6 h-6 fill-amber-300/10 animate-pulse" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-xl sm:text-2xl text-amber-200 italic">
                        Thank you, {rsvpName}!
                      </h3>
                      <p className="text-sm text-orange-200/80 max-w-md mx-auto leading-relaxed">
                        {rsvpStatus === "Attending" ? (
                          <span>
                            Your response has been registered. We are delighted to welcome you {rsvpPlusOne ? `and ${rsvpPlusOneName || 'your guest'}` : ''} to Juliet & Marcus's Midsummer Solstice Soirée! Prepare for beautiful evenings under the golden hour. ✨
                          </span>
                        ) : (
                          <span>
                            We have received your regrets. Although you won't be joining us this time, we will make sure to raise a toast to your good health under the twilight skies! 🥂
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="pt-2 flex justify-center gap-3">
                      <button
                        onClick={handleResetRsvpForm}
                        className="px-4 py-2 bg-indigo-950/50 hover:bg-indigo-900 border border-indigo-900 rounded-xl text-xs font-mono text-amber-300 transition-colors cursor-pointer"
                      >
                        Change RSVP / Add Another
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
            
            {/* Drink Section Container */}
            <section id="drinks_section" className="bg-indigo-950/20 border border-indigo-900/50 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-amber-200 flex items-center gap-2">
                    <GlassWater className="w-6 h-6 text-amber-400" />
                    Signature Drink Menu
                  </h2>
                  <p className="text-xs text-orange-200/60 font-mono mt-1">One custom crafted cocktail for each magic night</p>
                </div>
                
                {/* Night Tab Buttons */}
                <div className="flex bg-black/30 rounded-xl p-1 border border-indigo-900/60">
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      onClick={() => {
                        setActiveDrinkNight(n);
                        setIsEditingDrink(false);
                      }}
                      className={`px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                        activeDrinkNight === n 
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold" 
                          : "text-amber-200/50 hover:text-amber-200"
                      }`}
                    >
                      Night {n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Night Drink display */}
              <AnimatePresence mode="wait">
                {drinks.map((drink) => {
                  if (drink.night !== activeDrinkNight) return null;
                  return (
                    <motion.div
                      key={drink.night}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      {/* Interactive Edit panel */}
                      {isEditingDrink ? (
                        <div className="bg-black/20 border border-indigo-900 p-4 rounded-2xl space-y-4">
                          <h4 className="text-sm font-mono text-amber-300 uppercase tracking-widest">Editing Night {drink.night} Drink</h4>
                          
                          <div>
                            <label className="block text-xs font-mono text-amber-200/70 mb-1">Drink Name</label>
                            <input 
                              type="text" 
                              value={editDrinkName}
                              onChange={(e) => setEditDrinkName(e.target.value)}
                              className="w-full bg-black/40 border border-indigo-850 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-xs font-mono text-amber-200/70 mb-1">Sensory Description</label>
                            <textarea 
                              rows={2}
                              value={editDrinkDesc}
                              onChange={(e) => setEditDrinkDesc(e.target.value)}
                              className="w-full bg-black/40 border border-indigo-850 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-mono text-amber-200/70 mb-1">Ingredients (one per line)</label>
                            <textarea 
                              rows={4}
                              value={editDrinkIngredients}
                              onChange={(e) => setEditDrinkIngredients(e.target.value)}
                              placeholder="e.g. 2 oz Botanical Gin"
                              className="w-full bg-black/40 border border-indigo-850 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500 text-sm font-mono"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-mono text-amber-200/70 mb-1">Instructions / Preparation</label>
                            <textarea 
                              rows={3}
                              value={editDrinkInstructions}
                              onChange={(e) => setEditDrinkInstructions(e.target.value)}
                              className="w-full bg-black/40 border border-indigo-850 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500 text-sm"
                            />
                          </div>

                          <div className="flex gap-2 justify-end">
                            <button 
                              onClick={() => setIsEditingDrink(false)}
                              className="px-4 py-2 border border-indigo-900 rounded-xl text-xs font-mono text-amber-200/60 hover:text-amber-200 cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button 
                              onClick={handleSaveDrink}
                              className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 rounded-xl text-xs font-mono text-amber-300 font-semibold cursor-pointer"
                            >
                              Save Recipe
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          
                          {/* Drink Card Header */}
                          <div className="border-b border-indigo-900/50 pb-5">
                            <div className="flex justify-between items-start gap-4">
                              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-amber-100 italic">
                                {drink.name}
                              </h3>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleStartEditDrink(drink)}
                                  className="p-2 bg-indigo-950/65 hover:bg-indigo-900/60 border border-indigo-900 rounded-lg text-amber-300/80 hover:text-amber-200 transition-colors cursor-pointer"
                                  title="Edit drink manually"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => {
                                    setShowAiSuggest(!showAiSuggest);
                                    setAiError(null);
                                  }}
                                  className="flex items-center gap-1 px-3 py-2 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg text-xs font-mono text-amber-300 font-semibold transition-all cursor-pointer shadow-[0_0_8px_rgba(245,158,11,0.05)]"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                                  <span>Gemini AI</span>
                                </button>
                              </div>
                            </div>
                            <p className="mt-3 text-sm text-orange-200/80 leading-relaxed italic font-light">
                              "{drink.description}"
                            </p>
                          </div>

                          {/* AI Generation Settings Dropdown */}
                          <AnimatePresence>
                            {showAiSuggest && (
                              <motion.div
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="bg-gradient-to-br from-amber-500/10 to-indigo-950/80 border border-amber-400/20 p-5 rounded-2xl shadow-xl space-y-4"
                              >
                                <div className="flex justify-between items-center pb-2 border-b border-amber-500/10">
                                  <div className="flex items-center gap-1.5">
                                    <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                                    <h4 className="font-serif text-base font-semibold text-amber-300">Suggest Signature Drink with Gemini</h4>
                                  </div>
                                  <button onClick={() => setShowAiSuggest(false)} className="text-amber-200/50 hover:text-amber-200 cursor-pointer">
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                                  <div>
                                    <label className="block text-amber-200/70 font-mono mb-1">Cocktail Vibe & Profile</label>
                                    <select 
                                      value={vibeTheme}
                                      onChange={(e) => setVibeTheme(e.target.value)}
                                      className="w-full bg-black/40 border border-indigo-900 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500 cursor-pointer"
                                    >
                                      <option value="Herbal & Floral (Lavender, Basil, Elderflower)">Herbal & Floral</option>
                                      <option value="Citrusy & Fizzy Spritz (Aperol, Blood Orange, Lemon)">Citrusy & Fizzy</option>
                                      <option value="Tropical Dusk (Coconut, Passionfruit, Spiced Rum)">Tropical Sunset</option>
                                      <option value="Warm & Smoky Amber (Bourbon, Fig, Smoked Rosemary)">Warm Amber</option>
                                      <option value="Elegant Non-Alcoholic Mocktail (Cucumber, Mint, Elderflower)">Sophisticated Mocktail</option>
                                    </select>
                                  </div>
                                  <div>
                                    <label className="block text-amber-200/70 font-mono mb-1">Custom Preferences / Excludes</label>
                                    <input 
                                      type="text" 
                                      placeholder="e.g. No gin, make it sweet, use tequila"
                                      value={drinkPref}
                                      onChange={(e) => setDrinkPref(e.target.value)}
                                      className="w-full bg-black/40 border border-indigo-900 rounded-lg px-3 py-2 text-amber-50 focus:outline-none focus:border-amber-500"
                                    />
                                  </div>
                                </div>

                                {aiError && (
                                  <div className="bg-red-500/15 border border-red-500/25 p-3 rounded-xl text-red-200 text-xs flex gap-1.5 items-start">
                                    <Info className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                                    <span>{aiError}</span>
                                  </div>
                                )}

                                <div className="flex gap-2 justify-end">
                                  <button 
                                    onClick={() => setShowAiSuggest(false)}
                                    className="px-3.5 py-1.5 border border-amber-500/20 text-xs font-mono text-amber-200/60 hover:text-amber-200 rounded-xl cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    onClick={handleSuggestDrinkWithGemini}
                                    disabled={aiLoading}
                                    className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold text-xs rounded-xl shadow-lg transition-all cursor-pointer disabled:opacity-50"
                                  >
                                    {aiLoading ? (
                                      <>
                                        <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                        <span>Mixing Drink...</span>
                                      </>
                                    ) : (
                                      <>
                                        <Sparkles className="w-3.5 h-3.5 text-black" />
                                        <span>Generate Recipe</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                            
                            {/* Ingredients Column - 5 Cols */}
                            <div className="md:col-span-5 space-y-2.5">
                              <h4 className="font-mono text-xs text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 block shadow-[0_0_6px_#fbbf24]" />
                                Ingredients
                              </h4>
                              <ul className="space-y-1.5 text-sm text-amber-100/90 font-light pl-1">
                                {drink.ingredients.map((ing, i) => (
                                  <li key={i} className="flex gap-2 items-start">
                                    <span className="text-amber-400/70 font-mono text-xs mt-0.5">•</span>
                                    <span>{ing}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Instructions Column - 7 Cols */}
                            <div className="md:col-span-7 space-y-2.5">
                              <h4 className="font-mono text-xs text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 block shadow-[0_0_6px_#fbbf24]" />
                                Preparation
                              </h4>
                              <p className="text-sm text-amber-100/90 leading-relaxed font-light pl-1">
                                {drink.instructions}
                              </p>
                            </div>

                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </section>

            {/* Gemini Welcome Toast Generator */}
            <section id="announcement_section" className="bg-indigo-950/20 border border-indigo-900/50 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-start gap-3.5 mb-5">
                <div className="bg-amber-500/10 p-2.5 rounded-2xl border border-amber-500/25">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-amber-200">
                    Host Welcome Toast
                  </h2>
                  <p className="text-xs text-orange-200/60 font-mono mt-0.5">Let Gemini write a lyrical welcome speech using your real drinks and guests</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <label className="block text-xs font-mono text-amber-200/70 mb-1">Add Custom Invitation Notes / Core Theme</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Focus on deep friendships, evening starlight, long-lost reunions"
                      value={toastVibe}
                      onChange={(e) => setToastVibe(e.target.value)}
                      className="w-full bg-black/40 border border-indigo-900 rounded-xl px-4 py-3 text-amber-50 focus:outline-none focus:border-amber-500 text-sm"
                    />
                  </div>
                  <button
                    onClick={handleGenerateToast}
                    disabled={toastLoading}
                    className="sm:self-end h-11 px-5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/30 text-amber-300 font-semibold text-xs font-mono rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50 shadow-[0_0_8px_rgba(245,158,11,0.05)]"
                  >
                    {toastLoading ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                        <span>Writing Toast...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Compose Toast</span>
                      </>
                    )}
                  </button>
                </div>

                {generatedToast && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-amber-500/[0.03] border border-amber-500/15 rounded-2xl p-5 relative overflow-hidden"
                  >
                    {/* Visual scroll container for toast */}
                    <div className="absolute top-0 right-0 p-3 flex gap-2">
                      <button 
                        onClick={handleCopyToast}
                        className="p-1.5 bg-black/30 hover:bg-black/50 border border-indigo-900 rounded-lg text-amber-300/80 hover:text-amber-100 transition-colors cursor-pointer"
                        title="Copy to clipboard"
                      >
                        {toastCopied ? <span className="text-[10px] px-1 text-amber-400 font-mono font-medium">Copied!</span> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <h4 className="font-serif text-sm font-semibold italic text-amber-300 mb-3 block">From {config.hostName} to guests:</h4>
                    <div className="text-sm font-serif italic text-orange-100/90 leading-relaxed pr-10 whitespace-pre-wrap font-light max-h-72 overflow-y-auto">
                      {generatedToast}
                    </div>
                  </motion.div>
                )}
              </div>
            </section>

          </main>

          {/* Sidebar Area (The Guest List) - 5 Columns */}
          <aside className="lg:col-span-5 space-y-8">
            
            {/* Guest Management Section */}
            <section id="guests_section" className="bg-indigo-950/20 border border-indigo-900/50 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-amber-200 flex items-center gap-2">
                    <Users className="w-6 h-6 text-amber-400" />
                    The Guest List
                  </h2>
                  <p className="text-xs text-orange-200/60 font-mono mt-0.5">Track RSVPs and guest counts</p>
                </div>
                <div className="bg-amber-500/15 border border-amber-500/25 px-2.5 py-1 rounded-xl text-center">
                  <span className="block font-mono text-lg font-bold text-amber-300 leading-none">{totalHeadcount}</span>
                  <span className="text-[9px] text-amber-200/50 uppercase font-mono tracking-widest">Attending</span>
                </div>
              </div>

              {/* Guest Quick Metrics Cards */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-black/25 border border-indigo-950 rounded-2xl p-2.5 text-center">
                  <span className="block font-mono text-sm font-bold text-emerald-400">{attendingGuests.length} (+{attendingPlusOnes})</span>
                  <span className="text-[9px] text-amber-200/50 font-mono uppercase tracking-wider">Yes (+Plus1)</span>
                </div>
                <div className="bg-black/25 border border-indigo-950 rounded-2xl p-2.5 text-center">
                  <span className="block font-mono text-sm font-bold text-amber-400">{pendingCount}</span>
                  <span className="text-[9px] text-amber-200/50 font-mono uppercase tracking-wider">Pending</span>
                </div>
                <div className="bg-black/25 border border-indigo-950 rounded-2xl p-2.5 text-center">
                  <span className="block font-mono text-sm font-bold text-rose-400">{declinedCount}</span>
                  <span className="text-[9px] text-amber-200/50 font-mono uppercase tracking-wider">No</span>
                </div>
              </div>

              {/* Add Guest Form */}
              <form onSubmit={handleAddGuest} className="bg-black/20 border border-indigo-950 p-4 rounded-2xl space-y-3">
                <h4 className="text-xs font-mono text-amber-300 uppercase tracking-widest">Add New Soirée Guest</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-mono text-amber-200/65 mb-0.5">Guest Name</label>
                    <input 
                      type="text"
                      placeholder="e.g. Julian Carter"
                      value={newGuestName}
                      onChange={(e) => setNewGuestName(e.target.value)}
                      className="w-full bg-black/40 border border-indigo-900 rounded-lg px-2.5 py-1.5 text-amber-50 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-amber-200/65 mb-0.5">RSVP Status</label>
                    <select
                      value={newGuestStatus}
                      onChange={(e: any) => setNewGuestStatus(e.target.value)}
                      className="w-full bg-black/40 border border-indigo-900 rounded-lg px-2.5 py-1.5 text-amber-50 text-xs focus:outline-none focus:border-amber-500 cursor-pointer"
                    >
                      <option value="Attending">Attending</option>
                      <option value="Pending">Pending</option>
                      <option value="Declined">Declined</option>
                    </select>
                  </div>
                </div>

                {/* Plus One Checkbox & Name */}
                <div className="space-y-2 pt-1 border-t border-indigo-950">
                  <label className="flex items-center gap-2 text-xs text-amber-200/80 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={newGuestPlusOne}
                      onChange={(e) => setNewGuestPlusOne(e.target.checked)}
                      className="rounded border-indigo-900 text-amber-500 bg-black/40 focus:ring-amber-500 w-3.5 h-3.5 cursor-pointer"
                    />
                    <span>Bringing a plus-one?</span>
                  </label>

                  {newGuestPlusOne && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="overflow-hidden"
                    >
                      <label className="block text-[10px] font-mono text-amber-200/65 mb-0.5">Plus-One Name (Optional)</label>
                      <input 
                        type="text"
                        placeholder="e.g. Mateo"
                        value={newGuestPlusOneName}
                        onChange={(e) => setNewGuestPlusOneName(e.target.value)}
                        className="w-full bg-black/40 border border-indigo-900 rounded-lg px-2.5 py-1.5 text-amber-50 text-xs focus:outline-none focus:border-amber-500"
                      />
                    </motion.div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!newGuestName.trim()}
                  className="w-full py-2 bg-gradient-to-r from-amber-500/10 to-orange-500/10 hover:from-amber-500/20 hover:to-orange-500/20 border border-amber-500/30 text-amber-300 font-semibold text-xs font-mono rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-40"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Invite Guest</span>
                </button>
              </form>

              {/* Guest Search and Filters */}
              <div className="space-y-2.5">
                <div className="flex gap-2">
                  <input 
                    type="text"
                    placeholder="Search guests..."
                    value={guestSearch}
                    onChange={(e) => setGuestSearch(e.target.value)}
                    className="flex-1 bg-black/40 border border-indigo-950 rounded-xl px-3 py-1.5 text-amber-50 text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex bg-black/35 rounded-xl p-0.5 border border-indigo-950 text-[10px] font-mono justify-around">
                  {(['All', 'Attending', 'Pending', 'Declined'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setGuestFilter(f)}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        guestFilter === f 
                          ? "bg-amber-500/10 text-amber-300 font-semibold" 
                          : "text-amber-200/40 hover:text-amber-200"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guests List Container */}
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {filteredGuests.length > 0 ? (
                    filteredGuests.map((guest) => {
                      let statusBadgeColor = "text-amber-400 bg-amber-500/10 border-amber-500/20";
                      if (guest.status === "Attending") statusBadgeColor = "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
                      if (guest.status === "Declined") statusBadgeColor = "text-rose-400 bg-rose-500/10 border-rose-500/20";

                      return (
                        <motion.div
                          key={guest.id}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="bg-black/15 border border-indigo-950/60 hover:border-amber-500/15 rounded-xl p-3 flex flex-col gap-2 transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                              <span className="text-sm font-semibold text-amber-100">{guest.name}</span>
                              {guest.plusOne && (
                                <span className="text-[10px] text-orange-200/50 font-light flex items-center gap-1 mt-0.5">
                                  <Heart className="w-2.5 h-2.5 text-rose-400/80 fill-rose-400/30" />
                                  <span>Plus one:</span>
                                  <input 
                                    type="text" 
                                    value={guest.plusOneName || ""}
                                    onChange={(e) => handleUpdatePlusOneName(guest.id, e.target.value)}
                                    placeholder="Guest Name"
                                    className="bg-transparent border-b border-indigo-950 hover:border-amber-500/20 focus:border-amber-500 text-orange-200/80 outline-none w-20 px-1 font-normal text-[10px]"
                                  />
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5">
                              {/* Status badge toggler */}
                              <select
                                value={guest.status}
                                onChange={(e: any) => handleUpdateGuestStatus(guest.id, e.target.value)}
                                className={`text-[10px] font-mono border rounded-lg px-2 py-0.5 focus:outline-none cursor-pointer ${statusBadgeColor}`}
                              >
                                <option value="Attending">Attending</option>
                                <option value="Pending">Pending</option>
                                <option value="Declined">Declined</option>
                              </select>

                              {/* Plus one fast toggle */}
                              <button
                                onClick={() => handleTogglePlusOne(guest.id)}
                                className={`p-1 border rounded-lg transition-colors cursor-pointer ${
                                  guest.plusOne 
                                    ? "bg-rose-500/10 border-rose-500/30 text-rose-400" 
                                    : "bg-indigo-950/40 border-indigo-900 text-amber-200/40 hover:text-amber-200"
                                }`}
                                title={guest.plusOne ? "Remove Plus-One" : "Add Plus-One"}
                              >
                                <Heart className={`w-3 h-3 ${guest.plusOne ? 'fill-rose-400/20' : ''}`} />
                              </button>

                              {/* Delete guest */}
                              <button
                                onClick={() => handleDeleteGuest(guest.id)}
                                className="p-1.5 bg-indigo-950/40 hover:bg-rose-950/40 border border-indigo-900 hover:border-rose-900/50 rounded-lg text-amber-200/40 hover:text-rose-400 transition-colors cursor-pointer"
                                title="Remove guest"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="py-6 text-center text-xs text-amber-200/40 font-mono">
                      No guests found matching filters.
                    </div>
                  )}
                </AnimatePresence>
              </div>

            </section>
          </aside>

        </div>

      </div>
    </div>
  );
}
