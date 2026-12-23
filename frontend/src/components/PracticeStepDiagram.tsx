import React from 'react';

export type PracticeDiagramKey =
  | 'wudu-overview'
  | 'wudu-hands'
  | 'wudu-face'
  | 'wudu-arms'
  | 'wudu-head'
  | 'wudu-feet'
  | 'ghusl-flow'
  | 'tayammum-flow'
  | 'salah-qiyam'
  | 'salah-ruku'
  | 'salah-sujood'
  | 'salah-qadah'
  | 'salah-salam'
  | 'jumuah-flow'
  | 'eid-takbeer'
  | 'janazah-standing'
  | 'fasting-day'
  | 'zakat-calc'
  | 'hajj-tawaf'
  | 'hajj-sai';

interface PracticeStepDiagramProps {
  diagramKey: PracticeDiagramKey;
  compact?: boolean;
}

export const PracticeStepDiagram: React.FC<PracticeStepDiagramProps> = ({ diagramKey, compact = false }) => {
  const heightClass = compact ? 'h-24' : 'h-32 sm:h-36';

  return (
    <div className={`w-full ${heightClass} rounded-2xl bg-sky-50 border-2 border-sky-100 flex items-center justify-center p-2 overflow-hidden`}>
      {diagramKey === 'wudu-overview' && (
        <svg viewBox="0 0 280 90" className="w-full h-full" aria-label="Wudu sequence diagram">
          {[
            { x: 18, label: 'Hands' },
            { x: 64, label: 'Mouth' },
            { x: 110, label: 'Face' },
            { x: 156, label: 'Arms' },
            { x: 202, label: 'Head' },
            { x: 248, label: 'Feet' },
          ].map((item, i) => (
            <g key={item.label}>
              <circle cx={item.x + 8} cy={38} r={16} fill="#0ea5e9" opacity={0.18 + i * 0.08} stroke="#0284c7" strokeWidth="2" />
              <text x={item.x + 8} y={42} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369a1">{i + 1}</text>
              <text x={item.x + 8} y={70} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">{item.label}</text>
              {i < 5 && <path d={`M ${item.x + 25} 38 L ${item.x + 36} 38`} stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrowSky)" />}
            </g>
          ))}
          <defs>
            <marker id="arrowSky" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0284c7" />
            </marker>
          </defs>
        </svg>
      )}

      {diagramKey === 'wudu-hands' && (
        <svg viewBox="0 0 180 90" className="w-full h-full" aria-label="Washing hands with water">
          <path d="M90 12 C90 12 78 28 78 36 a12 12 0 0 0 24 0 C102 28 90 12 90 12Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          <rect x="44" y="54" width="38" height="22" rx="11" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
          <rect x="98" y="54" width="38" height="22" rx="11" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
          <path d="M74 60 L106 60 M74 68 L106 68" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
          <text x="90" y="86" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0369a1">Wash hands &amp; between fingers (×3)</text>
        </svg>
      )}

      {diagramKey === 'wudu-face' && (
        <svg viewBox="0 0 180 90" className="w-full h-full" aria-label="Washing the full face">
          <ellipse cx="90" cy="40" rx="22" ry="26" fill="#fef3c7" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 2" />
          <circle cx="82" cy="36" r="2.2" fill="#334155" />
          <circle cx="98" cy="36" r="2.2" fill="#334155" />
          <path d="M84 48 Q90 52 96 48" stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M56 26 L66 34 M124 26 L114 34" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" />
          <text x="90" y="82" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0369a1">Hairline to chin · Ear to ear (×3)</text>
        </svg>
      )}

      {diagramKey === 'wudu-arms' && (
        <svg viewBox="0 0 200 90" className="w-full h-full" aria-label="Washing arms including elbows">
          <rect x="28" y="34" width="128" height="20" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
          <rect x="28" y="34" width="128" height="20" rx="10" fill="#38bdf8" opacity="0.28" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 2" />
          <circle cx="152" cy="44" r="12" fill="#0ea5e9" opacity="0.28" stroke="#0284c7" strokeWidth="2" />
          <path d="M40 24 L146 24" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#armArrow)" />
          <text x="90" y="18" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0369a1">Fingertips</text>
          <text x="152" y="72" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0369a1">Include Elbow</text>
          <defs>
            <marker id="armArrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0284c7" />
            </marker>
          </defs>
        </svg>
      )}

      {diagramKey === 'wudu-head' && (
        <svg viewBox="0 0 180 90" className="w-full h-full" aria-label="Wiping head and ears">
          <circle cx="90" cy="46" r="22" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
          <path d="M68 42 A22 22 0 0 1 112 42" fill="none" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
          <path d="M74 20 Q90 8 106 20" stroke="#0284c7" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <circle cx="67" cy="48" r="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx="113" cy="48" r="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
          <text x="90" y="83" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0369a1">Wipe head front-to-back &amp; ears (×1)</text>
        </svg>
      )}

      {diagramKey === 'wudu-feet' && (
        <svg viewBox="0 0 200 90" className="w-full h-full" aria-label="Washing feet including ankles">
          <path d="M48 26 L48 56 L92 56 Q98 56 98 63 Q98 69 90 69 L38 69 Q32 69 32 62 L32 26 Z" fill="#fef3c7" stroke="#0284c7" strokeWidth="2" />
          <path d="M126 26 L126 56 L170 56 Q176 56 176 63 Q176 69 168 69 L116 69 Q110 69 110 62 L110 26 Z" fill="#fef3c7" stroke="#0284c7" strokeWidth="2" />
          <circle cx="40" cy="48" r="5" fill="#38bdf8" opacity="0.6" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx="118" cy="48" r="5" fill="#38bdf8" opacity="0.6" stroke="#0284c7" strokeWidth="1.5" />
          <text x="100" y="84" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0369a1">Right then Left · Include Ankles (×3)</text>
        </svg>
      )}

      {diagramKey === 'ghusl-flow' && (
        <svg viewBox="0 0 280 90" className="w-full h-full" aria-label="Ghusl complete purification flow">
          {[
            { x: 10, t: '1. Niyyah', s: 'Wash hands' },
            { x: 78, t: '2. Cleanse', s: 'Impurity' },
            { x: 146, t: '3. Wudu', s: 'Full ablution' },
            { x: 214, t: '4. Whole Body', s: 'Head → R → L' },
          ].map((box, i) => (
            <g key={box.t}>
              <rect x={box.x} y={20} width={58} height={46} rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
              <text x={box.x + 29} y={39} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0c4a6e">{box.t}</text>
              <text x={box.x + 29} y={53} textAnchor="middle" fontSize="7.6" fontWeight="600" fill="#0369a1">{box.s}</text>
              {i < 3 && <path d={`M ${box.x + 59} 43 L ${box.x + 67} 43`} stroke="#0284c7" strokeWidth="2" />}
            </g>
          ))}
          <text x="140" y="82" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#0369a1">Water must reach every hair, mouth &amp; nose</text>
        </svg>
      )}

      {diagramKey === 'tayammum-flow' && (
        <svg viewBox="0 0 260 90" className="w-full h-full" aria-label="Tayammum dry ablution diagram">
          <rect x="14" y="20" width="66" height="46" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="47" y="40" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">1. Strike</text>
          <text x="47" y="54" textAnchor="middle" fontSize="8" fontWeight="600" fill="#b45309">Clean earth</text>
          <path d="M82 43 L96 43" stroke="#d97706" strokeWidth="2.5" />
          <rect x="98" y="20" width="66" height="46" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="131" y="40" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">2. Wipe</text>
          <text x="131" y="54" textAnchor="middle" fontSize="8" fontWeight="600" fill="#b45309">Full Face</text>
          <path d="M166 43 L180 43" stroke="#d97706" strokeWidth="2.5" />
          <rect x="182" y="20" width="66" height="46" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="215" y="40" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">3. Wipe</text>
          <text x="215" y="54" textAnchor="middle" fontSize="8" fontWeight="600" fill="#b45309">Hands/Wrists</text>
          <text x="130" y="82" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#92400e">Used only when water is unavailable or harmful</text>
        </svg>
      )}

      {diagramKey === 'salah-qiyam' && (
        <svg viewBox="0 0 160 90" className="w-full h-full" aria-label="Qiyam standing posture">
          <circle cx="80" cy="18" r="9" fill="#059669" />
          <path d="M80 28 L80 56 M80 34 L68 44 L80 45 M80 34 L92 44 L80 45 M80 56 L72 78 M80 56 L88 78" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="80" y="88" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">Qiyam (Standing calmly)</text>
        </svg>
      )}

      {diagramKey === 'salah-ruku' && (
        <svg viewBox="0 0 180 90" className="w-full h-full" aria-label="Ruku bowing posture">
          <circle cx="62" cy="34" r="8.5" fill="#059669" />
          <path d="M70 36 L112 36 L112 74 M90 36 L104 54 L112 56" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M112 36 L118 74" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
          <line x1="48" y1="76" x2="140" y2="76" stroke="#94a3b8" strokeWidth="2" />
          <text x="90" y="87" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">Ruku (Level flat back, hands on knees)</text>
        </svg>
      )}

      {diagramKey === 'salah-sujood' && (
        <svg viewBox="0 0 180 90" className="w-full h-full" aria-label="Sujood prostration posture">
          <circle cx="54" cy="64" r="8" fill="#059669" />
          <path d="M62 62 L92 44 L120 66 L136 66" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M60 68 L74 68" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
          <line x1="34" y1="72" x2="152" y2="72" stroke="#94a3b8" strokeWidth="2" />
          <text x="90" y="85" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">Sujood (7 body bones touching floor)</text>
        </svg>
      )}

      {diagramKey === 'salah-qadah' && (
        <svg viewBox="0 0 180 90" className="w-full h-full" aria-label="Tashahhud sitting posture">
          <circle cx="88" cy="24" r="8.5" fill="#059669" />
          <path d="M88 34 L88 60 L64 68 L112 68" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M88 42 L106 56" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
          <line x1="40" y1="72" x2="140" y2="72" stroke="#94a3b8" strokeWidth="2" />
          <text x="90" y="86" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">Qa&rsquo;dah (Sitting calmly for Tashahhud)</text>
        </svg>
      )}

      {diagramKey === 'salah-salam' && (
        <svg viewBox="0 0 200 90" className="w-full h-full" aria-label="Ending Salam right and left">
          <circle cx="100" cy="40" r="16" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
          <path d="M76 40 L44 40" stroke="#059669" strokeWidth="3" markerEnd="url(#salamL)" />
          <path d="M124 40 L156 40" stroke="#059669" strokeWidth="3" markerEnd="url(#salamR)" />
          <text x="164" y="43" textAnchor="start" fontSize="9" fontWeight="800" fill="#065f46">1. Right</text>
          <text x="36" y="43" textAnchor="end" fontSize="9" fontWeight="800" fill="#065f46">2. Left</text>
          <text x="100" y="76" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">Assalamu Alaikum wa Rahmatullah</text>
          <defs>
            <marker id="salamR" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#059669" />
            </marker>
            <marker id="salamL" markerWidth="6" markerHeight="6" refX="2" refY="3" orient="auto">
              <path d="M6,0 L0,3 L6,6 Z" fill="#059669" />
            </marker>
          </defs>
        </svg>
      )}

      {diagramKey === 'jumuah-flow' && (
        <svg viewBox="0 0 280 90" className="w-full h-full" aria-label="Jumuah sequence diagram">
          {[
            { x: 12, label: 'Ghusl & Clean' },
            { x: 80, label: 'Khutbah 1 & 2' },
            { x: 148, label: '2 Fard (Aloud)' },
            { x: 216, label: 'Sunnah & Dua' },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y={24} width={56} height={38} rx="10" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
              <text x={b.x + 28} y={46} textAnchor="middle" fontSize="8" fontWeight="800" fill="#5b21b6">{b.label}</text>
              {i < 3 && <path d={`M ${b.x + 57} 43 L ${b.x + 67} 43`} stroke="#7c3aed" strokeWidth="2" />}
            </g>
          ))}
          <text x="140" y="80" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#5b21b6">Listen silently during both Khutbahs</text>
        </svg>
      )}

      {diagramKey === 'eid-takbeer' && (
        <svg viewBox="0 0 260 90" className="w-full h-full" aria-label="Eid extra Takbeers">
          <rect x="16" y="18" width="106" height="46" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="69" y="37" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">Rak&rsquo;ah 1</text>
          <text x="69" y="53" textAnchor="middle" fontSize="8" fontWeight="700" fill="#b45309">Extra Takbeers before Qira&rsquo;ah</text>
          <rect x="138" y="18" width="106" height="46" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="191" y="37" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">Rak&rsquo;ah 2</text>
          <text x="191" y="53" textAnchor="middle" fontSize="8" fontWeight="700" fill="#b45309">Extra Takbeers · Then Khutbah</text>
          <text x="130" y="82" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#92400e">6 extra (Hanafi) · 7 + 5 extra (Shafi&rsquo;i/Maliki/Hanbali)</text>
        </svg>
      )}

      {diagramKey === 'janazah-standing' && (
        <svg viewBox="0 0 280 90" className="w-full h-full" aria-label="Janazah 4 Takbeers standing only">
          {[
            { x: 10, t: 'Takbeer 1', d: 'Al-Fatihah' },
            { x: 78, t: 'Takbeer 2', d: 'Salawat (Durood)' },
            { x: 146, t: 'Takbeer 3', d: 'Dua for deceased' },
            { x: 214, t: 'Takbeer 4', d: 'Salam to end' },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y={18} width={58} height={44} rx="10" fill="#f1f5f9" stroke="#334155" strokeWidth="2" />
              <text x={b.x + 29} y={36} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">{b.t}</text>
              <text x={b.x + 29} y={51} textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#334155">{b.d}</text>
              {i < 3 && <path d={`M ${b.x + 59} 40 L ${b.x + 67} 40`} stroke="#334155" strokeWidth="2" />}
            </g>
          ))}
          <text x="140" y="81" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#1e293b">Standing only — NO Ruku and NO Sujood</text>
        </svg>
      )}

      {diagramKey === 'fasting-day' && (
        <svg viewBox="0 0 260 90" className="w-full h-full" aria-label="Fasting dawn to sunset timeline">
          <rect x="20" y="34" width="220" height="18" rx="9" fill="#e2e8f0" />
          <rect x="58" y="34" width="144" height="18" rx="9" fill="#f59e0b" />
          <circle cx="58" cy="43" r="8" fill="#0f172a" />
          <circle cx="202" cy="43" r="8" fill="#ea580c" />
          <text x="58" y="22" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">Fajr (Start)</text>
          <text x="130" y="46" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">Fast &amp; Guard Character</text>
          <text x="202" y="22" textAnchor="middle" fontSize="9" fontWeight="800" fill="#c2410c">Maghrib (Iftar)</text>
          <text x="130" y="76" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#475569">No food, drink or marital intimacy from true dawn to sunset</text>
        </svg>
      )}

      {diagramKey === 'zakat-calc' && (
        <svg viewBox="0 0 260 90" className="w-full h-full" aria-label="Zakat 2.5 percent calculation">
          <rect x="18" y="22" width="84" height="42" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="60" y="40" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#166534">Savings ≥ Nisab</text>
          <text x="60" y="54" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#15803d">Held 1 Lunar Year</text>
          <text x="118" y="48" textAnchor="middle" fontSize="16" fontWeight="900" fill="#16a34a">×</text>
          <rect x="132" y="22" width="52" height="42" rx="10" fill="#16a34a" />
          <text x="158" y="47" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">2.5%</text>
          <text x="196" y="48" textAnchor="middle" fontSize="16" fontWeight="900" fill="#16a34a">=</text>
          <rect x="208" y="22" width="40" height="42" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="228" y="47" textAnchor="middle" fontSize="9" fontWeight="900" fill="#92400e">Zakat</text>
          <text x="130" y="81" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#166534">Distributed to the 8 eligible categories (Surah at-Tawbah 9:60)</text>
        </svg>
      )}

      {diagramKey === 'hajj-tawaf' && (
        <svg viewBox="0 0 220 90" className="w-full h-full" aria-label="Tawaf counter-clockwise around the Kabah">
          <circle cx="110" cy="42" r="28" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 3" />
          <rect x="97" y="29" width="26" height="26" rx="3" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
          <path d="M138 42 L134 32 L144 35 Z" fill="#0284c7" />
          <path d="M82 42 L86 52 L76 49 Z" fill="#0284c7" />
          <text x="110" y="82" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#0369a1">7 counter-clockwise circuits starting at Black Stone</text>
        </svg>
      )}

      {diagramKey === 'hajj-sai' && (
        <svg viewBox="0 0 240 90" className="w-full h-full" aria-label="Sai walking between Safa and Marwah">
          <path d="M26 58 Q48 22 70 58 Z" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <text x="48" y="72" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">Safa</text>
          <path d="M170 58 Q192 22 214 58 Z" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <text x="192" y="72" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">Marwah</text>
          <path d="M74 42 L164 42" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 3" markerEnd="url(#saiArrow)" />
          <text x="120" y="34" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0369a1">7 walks (ends at Marwah)</text>
          <defs>
            <marker id="saiArrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0284c7" />
            </marker>
          </defs>
        </svg>
      )}
    </div>
  );
};

export default PracticeStepDiagram;
