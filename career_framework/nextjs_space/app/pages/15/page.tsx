
import { ClipboardCheck, Calendar, BarChart3, Scale } from 'lucide-react';

export default function Slide15() {
  return (
    <div className="relative w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white flex flex-col">
      {/* Header */}
      <div className="flex-none text-center py-8 border-b border-amber-500/30">
        <h1 className="text-6xl font-bold text-white mb-2">Assessment & Progression</h1>
        <h2 className="text-3xl opacity-80">A Fair and Transparent Framework</h2>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 grid grid-cols-2 gap-8 px-12 py-4 overflow-hidden">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          {/* Assessment Criteria */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-amber-500 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <ClipboardCheck size={40} className="text-amber-400" />
              <h2 className="text-3xl font-bold text-amber-400">Promotion Readiness</h2>
            </div>
            <div className="bg-amber-900/30 rounded-lg p-3 mb-4">
              <p className="text-lg font-semibold text-amber-300">Core Principle: Consistent operation at the target level for 6-12 months.</p>
            </div>
            <div className="space-y-3 text-lg">
              <div>
                <h4 className="text-xl font-bold text-amber-300">Technical Excellence</h4>
                <ul className="list-disc list-inside text-base">
                  <li>Demonstrated expertise at target level</li>
                  <li>Quality and impact of technical deliverables</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-bold text-amber-300">Impact & Scope</h4>
                <ul className="list-disc list-inside text-base">
                  <li>Scope of influence matches target level</li>
                  <li>Measurable impact on business outcomes</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-bold text-amber-300">Leadership & Collaboration</h4>
                <ul className="list-disc list-inside text-base">
                  <li>Effective collaboration and mentorship</li>
                  <li>Driving consensus and alignment</li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Process Timeline */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-emerald-500 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <Calendar size={40} className="text-emerald-400" />
              <h2 className="text-3xl font-bold text-emerald-400">Promotion Process</h2>
            </div>
            <div className="space-y-2 text-base">
              <p><strong className="text-emerald-300">1. Self-Assessment (Ongoing):</strong> Reflect on accomplishments and growth.</p>
              <p><strong className="text-emerald-300">2. Manager Discussion (Quarterly):</strong> Discuss progression and gaps.</p>
              <p><strong className="text-emerald-300">3. Promotion Packet:</strong> Manager prepares case with evidence.</p>
              <p><strong className="text-emerald-300">4. Calibration (Annual):</strong> Leadership reviews all candidates.</p>
              <p><strong className="text-emerald-300">5. Decision & Communication:</strong> Decisions are shared post-calibration.</p>
            </div>
          </div>
        </div>
        
        {/* Right Column */}
        <div className="flex flex-col gap-6">
          {/* Evaluation Framework */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-blue-500 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <BarChart3 size={40} className="text-blue-400" />
              <h2 className="text-3xl font-bold text-blue-400">Performance Scale</h2>
            </div>
            <div className="space-y-3 text-base">
              <div className="bg-green-900/30 p-2 rounded-md">
                <h4 className="font-bold text-green-400">Exceeds Expectations</h4>
                <p>Consistently operating above current level. Ready for promotion.</p>
              </div>
              <div className="bg-blue-900/30 p-2 rounded-md">
                <h4 className="font-bold text-blue-400">Meets Expectations</h4>
                <p>Fully meeting all requirements of the current level.</p>
              </div>
              <div className="bg-amber-900/30 p-2 rounded-md">
                <h4 className="font-bold text-amber-400">Developing</h4>
                <p>Progressing, but not yet fully meeting all expectations.</p>
              </div>
              <div className="bg-red-900/30 p-2 rounded-md">
                <h4 className="font-bold text-red-400">Needs Improvement</h4>
                <p>Not meeting core requirements of the role.</p>
              </div>
            </div>
          </div>

          {/* Calibration Guidance */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-purple-500 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <Scale size={40} className="text-purple-400" />
              <h2 className="text-3xl font-bold text-purple-400">Calibration Practices</h2>
            </div>
            <p className="text-lg italic text-purple-300 mb-3">Purpose: Ensure fairness, consistency, and reduce bias.</p>
            <div className="grid grid-cols-2 gap-x-4 text-base">
              <div>
                <h3 className="text-xl font-bold mb-2 text-purple-300">Principles</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Compare to criteria, not people</li>
                  <li>Require concrete evidence</li>
                  <li>Challenge potential biases</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-red-400">Red Flags</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Demographic patterns in ratings</li>
                  <li>Lack of specific evidence</li>
                  <li>Recency bias</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="flex-none text-right px-12 py-2">
        <p className="text-base opacity-50">15</p>
      </div>
    </div>
  );
}
