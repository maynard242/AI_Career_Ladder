
import { Trophy, Gem, Sparkles, Crown, Info } from 'lucide-react';

export default function Slide9() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-6 border-b border-amber-600/30">
          <h1 className="text-6xl font-bold text-white mb-2">Executive Level (L9-L11)</h1>
          <h2 className="text-3xl opacity-80">Distinguished Engineer, Fellow & Senior Fellow</h2>
        </div>
        
        {/* Distinguished Levels */}
        <div className="flex-1 grid grid-cols-3 gap-6 px-16 py-8">
          {/* L9 - Distinguished Engineer */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-amber-500 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="text-5xl font-bold text-amber-500">L9</span>
              <Gem size={40} className="text-amber-500" />
            </div>
            <div className="space-y-4 flex-1">
              <div>
                <h2 className="text-2xl font-bold">Distinguished Engineer</h2>
                <p className="text-base text-amber-400">20+ years • Sr. Director Influence</p>
              </div>
              <div className="bg-amber-900/30 rounded-lg p-3">
                <h4 className="font-semibold text-amber-300 mb-1">Core Mandate</h4>
                <p className="text-base">Drive breakthrough innovations with cross-org and industry impact.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Expected Impact</h3>
                <ul className="space-y-1 text-base">
                  <li>• Fundamentally change organizational capabilities.</li>
                  <li>• Attract world-class talent through reputation.</li>
                  <li>• Shape vendor and technology ecosystem.</li>
                </ul>
              </div>
              <div className="bg-amber-900/20 rounded-lg p-3 mt-auto">
                <h4 className="font-semibold text-amber-300 mb-1 text-sm">Examples</h4>
                <p className="text-xs">Foundational AI research, agency-wide data architecture, breakthrough algorithms.</p>
              </div>
            </div>
          </div>
          
          {/* L10 - Fellow */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-amber-600 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="text-5xl font-bold text-amber-600">L10</span>
              <Sparkles size={40} className="text-amber-600" />
            </div>
            <div className="space-y-4 flex-1">
              <div>
                <h2 className="text-2xl font-bold">Fellow / AI Fellow</h2>
                <p className="text-base text-amber-500">25+ years • VP Influence</p>
              </div>
              <div className="bg-amber-900/30 rounded-lg p-3">
                <h4 className="font-semibold text-amber-300 mb-1">Core Mandate</h4>
                <p className="text-base">Shape industry direction and establish technical legacy.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Expected Impact</h3>
                <ul className="space-y-1 text-base">
                  <li>• Create or fundamentally advance technical fields.</li>
                  <li>• Deliver innovations with societal impact.</li>
                  <li>• Establish organization as a technical leader.</li>
                </ul>
              </div>
              <div className="bg-amber-900/20 rounded-lg p-3 mt-auto">
                <h4 className="font-semibold text-amber-300 mb-1 text-sm">Examples</h4>
                <p className="text-xs">Pioneering AI safety, foundational ML research, industry-standard architectures.</p>
              </div>
            </div>
          </div>
          
          {/* L11 - Senior Fellow */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-amber-700 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="text-5xl font-bold text-amber-700">L11</span>
              <Crown size={40} className="text-amber-700" />
            </div>
            <div className="space-y-4 flex-1">
              <div>
                <h2 className="text-2xl font-bold">Senior Fellow</h2>
                <p className="text-base text-amber-600">30+ years • SVP Influence</p>
              </div>
              <div className="bg-amber-900/30 rounded-lg p-3">
                <h4 className="font-semibold text-amber-300 mb-1">Core Mandate</h4>
                <p className="text-base">Define multi-generational legacy and transform industries.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Expected Impact</h3>
                <ul className="space-y-1 text-base">
                  <li>• Define eras of technological progress.</li>
                  <li>• Create lasting frameworks used globally.</li>
                  <li>• Inspire generations of professionals.</li>
                </ul>
              </div>
              <div className="bg-amber-900/20 rounded-lg p-3 mt-auto">
                <h4 className="font-semibold text-amber-300 mb-1 text-sm">Examples</h4>
                <p className="text-xs">Foundational AI/ML algorithms, transformational gov frameworks, global research.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Reality Check */}
        <div className="flex-none bg-slate-700/50 rounded-lg mx-16 mb-6 p-4">
          <div className="flex items-center justify-center gap-4">
            <Info size={28} className="text-blue-400" />
            <p className="text-lg">
              In Practice: Most agencies will have 0-2 people at L9+. These levels recognize once-in-a-generation talent.
            </p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 pb-4 pt-2">
          <p className="text-base opacity-50">9</p>
        </div>
      </div>
    </div>
  );
}
