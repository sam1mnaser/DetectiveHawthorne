import React, { useState } from 'react';
import { EvidenceItem } from '../types';
import { initialEvidence } from '../mockData';

interface EvidenceVaultPageProps {
  evidenceList: EvidenceItem[];
  onAddEvidence: (item: EvidenceItem) => void;
  onDeleteEvidence?: (evidenceId: string) => void;
}

export const EvidenceVaultPage: React.FC<EvidenceVaultPageProps> = ({
  evidenceList,
  onAddEvidence,
  onDeleteEvidence,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [activeModalItem, setActiveModalItem] = useState<EvidenceItem | null>(null);
  const [isConfirmingExpunge, setIsConfirmingExpunge] = useState(false);

  // Add Evidence Form State
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Ballistics' | 'Surveillance' | 'Forensics' | 'Personal Items' | 'Archive'>('Forensics');
  const [newPriority, setNewPriority] = useState<'Hot' | 'Cold' | 'Archived'>('Hot');
  const [newDesc, setNewDesc] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  const categories = ['All', 'Ballistics', 'Surveillance', 'Forensics', 'Personal Items', 'Archive'];
  const priorities = ['All', 'Hot', 'Cold', 'Archived'];

  const filteredEvidence = evidenceList.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesPriority = selectedPriority === 'All' || item.priority === selectedPriority;
    return matchesCategory && matchesPriority;
  });

  const handleAddEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    const newItem: EvidenceItem = {
      id: 'ev-' + Date.now(),
      itemNumber: `Item #EV-${Math.floor(100 + Math.random() * 900)}`,
      title: newTitle,
      category: newCategory,
      priority: newPriority,
      description: newDesc,
      imageUrl: newImageUrl || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      rotation: Math.floor(Math.random() * 5) - 2,
    };

    onAddEvidence(newItem);
    setIsAddingItem(false);
    setNewTitle('');
    setNewDesc('');
    setNewImageUrl('');
  };

  return (
    <div className="p-6 md:p-12 space-y-8 max-w-7xl mx-auto w-full min-h-[calc(100vh-65px)]">
      {/* Top Title & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#4e4639]/30 pb-6">
        <div>
          <div className="flex items-center gap-2 text-[#e9c176] mb-1">
            <span className="material-symbols-outlined text-lg">inventory_2</span>
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase">
              CONFIDENTIAL VAULT 7G
            </span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#e4e2e1] tracking-tight">
            Evidence Locker & Artifacts
          </h1>
        </div>

        <button
          onClick={() => setIsAddingItem(true)}
          className="flex items-center gap-2 bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded hover:bg-[#ffdea5] transition-all cursor-pointer shadow-md"
        >
          <span className="material-symbols-outlined text-base">add_a_photo</span>
          <span>Log New Evidence</span>
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#1f2020] p-4 rounded border border-[#4e4639]/30">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-sans text-[10px] font-bold tracking-widest text-[#d1c5b4]/60 uppercase mr-2">
            Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`font-sans text-xs font-semibold px-3 py-1 rounded transition-colors uppercase tracking-wider ${
                selectedCategory === cat
                  ? 'bg-[#e9c176] text-[#131313]'
                  : 'bg-[#131313] text-[#d1c5b4]/70 hover:text-[#e4e2e1] border border-[#4e4639]/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-sans text-[10px] font-bold tracking-widest text-[#d1c5b4]/60 uppercase mr-2">
            Priority:
          </span>
          {priorities.map((prio) => (
            <button
              key={prio}
              onClick={() => setSelectedPriority(prio)}
              className={`font-sans text-xs font-semibold px-3 py-1 rounded transition-colors uppercase tracking-wider ${
                selectedPriority === prio
                  ? 'bg-[#e9c176] text-[#131313]'
                  : 'bg-[#131313] text-[#d1c5b4]/70 hover:text-[#e4e2e1] border border-[#4e4639]/30'
              }`}
            >
              {prio}
            </button>
          ))}
        </div>
      </div>

      {/* Polaroid Grid */}
      {filteredEvidence.length === 0 ? (
        <div className="bg-[#1f2020] border border-[#4e4639]/40 p-12 rounded text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#e9c176]/10 border border-[#e9c176]/30 flex items-center justify-center text-[#e9c176]">
            <span className="material-symbols-outlined text-2xl">inventory_2</span>
          </div>
          <h4 className="font-serif text-xl font-bold text-[#e4e2e1]">
            Evidence Locker Empty
          </h4>
          <p className="font-sans text-xs text-[#d1c5b4]/70 max-w-md mx-auto leading-relaxed">
            No forensic evidence or photos have been logged matching selected filters. Attach files during an investigation or click "Log New Evidence" above.
          </p>
          <button
            onClick={() => setIsAddingItem(true)}
            className="bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded hover:bg-[#ffdea5] transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">add_a_photo</span>
            <span>Log First Evidence Item</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {filteredEvidence.map((ev) => (
            <div
              key={ev.id}
              onClick={() => {
                setActiveModalItem(ev);
                setIsConfirmingExpunge(false);
              }}
              style={{ transform: `rotate(${ev.rotation || 0}deg)` }}
              className="bg-[#f5f2ed] text-[#1a1a1a] p-4 rounded-sm shadow-[0_15px_35px_rgba(0,0,0,0.6)] border border-[#c5a059]/40 hover:scale-105 transition-all duration-300 cursor-pointer relative group flex flex-col justify-between"
            >
              {/* Paperclip Graphic Overlay */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-10 border-2 border-slate-400/80 rounded-full pointer-events-none z-10 shadow-sm"></div>

              {/* Photo Container */}
              <div className="aspect-square bg-slate-900 overflow-hidden mb-3 relative rounded-sm border border-[#1a1a1a]/20">
                <img
                  src={ev.imageUrl || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800'}
                  alt={ev.title}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800';
                  }}
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                
                {/* Priority Badge */}
                <span
                  className={`absolute top-2 right-2 text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                    ev.priority === 'Hot'
                      ? 'bg-red-800 text-white'
                      : ev.priority === 'Cold'
                      ? 'bg-blue-800 text-white'
                      : 'bg-gray-800 text-white'
                  }`}
                >
                  {ev.priority}
                </span>
              </div>

              {/* Polaroid Typewriter Caption */}
              <div className="space-y-1">
                <div className="flex justify-between items-baseline font-mono text-[10px] text-[#1a1a1a]/60">
                  <span>{ev.itemNumber}</span>
                  <span>{ev.timestamp}</span>
                </div>
                <h3 className="font-typewriter text-base font-bold text-[#1a1a1a]">
                  {ev.title}
                </h3>
                <p className="font-sans text-xs text-[#1a1a1a]/80 line-clamp-2 leading-relaxed">
                  {ev.description}
                </p>
              </div>

              {/* Click to Inspect Overlay Hint */}
              <div className="mt-3 pt-2 border-t border-[#1a1a1a]/10 flex items-center justify-between font-mono text-[9px] text-[#c5a059]">
                <span className="uppercase tracking-widest">Category: {ev.category}</span>
                <span className="group-hover:underline flex items-center gap-1 font-bold">
                  Inspect <span className="material-symbols-outlined text-xs">zoom_in</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox / Forensic Dossier Inspection Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1a1816] border border-[#c5a059]/50 rounded-lg max-w-2xl w-full p-6 md:p-8 relative space-y-6 text-[#e4e2e1] shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
            
            {/* Top Close Button */}
            <button
              onClick={() => {
                setIsConfirmingExpunge(false);
                setActiveModalItem(null);
              }}
              className="absolute top-4 right-4 text-[#d1c5b4]/50 hover:text-[#e9c176] transition-colors p-1.5 rounded-full hover:bg-[#282421] cursor-pointer"
              title="Close Dossier Inspection"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            {/* Dossier Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pr-8 pb-3 border-b border-[#c5a059]/30">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#e9c176] text-xl">folder_managed</span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#e9c176]/90 font-bold">
                    HAWTHORNE BUREAU • FORENSIC DOSSIER
                  </div>
                  <div className="font-mono text-xs text-[#d1c5b4]/70">
                    {activeModalItem.itemNumber}
                  </div>
                </div>
              </div>

              {/* Priority Stamp Badge */}
              <span
                className={`text-[10px] font-mono font-bold px-3 py-1 rounded uppercase tracking-wider border ${
                  activeModalItem.priority === 'Hot'
                    ? 'bg-[#4a1c18]/80 text-[#fca5a5] border-[#8c352f]'
                    : activeModalItem.priority === 'Cold'
                    ? 'bg-[#1b2a38]/80 text-[#93c5fd] border-[#2563eb]/40'
                    : 'bg-[#2a2622] text-[#d1c5b4] border-[#4e4639]'
                }`}
              >
                {activeModalItem.priority} PRIORITY
              </span>
            </div>

            {/* Main Content Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Photo Frame */}
              <div className="space-y-2">
                <div className="aspect-square rounded-sm overflow-hidden border border-[#c5a059]/30 bg-black p-1.5 shadow-inner relative group">
                  <img
                    src={activeModalItem.imageUrl || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800'}
                    alt={activeModalItem.title}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800';
                    }}
                    className="w-full h-full object-cover rounded-xs"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-xs border border-white/10 px-2.5 py-1 rounded text-[10px] font-mono text-[#d1c5b4]/80 flex justify-between">
                    <span>EVIDENCE PHOTO</span>
                    <span className="text-[#e9c176]">SEC-IMG #88</span>
                  </div>
                </div>
              </div>

              {/* Details & Field Report */}
              <div className="space-y-4 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#f3ece2] mb-3 leading-tight tracking-wide border-b border-[#4e4639]/40 pb-2">
                    {activeModalItem.title}
                  </h2>

                  {/* Metadata Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4 font-mono text-[11px] bg-[#121110] p-3 rounded border border-[#38332d]">
                    <div>
                      <span className="text-[#8c8275] block text-[9px] uppercase">Category</span>
                      <span className="text-[#e9c176] font-semibold">{activeModalItem.category}</span>
                    </div>
                    <div>
                      <span className="text-[#8c8275] block text-[9px] uppercase">Logged At</span>
                      <span className="text-[#e4e2e1]">{activeModalItem.timestamp}</span>
                    </div>
                  </div>

                  {/* Detective Description Field */}
                  <div className="bg-[#121110] p-4 rounded border border-[#38332d] relative">
                    <span className="text-[9px] font-mono uppercase text-[#c5a059]/80 block mb-1 tracking-wider">
                      FIELD INVESTIGATOR REPORT:
                    </span>
                    <p className="font-sans text-xs text-[#d1c5b4] leading-relaxed italic">
                      "{activeModalItem.description}"
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-[#8c8275] pt-2">
                  <span>VAULT SEC: 7G-CLEARANCE</span>
                  <span className="text-[#c5a059]/60">CHAIN OF CUSTODY VERIFIED</span>
                </div>
              </div>
            </div>

            {/* Modal Bottom Action Bar */}
            <div className="pt-4 border-t border-[#c5a059]/30 flex flex-wrap items-center justify-between gap-3">
              {onDeleteEvidence ? (
                isConfirmingExpunge ? (
                  <div className="flex items-center gap-2.5 bg-[#2b1614] border border-[#8c352f]/80 p-2 px-3 rounded shadow-lg">
                    <span className="text-xs text-[#fca5a5] font-mono font-medium">Expunge permanently?</span>
                    <button
                      type="button"
                      onClick={() => {
                        if (activeModalItem && onDeleteEvidence) {
                          onDeleteEvidence(activeModalItem.id);
                          setIsConfirmingExpunge(false);
                          setActiveModalItem(null);
                        }
                      }}
                      className="px-3 py-1 rounded bg-[#8c352f] hover:bg-[#a83f38] text-white font-sans text-xs font-bold uppercase transition-all cursor-pointer shadow border border-[#b8433b]"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsConfirmingExpunge(false)}
                      className="px-3 py-1 rounded bg-[#211e1c] hover:bg-[#302c29] text-[#d1c5b4] border border-[#4e4639] font-sans text-xs transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsConfirmingExpunge(true)}
                    className="px-4 py-2 rounded bg-[#331816] hover:bg-[#4a221f] border border-[#8c352f]/70 text-[#f8b4af] hover:text-white font-sans text-xs font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                    <span>Expunge Item</span>
                  </button>
                )
              ) : <div />}

              <button
                type="button"
                onClick={() => {
                  setIsConfirmingExpunge(false);
                  setActiveModalItem(null);
                }}
                className="bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase px-5 py-2 rounded hover:bg-[#ffdea5] transition-colors cursor-pointer flex items-center gap-1.5 ml-auto shadow-md"
              >
                <span className="material-symbols-outlined text-base">check</span>
                <span>Close Inspection</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Evidence Modal */}
      {isAddingItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form
            onSubmit={handleAddEvidence}
            className="bg-[#1f2020] border border-[#e9c176]/40 rounded-lg max-w-lg w-full p-6 md:p-8 space-y-4 text-[#e4e2e1]"
          >
            <div className="flex justify-between items-center border-b border-[#4e4639]/30 pb-3">
              <h3 className="font-serif text-xl font-bold text-[#e4e2e1]">
                Log New Evidence Item
              </h3>
              <button
                type="button"
                onClick={() => setIsAddingItem(false)}
                className="text-[#d1c5b4]/60 hover:text-[#e4e2e1]"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-[#d1c5b4]/70 mb-1">
                Item Title
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Encrypted USB Thumbdrive"
                className="w-full bg-[#131313] border border-[#4e4639]/40 p-2.5 rounded text-sm text-[#e4e2e1] outline-none focus:border-[#e9c176]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans uppercase tracking-wider text-[#d1c5b4]/70 mb-1">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full bg-[#131313] border border-[#4e4639]/40 p-2.5 rounded text-sm text-[#e4e2e1] outline-none focus:border-[#e9c176]"
                >
                  <option value="Forensics">Forensics</option>
                  <option value="Ballistics">Ballistics</option>
                  <option value="Surveillance">Surveillance</option>
                  <option value="Personal Items">Personal Items</option>
                  <option value="Archive">Archive</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-sans uppercase tracking-wider text-[#d1c5b4]/70 mb-1">
                  Priority
                </label>
                <select
                  value={newPriority}
                  onChange={(e: any) => setNewPriority(e.target.value)}
                  className="w-full bg-[#131313] border border-[#4e4639]/40 p-2.5 rounded text-sm text-[#e4e2e1] outline-none focus:border-[#e9c176]"
                >
                  <option value="Hot">Hot</option>
                  <option value="Cold">Cold</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-[#d1c5b4]/70 mb-1">
                Forensic Notes / Description
              </label>
              <textarea
                required
                rows={3}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="State recovery location, condition, and observed anomalies..."
                className="w-full bg-[#131313] border border-[#4e4639]/40 p-2.5 rounded text-sm text-[#e4e2e1] outline-none focus:border-[#e9c176]"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-[#d1c5b4]/70 mb-1">
                Photo URL / Image Link (Optional)
              </label>
              <p className="text-[11px] text-[#d1c5b4]/60 mb-2 leading-relaxed">
                Paste a direct web address to an image (e.g. <code className="text-[#e9c176]">https://images.unsplash.com/...</code>) to display a photo artifact on the polaroid card. If left blank, a default forensic photograph will be assigned.
              </p>
              <input
                type="url"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full bg-[#131313] border border-[#4e4639]/40 p-2.5 rounded text-sm text-[#e4e2e1] outline-none focus:border-[#e9c176]"
              />
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] text-[#d1c5b4]/50 font-mono uppercase">Quick Presets:</span>
                <button
                  type="button"
                  onClick={() => setNewImageUrl('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800')}
                  className="text-[10px] font-mono text-[#e9c176] hover:underline bg-[#131313] border border-[#4e4639]/30 px-2 py-0.5 rounded"
                >
                  Cyber Deck
                </button>
                <button
                  type="button"
                  onClick={() => setNewImageUrl('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800')}
                  className="text-[10px] font-mono text-[#e9c176] hover:underline bg-[#131313] border border-[#4e4639]/30 px-2 py-0.5 rounded"
                >
                  Lab Device
                </button>
                <button
                  type="button"
                  onClick={() => setNewImageUrl('https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=800')}
                  className="text-[10px] font-mono text-[#e9c176] hover:underline bg-[#131313] border border-[#4e4639]/30 px-2 py-0.5 rounded"
                >
                  Ballistics Casing
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#4e4639]/30">
              <button
                type="button"
                onClick={() => setIsAddingItem(false)}
                className="px-4 py-2 text-xs font-sans uppercase tracking-wider text-[#d1c5b4]/70 hover:text-[#e4e2e1]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase tracking-wider px-5 py-2 rounded hover:bg-[#ffdea5]"
              >
                Log Item
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
