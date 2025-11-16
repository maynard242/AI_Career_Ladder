
import { Code, Users, ArrowLeftRight } from 'lucide-react';

export default function Slide3() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8">
          <h1 className="text-6xl font-bold text-white mb-2">Career Track Overview</h1>
          <h2 className="text-3xl opacity-80">Individual Contributor vs Management Paths</h2>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-6 px-16 pb-8">
          {/* Track Comparison */}
          <div className="grid grid-cols-2 gap-8 flex-1">
            {/* IC Track */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-blue-500 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <Code size={40} className="text-blue-400" />
                <h2 className="text-4xl font-bold text-blue-400">Individual Contributor (IC)</h2>
              </div>
              
              <p className="text-xl mb-4 opacity-90">Focus on technical excellence and deep specialization.</p>
              
              <div className="space-y-4 flex-grow">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Focus Areas</h3>
                  <ul className="space-y-1 text-lg">
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span>Technical Leadership & Architecture</li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span>Research & Innovation</li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span>Deep Domain Expertise & Mentorship</li>
                  </ul>
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-2">Key Roles</h3>
                  <div className="space-y-1 text-lg">
                    <p><span className="bg-blue-500 text-white px-2 py-0.5 rounded text-sm mr-2">L3-L4</span>Data Scientist I/II</p>
                    <p><span className="bg-blue-600 text-white px-2 py-0.5 rounded text-sm mr-2">L5</span>Senior Data Scientist</p>
                    <p><span className="bg-blue-700 text-white px-2 py-0.5 rounded text-sm mr-2">L6</span>Staff Data Scientist</p>
                    <p><span className="bg-purple-600 text-white px-2 py-0.5 rounded text-sm mr-2">L7</span>Senior Staff Scientist</p>
                    <p><span className="bg-purple-700 text-white px-2 py-0.5 rounded text-sm mr-2">L8</span>Principal Scientist</p>
                    <p><span className="bg-amber-600 text-white px-2 py-0.5 rounded text-sm mr-2">L9+</span>Distinguished/Fellow</p>
                  </div>
                </div>
                
                <div className="bg-blue-900/30 rounded-lg p-3 mt-auto">
                  <p className="text-base italic">Influence through technical depth, innovation, and architecture.</p>
                </div>
              </div>
            </div>
            
            {/* Management Track */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-emerald-500 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <Users size={40} className="text-emerald-400" />
                <h2 className="text-4xl font-bold text-emerald-400">Management</h2>
              </div>
              
              <p className="text-xl mb-4 opacity-90">Focus on people leadership and organizational impact.</p>
              
              <div className="space-y-4 flex-grow">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Focus Areas</h3>
                  <ul className="space-y-1 text-lg">
                    <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span>Team Building & Development</li>
                    <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span>Strategic Planning & Execution</li>
                    <li className="flex items-start gap-2"><span className="text-emerald-400 mt-1">•</span>Stakeholder Management & Vision</li>
                  </ul>
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-2">Key Roles</h3>
                  <div className="space-y-1 text-lg">
                    <p><span className="bg-emerald-500 text-white px-2 py-0.5 rounded text-sm mr-2">L5-L6</span>Tech Lead / Manager</p>
                    <p><span className="bg-emerald-600 text-white px-2 py-0.5 rounded text-sm mr-2">L7</span>Senior Manager</p>
                    <p><span className="bg-emerald-700 text-white px-2 py-0.5 rounded text-sm mr-2">L8</span>Director</p>
                    <p><span className="bg-emerald-800 text-white px-2 py-0.5 rounded text-sm mr-2">L9</span>Senior Director</p>
                    <p><span className="bg-emerald-900 text-white px-2 py-0.5 rounded text-sm mr-2">L10+</span>VP / SVP</p>
                  </div>
                </div>
                
                <div className="bg-emerald-900/30 rounded-lg p-3 mt-auto">
                  <p className="text-base italic">Influence through team size, organizational scope, and strategy.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Key Insight */}
          <div className="bg-purple-600/30 rounded-xl p-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-1">
              <ArrowLeftRight size={28} className="text-purple-400" />
              <h3 className="text-xl font-bold text-purple-400">Key Insight: Flexible Paths</h3>
            </div>
            <p className="text-lg">Paths are flexible. Transitions are encouraged based on interests and organizational needs.</p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">3</p>
        </div>
      </div>
    </div>
  );
}
