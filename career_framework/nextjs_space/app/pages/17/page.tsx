
import { Calendar, Key, AlertTriangle } from 'lucide-react';

export default function Slide17() {
  return (
    <div className="relative w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white flex flex-col">
      {/* Header */}
      <div className="flex-none text-center py-8 border-b border-purple-500/30">
        <h1 className="text-5xl font-bold text-white mb-2">Implementation Roadmap</h1>
        <h2 className="text-2xl opacity-80">Phased rollout plan for career framework adoption</h2>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col px-12 py-6 space-y-6 overflow-hidden">
        
        {/* Timeline Section */}
        <div className="flex-none">
          <div className="flex items-center gap-4 mb-4">
            <Calendar size={36} className="text-purple-400" />
            <h2 className="text-3xl font-bold text-purple-400">12-Month Implementation Plan</h2>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            {/* Phase 1 */}
            <div className="bg-slate-800/80 rounded-lg p-4 border-t-4 border-blue-500 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-blue-400">Phase 1: Foundation</h3>
                <span className="bg-blue-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">Q1</span>
              </div>
              <p className="text-sm text-blue-300 mb-2">Months 1-3</p>
              <div className="space-y-2 text-sm">
                <h4 className="font-bold">Key Activities:</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>Finalize framework & materials</li>
                  <li>Train HR & managers</li>
                  <li>Conduct initial level mapping</li>
                </ul>
                <h4 className="font-bold text-blue-300">Success:</h4>
                <p>100% managers trained, all employees mapped.</p>
              </div>
            </div>
            
            {/* Phase 2 */}
            <div className="bg-slate-800/80 rounded-lg p-4 border-t-4 border-emerald-500 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-emerald-400">Phase 2: Calibration</h3>
                <span className="bg-emerald-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">Q2</span>
              </div>
              <p className="text-sm text-emerald-300 mb-2">Months 4-6</p>
              <div className="space-y-2 text-sm">
                <h4 className="font-bold">Key Activities:</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>Conduct calibration sessions</li>
                  <li>Address compensation gaps</li>
                  <li>Develop individual development plans (IDPs)</li>
                </ul>
                <h4 className="font-bold text-emerald-300">Success:</h4>
                <p>Calibration complete, comp adjustments budgeted.</p>
              </div>
            </div>
            
            {/* Phase 3 */}
            <div className="bg-slate-800/80 rounded-lg p-4 border-t-4 border-purple-500 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-purple-400">Phase 3: Ops</h3>
                <span className="bg-purple-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">Q3</span>
              </div>
              <p className="text-sm text-purple-300 mb-2">Months 7-9</p>
              <div className="space-y-2 text-sm">
                <h4 className="font-bold">Key Activities:</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>Execute first full promotion cycle</li>
                  <li>Launch career development programs</li>
                  <li>Implement new hiring guidelines</li>
                </ul>
                <h4 className="font-bold text-purple-300">Success:</h4>
                <p>Promotion cycle completed, programs launched.</p>
              </div>
            </div>
            
            {/* Phase 4 */}
            <div className="bg-slate-800/80 rounded-lg p-4 border-t-4 border-amber-500 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-amber-400">Phase 4: Optimize</h3>
                <span className="bg-amber-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">Q4</span>
              </div>
              <p className="text-sm text-amber-300 mb-2">Months 10-12</p>
              <div className="space-y-2 text-sm">
                <h4 className="font-bold">Key Activities:</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>Gather feedback from all staff</li>
                  <li>Analyze promotion outcomes</li>
                  <li>Refine framework & plan for Year 2</li>
                </ul>
                <h4 className="font-bold text-amber-300">Success:</h4>
                <p>Framework satisfaction &gt;75%, equitable outcomes.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Success Factors and Risk Mitigation */}
        <div className="flex-1 grid grid-cols-2 gap-6">
          {/* Critical Success Factors */}
          <div className="bg-slate-800/80 rounded-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center gap-4 mb-4">
              <Key size={32} className="text-blue-400" />
              <h2 className="text-2xl font-bold text-blue-400">Keys to Success</h2>
            </div>
            <ul className="space-y-2 text-base">
              <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">✓</span><p>Executive sponsorship & visible commitment</p></li>
              <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">✓</span><p>Comprehensive manager training & support</p></li>
              <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">✓</span><p>Clear, frequent, and transparent communication</p></li>
              <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">✓</span><p>Fair, data-driven calibration process</p></li>
            </ul>
          </div>
          
          {/* Risk Mitigation */}
          <div className="bg-slate-800/80 rounded-lg p-6 border-l-4 border-amber-500">
            <div className="flex items-center gap-4 mb-4">
              <AlertTriangle size={32} className="text-amber-400" />
              <h2 className="text-2xl font-bold text-amber-400">Risks & Mitigation</h2>
            </div>
            <div className="space-y-3">
              <div className="bg-amber-900/20 rounded-md p-2">
                <h4 className="text-base font-bold">Resistance to change</h4>
                <p className="text-sm">Mitigation: Extensive communication, training, and clear benefits messaging.</p>
              </div>
              <div className="bg-amber-900/20 rounded-md p-2">
                <h4 className="text-base font-bold">Inconsistent application</h4>
                <p className="text-sm">Mitigation: Strong calibration process and regular audits for consistency.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="flex-none text-right px-16 py-2">
        <p className="text-sm opacity-50">17</p>
      </div>
    </div>
  );
}
