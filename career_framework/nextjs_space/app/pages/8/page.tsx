
import { Crown, Star, Award, ChevronUp } from 'lucide-react';

export default function Slide8() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-6 border-b border-purple-700/30">
          <h1 className="text-6xl font-bold text-white mb-2">Principal Level (L7-L8)</h1>
          <h2 className="text-3xl opacity-80">Senior Staff & Principal - Organizational Technical Leaders</h2>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden px-16 py-4 space-y-4">
          
          {/* Context Banner */}
          <div className="flex-none bg-purple-700/30 rounded-lg p-4 border border-purple-700/30">
            <div className="flex items-center gap-4">
              <Crown size={36} className="text-purple-400 flex-shrink-0" />
              <p className="text-xl">
                Principal roles (L7-L8) are the highest IC positions, requiring exceptional expertise, organizational impact, and strategic leadership. Promotion is highly selective.
              </p>
            </div>
          </div>
          
          {/* Role Profiles */}
          <div className="flex-1 grid grid-cols-2 gap-8 min-h-0">
            {/* L7 - Senior Staff */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-purple-700 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-bold text-purple-700">L7</span>
                  <div>
                    <h2 className="text-3xl font-bold">Senior Staff</h2>
                    <p className="text-lg text-purple-500">Dept/Domain-wide</p>
                  </div>
                </div>
                <Star size={40} className="text-purple-700" />
              </div>
              
              <div className="space-y-3 text-base">
                <div className="bg-purple-900/30 rounded-lg p-3">
                  <h4 className="font-semibold text-purple-300 mb-1">Core Mandate</h4>
                  <p>Drive technical strategy and architectural excellence across a department or major domain.</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Key Focus Areas</h3>
                  <ul className="space-y-1">
                    <li>• Define multi-year technical strategy for AI/ML.</li>
                    <li>• Architect solutions for the organization's most complex challenges.</li>
                    <li>• Lead cross-departmental technical initiatives.</li>
                    <li>• Influence product/business strategy via technical insight.</li>
                  </ul>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-lg font-bold mb-1">Technical Skills</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Expert in multiple domains</li>
                      <li>• High-impact innovations</li>
                      <li>• Strategic tech evaluation</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Leadership Skills</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Mentor staff-level engineers</li>
                      <li>• Build cross-team consensus</li>
                      <li>• Partner with executives</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            {/* L8 - Principal */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-purple-800 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-bold text-purple-800">L8</span>
                  <div>
                    <h2 className="text-3xl font-bold">Principal</h2>
                    <p className="text-lg text-purple-600">Org-wide/Industry-level</p>
                  </div>
                </div>
                <Award size={40} className="text-purple-800" />
              </div>
              
              <div className="space-y-3 text-base">
                <div className="bg-purple-900/30 rounded-lg p-3">
                  <h4 className="font-semibold text-purple-300 mb-1">Core Mandate</h4>
                  <p>Shape organizational technical direction and establish industry-leading AI/ML practices.</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Key Focus Areas</h3>
                  <ul className="space-y-1">
                    <li>• Set technical vision for the entire AI/ML organization.</li>
                    <li>• Drive architectural decisions with agency-wide implications.</li>
                    <li>• Lead breakthrough initiatives that transform capabilities.</li>
                    <li>• Serve as a technical thought leader internally and externally.</li>
                  </ul>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-lg font-bold mb-1">Technical Skills</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• World-class domain expertise</li>
                      <li>• Transformational outcomes</li>
                      <li>• Recognized industry expert</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Leadership Skills</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Influence executive strategy</li>
                      <li>• Build technical communities</li>
                      <li>• Develop next-gen leaders</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Progression Requirements */}
          <div className="flex-none bg-amber-600/30 rounded-lg p-4 border border-amber-500/30">
            <div className="flex items-center gap-3 mb-2">
              <ChevronUp size={28} className="text-amber-400" />
              <h2 className="text-2xl font-bold text-amber-400">L7-L8 Promotion Criteria</h2>
            </div>
            <div className="grid grid-cols-2 gap-x-6 text-base">
              <ul className="space-y-1">
                <li>• Sustained L6/L7-level impact (3-5 years).</li>
                <li>• Organization-transforming contributions.</li>
              </ul>
              <ul className="space-y-1">
                <li>• Recognition as a technical authority.</li>
                <li>• Strong executive sponsorship.</li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">8</p>
        </div>
      </div>
    </div>
  );
}
