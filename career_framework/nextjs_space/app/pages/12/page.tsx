
import { Building, Briefcase, Building2, Crown } from 'lucide-react';

export default function Slide12() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-emerald-600/30">
          <h1 className="text-6xl font-bold text-white mb-2">Senior Manager to Director Path</h1>
          <h2 className="text-3xl opacity-80">Strategic Leadership & Org. Transformation (L7-L9)</h2>
        </div>
        
        {/* Context Banner */}
        <div className="flex-none bg-emerald-600/30 rounded-lg mx-16 mt-6 mb-4 p-4 border border-emerald-600/30">
          <div className="flex items-center gap-4 mb-2">
            <Building size={40} className="text-emerald-400" />
            <h2 className="text-3xl font-bold text-white">The Director Leadership Level</h2>
          </div>
          <p className="text-xl mb-2">Directors (L7-L9) are senior leaders who translate executive vision into team action, owning strategy, resource allocation, and long-term vision.</p>
          <div className="bg-amber-600/30 rounded-lg p-2">
            <p className="text-lg font-semibold text-amber-400">Key Shift: From managing teams to managing managers and organizational strategy.</p>
          </div>
        </div>
        
        {/* Director Levels */}
        <div className="flex-1 grid grid-cols-3 gap-6 px-16 pb-4">
          {/* L7-L8 Director */}
          <div className="bg-slate-800/80 rounded-xl p-4 border-l-4 border-emerald-600 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-emerald-600">L7-L8</span>
                <div>
                  <h2 className="text-2xl font-bold">Director, AI/ML</h2>
                  <p className="text-base text-emerald-500">30-50 people</p>
                </div>
              </div>
              <Briefcase size={36} className="text-emerald-600" />
            </div>
            <div className="space-y-3 text-base">
              <div className="bg-emerald-900/30 rounded-lg p-2">
                <h4 className="font-semibold text-emerald-300">Core Mandate</h4>
                <p>Own strategy and execution for a major function.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Key Focus Areas</h3>
                <ul className="space-y-1">
                  <li>• Define multi-year technical & org strategy</li>
                  <li>• Build and manage teams of managers</li>
                  <li>• Own department budget and resource planning</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Success Metrics</h3>
                <ul className="space-y-1">
                  <li>• Department delivers on strategic objectives</li>
                  <li>• Strong talent pipeline with low attrition</li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* L8-L9 Senior Director */}
          <div className="bg-slate-800/80 rounded-xl p-4 border-l-4 border-emerald-700 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-emerald-700">L8-L9</span>
                <div>
                  <h2 className="text-2xl font-bold">Senior Director</h2>
                  <p className="text-base text-emerald-600">50-100+ people</p>
                </div>
              </div>
              <Building2 size={36} className="text-emerald-700" />
            </div>
            <div className="space-y-3 text-base">
              <div className="bg-emerald-900/30 rounded-lg p-2">
                <h4 className="font-semibold text-emerald-300">Core Mandate</h4>
                <p>Drive strategic vision for a major organizational pillar.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Key Focus Areas</h3>
                <ul className="space-y-1">
                  <li>• Set direction for multiple related functions</li>
                  <li>• Lead organization through major transformations</li>
                  <li>• Partner with C-suite on strategic planning</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Success Metrics</h3>
                <ul className="space-y-1">
                  <li>• Strategic transformation objectives achieved</li>
                  <li>• Multiple directors developed and promoted</li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* L9-L10 VP/SVP */}
          <div className="bg-slate-800/80 rounded-xl p-4 border-l-4 border-emerald-800 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-emerald-800">L9-L10</span>
                <div>
                  <h2 className="text-2xl font-bold">VP / Senior VP</h2>
                  <p className="text-base text-emerald-700">100-500+ people</p>
                </div>
              </div>
              <Crown size={36} className="text-emerald-800" />
            </div>
            <div className="space-y-3 text-base">
              <div className="bg-emerald-900/30 rounded-lg p-2">
                <h4 className="font-semibold text-emerald-300">Core Mandate</h4>
                <p>Shape org strategy and drive enterprise transformation.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Key Focus Areas</h3>
                <ul className="space-y-1">
                  <li>• Define long-term vision for a major business area</li>
                  <li>• Lead portfolio of organizations toward unified goals</li>
                  <li>• Partner with CEO and board on company strategy</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Success Metrics</h3>
                <ul className="space-y-1">
                  <li>• Business objectives consistently achieved</li>
                  <li>• Strong succession pipeline for executive roles</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">12</p>
        </div>
      </div>
    </div>
  );
}
