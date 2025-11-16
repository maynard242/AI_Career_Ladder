
import { ClipboardCheck, AlertTriangle, Rocket } from 'lucide-react';

export default function Slide11() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-emerald-500/30">
          <h1 className="text-6xl font-bold text-white mb-2">Technical Lead to Manager Transition</h1>
          <h2 className="text-3xl opacity-80">From Individual Contributor to People Leader</h2>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-row gap-6 px-12 py-6">
          {/* Readiness Assessment */}
          <div className="flex-1 bg-slate-800/80 rounded-xl p-6 border-l-4 border-emerald-500 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <ClipboardCheck size={40} className="text-emerald-400" />
              <h2 className="text-3xl font-bold text-emerald-400">Are You Ready?</h2>
            </div>
            
            <div className="space-y-4 text-base">
              <div>
                <h3 className="text-xl font-bold mb-2 text-emerald-300">Motivation</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">✓</span><p>Energized by helping others succeed</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">✓</span><p>Focus on organizational impact over individual glory</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">✓</span><p>Excited about team building & people development</p></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-2 text-emerald-300">Demonstrated Skills</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">✓</span><p>Successfully mentored junior team members</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">✓</span><p>Led cross-functional projects</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">✓</span><p>Resolved team conflicts constructively</p></li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2 text-emerald-300">Organizational Readiness</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">✓</span><p>Management opportunity is available</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">✓</span><p>Strong support from your current manager</p></li>
                </ul>
              </div>
              
              <div className="bg-red-900/30 rounded-lg p-3 mt-auto">
                <h3 className="text-lg font-bold mb-1 text-red-400">Red Flags</h3>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-1">⚠</span><p>Seeking title/compensation only</p></li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-1">⚠</span><p>Unwilling to reduce hands-on coding</p></li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-1">⚠</span><p>Uncomfortable with people issues</p></li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Challenges and Solutions */}
          <div className="flex-1 bg-slate-800/80 rounded-xl p-6 border-l-4 border-amber-500 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <AlertTriangle size={40} className="text-amber-400" />
              <h2 className="text-3xl font-bold text-amber-400">Common Challenges</h2>
            </div>
            
            <div className="space-y-3 text-base flex-grow">
              <div className="bg-amber-900/20 rounded-lg p-3">
                <h4 className="text-lg font-bold">Identity shift: 'doer' to 'enabler'</h4>
                <p className="text-base">Redefine success as team outcomes. Celebrate their wins.</p>
              </div>
              <div className="bg-amber-900/20 rounded-lg p-3">
                <h4 className="text-lg font-bold">Letting go of technical work</h4>
                <p className="text-base">Start by reserving 20% time for tech tasks, then delegate more.</p>
              </div>
              <div className="bg-amber-900/20 rounded-lg p-3">
                <h4 className="text-lg font-bold">Managing former peers</h4>
                <p className="text-base">Discuss new dynamics openly. Build trust through transparency.</p>
              </div>
              <div className="bg-amber-900/20 rounded-lg p-3">
                <h4 className="text-lg font-bold">Handling performance issues</h4>
                <p className="text-base">Seek mentorship from experienced managers and partner with HR.</p>
              </div>
              <div className="bg-amber-900/20 rounded-lg p-3">
                <h4 className="text-lg font-bold">Imposter syndrome</h4>
                <p className="text-base">It's normal. Find a mentor and remember you were chosen for a reason.</p>
              </div>
              <div className="bg-amber-900/20 rounded-lg p-3">
                <h4 className="text-lg font-bold">Time management</h4>
                <p className="text-base">Prioritize ruthlessly. Block time for 1-on-1s. Delegate and say no.</p>
              </div>
            </div>
          </div>
          
          {/* Success Framework */}
          <div className="flex-1 bg-slate-800/80 rounded-xl p-6 border-l-4 border-emerald-600 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <Rocket size={40} className="text-emerald-400" />
              <h2 className="text-3xl font-bold text-emerald-400">First 90 Days</h2>
            </div>
            
            <div className="space-y-4 text-base flex-grow">
              <div>
                <h3 className="text-xl font-bold mb-2 text-emerald-300">Month 1: Listen & Learn</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Hold 1-on-1s with each team member</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Understand team dynamics and projects</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Clarify expectations with your manager</p></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-2 text-emerald-300">Month 2: Build & Align</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Establish team cadence and align on goals</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Identify and execute quick wins</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Begin delegating more effectively</p></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-2 text-emerald-300">Month 3: Lead & Deliver</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Drive team toward key milestones</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Provide meaningful performance feedback</p></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span><p>Reflect on learnings and adjust your style</p></li>
                </ul>
              </div>
              
              <div className="bg-emerald-900/30 rounded-lg p-3 mt-auto">
                <h4 className="text-lg font-bold mb-2 text-emerald-300">Essential Skills</h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                  <span>• Active listening</span>
                  <span>• Strategic thinking</span>
                  <span>• Giving feedback</span>
                  <span>• Conflict resolution</span>
                  <span>• Delegation</span>
                  <span>• Coaching mindset</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-12 py-2">
          <p className="text-base opacity-50">11</p>
        </div>
      </div>
    </div>
  );
}
