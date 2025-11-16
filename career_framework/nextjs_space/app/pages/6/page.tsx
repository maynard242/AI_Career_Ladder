
import { Award, CheckCircle, TrendingUp } from 'lucide-react';

export default function Slide6() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-blue-600/30">
          <h1 className="text-6xl font-bold text-white mb-2">Mid Level (L5) - Senior Data Scientist</h1>
          <h2 className="text-3xl opacity-80">Technical leadership and autonomous project ownership</h2>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-row gap-8 px-16 py-6 overflow-hidden">
          {/* Primary Details - Left Side (2fr) */}
          <div className="flex-[2] bg-slate-800/80 rounded-xl p-6 border-l-4 border-blue-600 flex flex-col">
            <div className="flex items-center gap-6 mb-4 flex-none">
              <span className="text-6xl font-bold text-blue-600">L5</span>
              <div>
                <h2 className="text-4xl font-bold">Senior Data Scientist</h2>
                <p className="text-2xl text-blue-500">5-7 years experience</p>
              </div>
              <Award size={64} className="text-blue-600 ml-auto" />
            </div>
            
            <div className="space-y-3">
              <div className="bg-blue-900/20 rounded-lg p-3">
                <p className="text-xl italic">Senior level marks full technical autonomy. L5s drive complex projects and influence technical direction.</p>
              </div>
              
              <div>
                <h3 className="text-3xl font-bold mb-2">Core Responsibilities</h3>
                <ul className="space-y-1 text-xl">
                  <li className="flex items-start gap-3"><span className="text-blue-400 mt-1">✓</span><p>Lead high-impact ML projects from design to execution</p></li>
                  <li className="flex items-start gap-3"><span className="text-blue-400 mt-1">✓</span><p>Define technical architecture for team initiatives</p></li>
                  <li className="flex items-start gap-3"><span className="text-blue-400 mt-1">✓</span><p>Mentor junior and mid-level data scientists</p></li>
                </ul>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Technical Skills</h3>
                  <ul className="space-y-1 text-base">
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><p>ML Frameworks (TF, PyTorch)</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><p>Distributed Computing (Spark)</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><p>Software Engineering Practices</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><p>MLOps & Model Lifecycle</p></li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-2">Leadership Skills</h3>
                  <ul className="space-y-1 text-base">
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><p>Mentor junior team members</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><p>Lead technical design reviews</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><p>Influence team roadmap</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><p>Build cross-team consensus</p></li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-blue-900/30 rounded-lg p-3">
                <h4 className="text-xl font-bold mb-1">Impact & Projects</h4>
                <p className="text-base">Impacts multiple teams via ML platforms, recommendation systems, and predictive analytics.</p>
              </div>
            </div>
          </div>
          
          {/* Competencies Sidebar - Right Side (1fr) */}
          <div className="flex-1 bg-slate-800/80 rounded-xl p-6 border-l-4 border-purple-500 flex flex-col">
            <div className="flex items-center gap-4 mb-6 flex-none">
              <CheckCircle size={40} className="text-purple-400" />
              <h2 className="text-3xl font-bold text-purple-400">Key Competencies</h2>
            </div>
            
            <div className="space-y-4 flex-grow">
              <div>
                <h3 className="text-2xl font-bold mb-3 text-purple-300">Technical</h3>
                <ul className="space-y-1 text-xl">
                  <li className="flex items-center gap-3"><span className="text-purple-400">✓</span><p>Advanced ML/DL</p></li>
                  <li className="flex items-center gap-3"><span className="text-purple-400">✓</span><p>System Design</p></li>
                  <li className="flex items-center gap-3"><span className="text-purple-400">✓</span><p>Cloud Architecture</p></li>
                  <li className="flex items-center gap-3"><span className="text-purple-400">✓</span><p>MLOps & Production</p></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-3 text-purple-300">Behavioral</h3>
                <ul className="space-y-1 text-xl">
                  <li className="flex items-center gap-3"><span className="text-purple-400">✓</span><p>Technical Leadership</p></li>
                  <li className="flex items-center gap-3"><span className="text-purple-400">✓</span><p>Mentorship</p></li>
                  <li className="flex items-center gap-3"><span className="text-purple-400">✓</span><p>Stakeholder Management</p></li>
                  <li className="flex items-center gap-3"><span className="text-purple-400">✓</span><p>Strategic Thinking</p></li>
                </ul>
              </div>
            </div>
            <div className="bg-amber-900/30 rounded-lg p-3 mt-4 flex-none">
              <h4 className="font-semibold text-amber-400 mb-1">Readiness for L6</h4>
              <p className="text-base">Consistently operates at this level and influences beyond immediate team.</p>
            </div>
          </div>
        </div>
        
        {/* Benchmark Banner */}
        <div className="flex-none bg-slate-700/50 mx-16 rounded-lg p-4 mb-2">
          <div className="flex items-center justify-center gap-4">
            <TrendingUp size={28} className="text-blue-400" />
            <p className="text-lg">L5 is a stable, high-impact career stage for senior individual contributors before transitioning to staff roles.</p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">6</p>
        </div>
      </div>
    </div>
  );
}