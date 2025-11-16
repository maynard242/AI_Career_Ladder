
import { Code, Users, Lightbulb } from 'lucide-react';

export default function Slide14() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-purple-500/30">
          <h1 className="text-6xl font-bold text-white mb-2">Skills Progression Framework</h1>
          <h2 className="text-3xl opacity-80">Development pathway from foundation to mastery</h2>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 grid grid-rows-[1fr,auto,1fr] gap-4 px-16 py-4 overflow-hidden">
          {/* Technical Skills Track */}
          <div className="flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <Code size={40} className="text-blue-400" />
              <h2 className="text-4xl font-bold text-blue-400">Technical Skills Evolution</h2>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {/* L3-L4 Foundation */}
              <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-blue-400 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-blue-400">L3-L4: Foundation</h3>
                  <div className="text-3xl">→</div>
                </div>
                <div className="space-y-2 text-base">
                  <h4 className="text-lg font-bold">Core Skills</h4>
                  <ul className="space-y-1">
                    <li>• Python/R, SQL</li>
                    <li>• Statistics fundamentals</li>
                    <li>• Basic ML (scikit-learn)</li>
                    <li>• Data visualization & Git</li>
                  </ul>
                  <h4 className="text-lg font-bold text-blue-300">Learning Focus</h4>
                  <p className="italic">Build a solid foundation in core data science tools.</p>
                </div>
              </div>
              {/* L5 Advanced Practice */}
              <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-blue-500 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-blue-500">L5: Advanced</h3>
                  <div className="text-3xl">→</div>
                </div>
                <div className="space-y-2 text-base">
                  <h4 className="text-lg font-bold">Core Skills</h4>
                  <ul className="space-y-1">
                    <li>• Deep Learning</li>
                    <li>• Big data tools (Spark)</li>
                    <li>• Cloud platforms (AWS/GCP)</li>
                    <li>• MLOps & deployment</li>
                  </ul>
                  <h4 className="text-lg font-bold text-blue-300">Learning Focus</h4>
                  <p className="italic">Develop production ML capabilities and cloud expertise.</p>
                </div>
              </div>
              {/* L6 Specialization */}
              <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-blue-600 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-blue-600">L6: Specialization</h3>
                  <div className="text-3xl">→</div>
                </div>
                <div className="space-y-2 text-base">
                  <h4 className="text-lg font-bold">Core Skills</h4>
                  <ul className="space-y-1">
                    <li>• Domain specialization</li>
                    <li>• Distributed systems</li>
                    <li>• ML infrastructure design</li>
                    <li>• System architecture</li>
                  </ul>
                  <h4 className="text-lg font-bold text-blue-300">Learning Focus</h4>
                  <p className="italic">Become a domain expert and system designer.</p>
                </div>
              </div>
              {/* L7+ Strategic Mastery */}
              <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-purple-600 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-purple-600">L7+: Strategic</h3>
                  <div className="text-3xl">✓</div>
                </div>
                <div className="space-y-2 text-base">
                  <h4 className="text-lg font-bold">Core Skills</h4>
                  <ul className="space-y-1">
                    <li>• Technology strategy</li>
                    <li>• Emerging tech evaluation</li>
                    <li>• Cross-domain synthesis</li>
                    <li>• Industry foresight</li>
                  </ul>
                  <h4 className="text-lg font-bold text-purple-300">Learning Focus</h4>
                  <p className="italic">Drive strategic technology vision and leadership.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Insight Banner */}
          <div className="bg-purple-600/30 rounded-xl p-3 border border-purple-500/30 flex items-center justify-center gap-4">
            <Lightbulb size={32} className="text-purple-400" />
            <div>
              <h3 className="text-xl font-bold text-purple-400">Continuous Learning Culture</h3>
              <p className="text-lg">Allocate 10-20% of work time for learning new skills and side projects.</p>
            </div>
          </div>

          {/* Leadership & Impact Track */}
          <div className="flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <Users size={40} className="text-emerald-400" />
              <h2 className="text-4xl font-bold text-emerald-400">Leadership & Impact Evolution</h2>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {/* L3-L4 Team Member */}
              <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-emerald-400 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-emerald-400">L3-L4: Team Member</h3>
                  <div className="text-3xl">→</div>
                </div>
                <div className="space-y-2 text-base">
                  <h4 className="text-lg font-bold">Core Skills</h4>
                  <ul className="space-y-1">
                    <li>• Clear communication</li>
                    <li>• Collaboration</li>
                    <li>• Receiving feedback</li>
                    <li>• Time management</li>
                  </ul>
                  <h4 className="text-lg font-bold text-emerald-300">Impact Scope</h4>
                  <p className="italic">Individual tasks and components.</p>
                </div>
              </div>
              {/* L5 Team Leader */}
              <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-emerald-500 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-emerald-500">L5: Team Leader</h3>
                  <div className="text-3xl">→</div>
                </div>
                <div className="space-y-2 text-base">
                  <h4 className="text-lg font-bold">Core Skills</h4>
                  <ul className="space-y-1">
                    <li>• Mentoring & feedback</li>
                    <li>• Technical writing</li>
                    <li>• Project leadership</li>
                    <li>• Conflict resolution</li>
                  </ul>
                  <h4 className="text-lg font-bold text-emerald-300">Impact Scope</h4>
                  <p className="italic">Projects and team-level initiatives.</p>
                </div>
              </div>
              {/* L6 Organizational Leader */}
              <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-emerald-600 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-emerald-600">L6: Org Leader</h3>
                  <div className="text-3xl">→</div>
                </div>
                <div className="space-y-2 text-base">
                  <h4 className="text-lg font-bold">Core Skills</h4>
                  <ul className="space-y-1">
                    <li>• Technical vision</li>
                    <li>• Cross-team collaboration</li>
                    <li>• Building consensus</li>
                    <li>• Strategic thinking</li>
                  </ul>
                  <h4 className="text-lg font-bold text-emerald-300">Impact Scope</h4>
                  <p className="italic">Multi-team programs and department strategy.</p>
                </div>
              </div>
              {/* L7+ Strategic Leader */}
              <div className="bg-slate-800/80 rounded-xl p-4 border-t-4 border-emerald-700 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-emerald-700">L7+: Strategic</h3>
                  <div className="text-3xl">✓</div>
                </div>
                <div className="space-y-2 text-base">
                  <h4 className="text-lg font-bold">Core Skills</h4>
                  <ul className="space-y-1">
                    <li>• Executive communication</li>
                    <li>• Organizational design</li>
                    <li>• Change management</li>
                    <li>• Industry leadership</li>
                  </ul>
                  <h4 className="text-lg font-bold text-emerald-300">Impact Scope</h4>
                  <p className="italic">Org-wide transformation and industry influence.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">14</p>
        </div>
      </div>
    </div>
  );
}
