// frontend/src/components/common/YogaAsanasModal.jsx
import React, { useState } from 'react';

// Dedicated SVG vector illustrations depicting each yoga asana posture with clarity
export const YogaPoseIllustration = ({ type, className = "w-28 h-28" }) => {
  switch (type) {
    case 'cobra':
      // Bhujangasana (Cobra Pose)
      return (
        <svg viewBox="0 0 200 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cobraGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          {/* Yoga Mat */}
          <rect x="15" y="100" width="170" height="4" rx="2" fill="#E2E8F0" />
          {/* Head */}
          <circle cx="52" cy="30" r="10" fill="url(#cobraGrad)" />
          {/* Torso & arched spine */}
          <path
            d="M 52 40 C 58 55, 75 75, 110 88 C 130 92, 175 98, 180 98"
            stroke="url(#cobraGrad)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Supporting Arms */}
          <path
            d="M 58 52 L 68 85 L 68 100"
            stroke="#047857"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Mat Hand grip */}
          <ellipse cx="68" cy="100" rx="6" ry="2.5" fill="#047857" />
          {/* Crown energy accent */}
          <path d="M 45 20 Q 52 14 59 20" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'tree':
      // Vrikshasana (Tree Pose)
      return (
        <svg viewBox="0 0 120 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="treeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          {/* Mat */}
          <rect x="20" y="165" width="80" height="4" rx="2" fill="#E2E8F0" />
          {/* Raised hands in prayer */}
          <path d="M 60 12 L 60 22" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
          <path d="M 54 36 Q 48 24 58 14" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
          <path d="M 66 36 Q 72 24 62 14" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
          {/* Head */}
          <circle cx="60" cy="30" r="9" fill="url(#treeGrad)" />
          {/* Spine & Torso */}
          <line x1="60" y1="39" x2="60" y2="92" stroke="url(#treeGrad)" strokeWidth="10" strokeLinecap="round" />
          {/* Standing Leg (Left) */}
          <line x1="60" y1="92" x2="60" y2="165" stroke="url(#treeGrad)" strokeWidth="9" strokeLinecap="round" />
          {/* Bent Leg (Right foot resting on inner thigh) */}
          <path
            d="M 60 92 L 84 116 L 62 125"
            stroke="url(#treeGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Ground Foot */}
          <ellipse cx="60" cy="165" rx="7" ry="2.5" fill="#1D4ED8" />
        </svg>
      );

    case 'triangle':
      // Trikonasana (Triangle Pose)
      return (
        <svg viewBox="0 0 160 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="triGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          {/* Mat */}
          <rect x="15" y="145" width="130" height="4" rx="2" fill="#E2E8F0" />
          {/* Head looking up */}
          <circle cx="75" cy="48" r="9" fill="url(#triGrad)" />
          {/* Left Arm extended straight up to the sky */}
          <line x1="75" y1="58" x2="88" y2="14" stroke="url(#triGrad)" strokeWidth="6" strokeLinecap="round" />
          {/* Right Arm reaching down to ankle */}
          <line x1="75" y1="62" x2="42" y2="135" stroke="url(#triGrad)" strokeWidth="6" strokeLinecap="round" />
          {/* Torso angled sideways */}
          <line x1="75" y1="58" x2="88" y2="92" stroke="url(#triGrad)" strokeWidth="9" strokeLinecap="round" />
          {/* Right Leg */}
          <line x1="88" y1="92" x2="42" y2="145" stroke="url(#triGrad)" strokeWidth="8" strokeLinecap="round" />
          {/* Left Leg */}
          <line x1="88" y1="92" x2="128" y2="145" stroke="url(#triGrad)" strokeWidth="8" strokeLinecap="round" />
          {/* Feet */}
          <ellipse cx="40" cy="145" rx="6" ry="2.5" fill="#6D28D9" />
          <ellipse cx="128" cy="145" rx="6" ry="2.5" fill="#6D28D9" />
        </svg>
      );

    case 'seated-forward':
      // Paschimottanasana (Seated Forward Bend)
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="forwardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#BE185D" />
            </linearGradient>
          </defs>
          {/* Mat */}
          <rect x="15" y="98" width="150" height="4" rx="2" fill="#E2E8F0" />
          {/* Head folding over knees */}
          <circle cx="95" cy="54" r="9" fill="url(#forwardGrad)" />
          {/* Lower body (legs straight on mat) */}
          <line x1="38" y1="96" x2="145" y2="96" stroke="url(#forwardGrad)" strokeWidth="10" strokeLinecap="round" />
          {/* Feet pointing up */}
          <line x1="145" y1="96" x2="145" y2="82" stroke="url(#forwardGrad)" strokeWidth="6" strokeLinecap="round" />
          {/* Torso folded over legs */}
          <path
            d="M 38 96 C 42 65, 68 50, 92 56"
            stroke="url(#forwardGrad)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          {/* Arms reaching to hold toes */}
          <path
            d="M 68 56 L 115 75 L 143 86"
            stroke="#9D174D"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'bow':
      // Dhanurasana (Bow Pose)
      return (
        <svg viewBox="0 0 180 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          {/* Mat */}
          <rect x="20" y="105" width="140" height="4" rx="2" fill="#E2E8F0" />
          {/* Head lifted */}
          <circle cx="48" cy="38" r="9" fill="url(#bowGrad)" />
          {/* Chest & Body arch grounded on abdomen */}
          <path
            d="M 48 47 C 55 68, 72 98, 90 98 C 108 98, 125 78, 134 52"
            stroke="url(#bowGrad)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          {/* Lower legs bent toward head */}
          <line x1="134" y1="52" x2="124" y2="30" stroke="url(#bowGrad)" strokeWidth="7" strokeLinecap="round" />
          {/* Arms reaching back to hold ankles */}
          <path
            d="M 62 58 L 94 44 L 124 30"
            stroke="#B45309"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'bridge':
      // Setu Bandhasana (Bridge Pose)
      return (
        <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bridgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#0891B2" />
            </linearGradient>
          </defs>
          {/* Mat */}
          <rect x="15" y="100" width="150" height="4" rx="2" fill="#E2E8F0" />
          {/* Head & shoulders resting on mat */}
          <circle cx="34" cy="94" r="9" fill="url(#bridgeGrad)" />
          {/* Elevated arched spine / hips bridge */}
          <path
            d="M 45 96 C 65 65, 88 50, 115 50 C 130 50, 142 65, 142 96"
            stroke="url(#bridgeGrad)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Bent Legs grounded */}
          <line x1="142" y1="96" x2="146" y2="100" stroke="url(#bridgeGrad)" strokeWidth="8" strokeLinecap="round" />
          {/* Arms straight along floor clasped */}
          <line x1="45" y1="98" x2="105" y2="98" stroke="#0E7490" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'child':
      // Balasana (Child's Pose)
      return (
        <svg viewBox="0 0 180 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="childGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
          {/* Mat */}
          <rect x="15" y="86" width="150" height="4" rx="2" fill="#E2E8F0" />
          {/* Head resting on mat */}
          <circle cx="108" cy="74" r="8" fill="url(#childGrad)" />
          {/* Torso resting on folded thighs */}
          <path
            d="M 38 78 C 36 55, 60 52, 98 70"
            stroke="url(#childGrad)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          {/* Folded legs / hips on heels */}
          <path
            d="M 38 78 C 45 84, 65 84, 75 84"
            stroke="url(#childGrad)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Arms stretched forward on mat */}
          <line x1="90" y1="72" x2="148" y2="84" stroke="#4338CA" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'downward-dog':
    default:
      // Adho Mukha Svanasana (Downward-Facing Dog)
      return (
        <svg viewBox="0 0 170 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="dogGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          {/* Mat */}
          <rect x="15" y="125" width="140" height="4" rx="2" fill="#E2E8F0" />
          {/* Head between arms */}
          <circle cx="68" cy="88" r="8.5" fill="url(#dogGrad)" />
          {/* Arms to hips */}
          <line x1="42" y1="125" x2="92" y2="44" stroke="url(#dogGrad)" strokeWidth="8" strokeLinecap="round" />
          {/* Legs from hips to ground */}
          <line x1="92" y1="44" x2="132" y2="125" stroke="url(#dogGrad)" strokeWidth="8" strokeLinecap="round" />
          {/* Feet & Hands */}
          <ellipse cx="42" cy="125" rx="5" ry="2.5" fill="#0F766E" />
          <ellipse cx="132" cy="125" rx="5" ry="2.5" fill="#0F766E" />
          {/* Inverted V apex highlight */}
          <circle cx="92" cy="44" r="5" fill="#F59E0B" />
        </svg>
      );
  }
};

export const YogaAsanasModal = ({ isOpen, onClose, asanas = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsanaId, setSelectedAsanaId] = useState(null);

  if (!isOpen) return null;

  const categories = ['All', 'Spine & Digestion', 'Balance & Focus', 'Strength & Flexibility', 'Rest & Recovery'];

  const filteredAsanas = asanas.filter((asana) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      asana.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      (selectedCategory === 'Rest & Recovery' && asana.category.includes('Rest'));

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      asana.name.toLowerCase().includes(query) ||
      asana.englishName.toLowerCase().includes(query) ||
      asana.dosha.toLowerCase().includes(query) ||
      asana.benefits.some((b) => b.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const activeAsana = asanas.find((a) => a.id === selectedAsanaId) || filteredAsanas[0] || asanas[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-6xl w-full m-auto my-4 overflow-hidden border border-gray-100 flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white p-5 sm:p-6 flex items-center justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 transform translate-x-8 -translate-y-4 pointer-events-none">
            <span className="text-9xl">🧘</span>
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold mb-2 tracking-wide uppercase">
              <span>🌿</span> Ayurvedic Yoga Chikitsa
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-rajdhani flex items-center gap-3">
              <span>Healing Yoga Asanas</span>
            </h2>
            <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl mt-1">
              Therapeutic postures harmonizing Tridosha (Vata, Pitta, Kapha), stimulating bodily organs, and cultivating vitality.
            </p>
          </div>
          <button
            onClick={onClose}
            className="relative z-10 text-white/80 hover:text-white hover:bg-white/20 transition-colors p-2 rounded-full"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 custom-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-gray-600 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search asana or health benefit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <svg className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Modal Main Content: Split Grid (Left: Asana Cards, Right: Active Asana Detail) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white">
          {/* Left Column: Asana Cards List */}
          <div className="lg:col-span-5 space-y-3.5 max-h-[58vh] overflow-y-auto pr-1 custom-scrollbar">
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2 flex justify-between items-center">
              <span>Choose an Asana ({filteredAsanas.length})</span>
              <span className="text-emerald-600 text-[11px]">Click card to view steps</span>
            </div>

            {filteredAsanas.length === 0 ? (
              <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <span className="text-3xl block mb-2">🔍</span>
                <p className="text-sm font-medium">No matching yoga asana found.</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="text-xs text-emerald-600 hover:underline mt-2 inline-block"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredAsanas.map((asana) => {
                const isSelected = activeAsana?.id === asana.id;
                return (
                  <div
                    key={asana.id}
                    onClick={() => setSelectedAsanaId(asana.id)}
                    className={`cursor-pointer p-3.5 rounded-xl border transition-all duration-200 flex items-center gap-3.5 ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/50 shadow-md ring-1 ring-emerald-400'
                        : 'border-gray-200 bg-white hover:border-emerald-300 hover:bg-gray-50/80 shadow-sm'
                    }`}
                  >
                    {/* Small Pose Illustration Graphic */}
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 flex-shrink-0 flex items-center justify-center p-1.5 overflow-hidden">
                      <YogaPoseIllustration type={asana.poseType} className="w-full h-full" />
                    </div>

                    {/* Asana Brief Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <h4 className="text-sm font-bold text-gray-800 truncate font-rajdhani">
                          {asana.name} <span className="text-xs text-gray-500 font-normal">({asana.englishName})</span>
                        </h4>
                        <span className="text-base flex-shrink-0">{asana.symbol}</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mb-1.5">{asana.summary}</p>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-medium bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          {asana.dosha}
                        </span>
                        <span className="text-[10px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                          ⏱️ {asana.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Detailed View of the Active Asana */}
          {activeAsana && (
            <div className="lg:col-span-7 bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm overflow-y-auto max-h-[58vh] custom-scrollbar">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{activeAsana.symbol}</span>
                    <h3 className="text-2xl font-bold text-gray-900 font-rajdhani">
                      {activeAsana.name}
                    </h3>
                    <span className="text-xs px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-semibold rounded-full">
                      {activeAsana.sanskritName}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-emerald-700 mt-0.5">
                    {activeAsana.englishName} • <span className="text-gray-500">{activeAsana.category}</span>
                  </p>
                </div>

                {/* Big Illustration Badge */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white shadow-md border border-emerald-200 p-2 flex items-center justify-center flex-shrink-0">
                  <YogaPoseIllustration type={activeAsana.poseType} className="w-full h-full" />
                </div>
              </div>

              {/* Badges bar */}
              <div className="flex flex-wrap items-center gap-2 my-4">
                <span className="text-xs bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-1 rounded-lg font-medium">
                  ⚖️ {activeAsana.dosha}
                </span>
                <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-lg font-medium">
                  🎯 Level: {activeAsana.difficulty}
                </span>
                <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-lg font-medium">
                  ⏱️ Duration: {activeAsana.duration}
                </span>
              </div>

              {/* Step-by-Step Instructions */}
              <div className="mb-5 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <h4 className="text-sm font-bold text-gray-900 font-rajdhani flex items-center gap-2 mb-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">
                    👣
                  </span>
                  Step-by-Step Instructions to Perform {activeAsana.name}
                </h4>
                <ol className="space-y-2.5">
                  {activeAsana.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                {/* Breathing Tip */}
                {activeAsana.breathingTip && (
                  <div className="mt-3.5 p-2.5 bg-blue-50/80 border border-blue-200 rounded-lg flex items-start gap-2 text-xs text-blue-900">
                    <span className="text-sm">🫁</span>
                    <div>
                      <strong>Pranayama / Breath Guide: </strong>
                      {activeAsana.breathingTip}
                    </div>
                  </div>
                )}
              </div>

              {/* Key Health Benefits */}
              <div className="mb-5 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <h4 className="text-sm font-bold text-emerald-800 font-rajdhani flex items-center gap-2 mb-2.5">
                  <span>✨</span> Key Ayurvedic Health Benefits
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-700">
                  {activeAsana.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Precautions */}
              {activeAsana.precautions && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2">
                  <span className="text-amber-600 font-bold">⚠️</span>
                  <div>
                    <strong>Precautions: </strong>
                    {activeAsana.precautions}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer Note */}
        <div className="p-3.5 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
          <p className="flex items-center gap-1.5 text-center sm:text-left">
            <span>🌿</span> Practice mindfully on an empty stomach with comfortable clothing and a non-slip mat.
          </p>
          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors text-xs shadow-sm"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
