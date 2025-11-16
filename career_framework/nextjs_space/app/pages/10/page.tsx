
import { Users, Users2 } from 'lucide-react';

export default function Slide10() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-10 border-b border-emerald-500/30">
          <h1 className="text-6xl font-bold text-white mb-2">Management Track Overview</h1>
          <h2 className="text-3xl opacity-80">People leadership and organizational impact</h2>
        </div>
        
        {/* Management Levels */}
        <div className="flex-1 grid grid-cols-2 gap-8 p-12">
          {/* L5-L6 Tech Lead / Manager */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-emerald-500 flex flex-col">
            <div className="flex-none">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-bold text-emerald-500">L5-L6</span>
                  <div>
                    <h2 className="text-3xl font-bold">Engineering Manager</h2>
                    <p className="text-lg text-emerald-400">3-7 reports • 5-10 yrs exp.</p>
                  </div>
                </div>
                <Users2 size={40} className="text-emerald-500" />
              </div>
              <div className="bg-emerald-900/30 rounded-lg p-3 mb-4">
                <p className="text-base font-semibold">Entry Context: First line management role, often for senior ICs transitioning to management.</p>
              </div>
            </div>
            
            <div className="flex-1 space-y-4 text-lg">
              <div>
                <h3 className="text-2xl font-bold mb-2">Core Responsibilities</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">▪</span><span>Manage team operations and sprint execution.</span></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">▪</span><span>Conduct 1-on-1s, provide feedback, and support career growth.</span></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">▪</span><span>Hire, onboard, and retain team members.</span></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-2">Success Metrics</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">✓</span><span>Team consistently delivers on commitments.</span></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">✓</span><span>High team engagement and low attrition.</span></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">✓</span><span>Direct reports show clear growth.</span></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-2 text-amber-400">Key Challenges</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-amber-400 mt-1.5">▪</span><span>Balancing technical work with management duties.</span></li>
                  <li className="flex items-start gap-2"><span className="text-amber-400 mt-1.5">▪</span><span>Transitioning from peer to manager.</span></li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* L6-L7 Senior Manager */}
          <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-emerald-600 flex flex-col">
            <div className="flex-none">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-bold text-emerald-600">L6-L7</span>
                  <div>
                    <h2 className="text-3xl font-bold">Senior Manager</h2>
                    <p className="text-lg text-emerald-500">7-12 reports • 8-12 yrs exp.</p>
                  </div>
                </div>
                <Users size={40} className="text-emerald-600" />
              </div>
              <div className="bg-emerald-900/30 rounded-lg p-3 mb-4">
                <p className="text-base font-semibold">Progression Context: Experienced manager ready for a larger team and more strategic scope.</p>
              </div>
            </div>
            
            <div className="flex-1 space-y-4 text-lg">
              <div>
                <h3 className="text-2xl font-bold mb-2">Core Responsibilities</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">▪</span><span>Manage multiple teams or a larger single team.</span></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">▪</span><span>Drive team strategy and own hiring plans.</span></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">▪</span><span>Develop future managers and senior ICs.</span></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-2">Success Metrics</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">✓</span><span>Multiple teams delivering successfully.</span></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">✓</span><span>Developing future managers from the team.</span></li>
                  <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1.5">✓</span><span>Effective resource and budget management.</span></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-2 text-amber-400">Key Challenges</h3>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2"><span className="text-amber-400 mt-1.5">▪</span><span>Managing other managers and tech leads.</span></li>
                  <li className="flex items-start gap-2"><span className="text-amber-400 mt-1.5">▪</span><span>Operating more strategically, less tactically.</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-12 pb-4">
          <p className="text-base opacity-50">10</p>
        </div>
      </div>
    </div>
  );
}
