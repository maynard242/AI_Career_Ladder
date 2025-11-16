
import { Zap, Database, Cpu } from 'lucide-react';

export default function Slide7() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-purple-500/30">
          <h1 className="text-6xl font-bold text-white mb-2">Senior Level (L6) - Staff Data Scientist / AI Engineer</h1>
          <h2 className="text-3xl opacity-80">Multi-team technical leadership and strategic influence</h2>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-6 px-16 py-6 overflow-hidden">
          {/* Context Banner */}
          <div className="bg-purple-500/30 rounded-xl p-4 border border-purple-500/30">
            <div className="flex items-center gap-4 mb-2">
              <Zap size={40} className="text-purple-400" />
              <h2 className="text-3xl font-bold text-white">The Staff-Level Transition</h2>
            </div>
            <p className="text-lg mb-2">Staff level (L6) marks a transition to technical leadership, driving strategy and influencing architecture across multiple teams. It requires deep technical expertise and broad organizational impact.</p>
            <div className="bg-amber-600/30 rounded-lg p-2">
              <p className="text-lg font-semibold text-amber-400 text-center">Unlike L5 (team-level impact), L6 professionals operate across teams and influence department-wide technical decisions.</p>
            </div>
          </div>
          
          {/* Role Profiles */}
          <div className="grid grid-cols-2 gap-8 flex-1 overflow-hidden">
            {/* Staff Data Scientist */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-purple-500 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-bold text-purple-500">L6</span>
                  <div>
                    <h2 className="text-3xl font-bold">Staff Data Scientist</h2>
                    <p className="text-lg text-purple-400">8-12 years experience</p>
                  </div>
                </div>
                <Database size={40} className="text-purple-500" />
              </div>
              
              <div className="space-y-3 text-base">
                <div className="bg-purple-900/20 rounded-lg p-3">
                  <p className="font-semibold">Core Focus: Advanced analytics, ML research-to-production, data strategy</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Core Responsibilities</h3>
                  <ul className="space-y-1">
                    <li>• Architect complex ML initiatives & define data strategy.</li>
                    <li>• Establish best practices and technical standards.</li>
                    <li>• Mentor scientists & represent data science in leadership.</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Technical Excellence</h3>
                  <ul className="space-y-1">
                    <li>• Expert in ML/DL, optimization, and causal inference.</li>
                    <li>• Proven record of production ML systems at scale.</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Organizational Impact</h3>
                  <ul className="space-y-1">
                    <li>• Influence spans multiple teams, driving key tech decisions.</li>
                    <li>• Recognized as go-to expert; contributes to hiring strategy.</li>
                  </ul>
                </div>
                
                <div className="bg-purple-900/30 rounded-lg p-3 mt-auto">
                  <h4 className="font-semibold text-purple-300 mb-1">Success Indicators</h4>
                  <p className="text-sm">Multi-team project success; wide standard adoption; recognized org-level expert.</p>
                </div>
              </div>
            </div>
            
            {/* Staff AI Engineer */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-purple-500 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-bold text-purple-500">L6</span>
                  <div>
                    <h2 className="text-3xl font-bold">Staff AI Engineer</h2>
                    <p className="text-lg text-purple-400">8-12 years experience</p>
                  </div>
                </div>
                <Cpu size={40} className="text-purple-500" />
              </div>
              
              <div className="space-y-3 text-base">
                <div className="bg-purple-900/20 rounded-lg p-3">
                  <p className="font-semibold">Core Focus: ML infrastructure, production systems, AI platform engineering</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Core Responsibilities</h3>
                  <ul className="space-y-1">
                    <li>• Design and build scalable ML infrastructure and platforms.</li>
                    <li>• Drive ML system architecture & establish MLOps practices.</li>
                    <li>• Lead initiatives to optimize the end-to-end ML lifecycle.</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Technical Excellence</h3>
                  <ul className="space-y-1">
                    <li>• Expert in distributed systems, ML infra, & serving frameworks.</li>
                    <li>• Strong system design skills for performance and cost.</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Organizational Impact</h3>
                  <ul className="space-y-1">
                    <li>• Infra and designs adopted as organizational standards.</li>
                    <li>• Enables teams via robust platforms, reducing time-to-production.</li>
                  </ul>
                </div>
                
                <div className="bg-purple-900/30 rounded-lg p-3 mt-auto">
                  <h4 className="font-semibold text-purple-300 mb-1">Success Indicators</h4>
                  <p className="text-sm">Platform adoption; infra reliability; reduced deployment friction; efficiency gains.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">7</p>
        </div>
      </div>
    </div>
  );
}
