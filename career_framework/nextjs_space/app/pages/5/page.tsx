
import { GraduationCap, TrendingUp, ArrowRight } from 'lucide-react';

export default function Slide5() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-blue-500/30">
          <h1 className="text-6xl font-bold text-white mb-2">Entry Level (L3-L4)</h1>
          <h2 className="text-3xl opacity-80">Data Scientist I & II - Foundation Building Phase</h2>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-4 px-16 py-6">
          {/* Role Profiles */}
          <div className="grid grid-cols-2 gap-8 flex-1">
            {/* L3 - Data Scientist I */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-blue-400 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl font-bold text-blue-400">L3</span>
                <div>
                  <h2 className="text-4xl font-bold">Data Scientist I</h2>
                  <p className="text-lg text-blue-400">0-2 years experience</p>
                </div>
                <GraduationCap size={40} className="text-blue-400 ml-auto" />
              </div>
              
              <div className="space-y-4 flex-grow">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Core Responsibilities</h3>
                  <ul className="space-y-1 text-lg">
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1.5">●</span><p>Execute defined data analysis tasks with guidance</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1.5">●</span><p>Build basic ML models with supervision</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1.5">●</span><p>Write clean, documented Python code</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-400 mt-1.5">●</span><p>Contribute to data pipeline development</p></li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-2">Key Skills</h3>
                  <div className="grid grid-cols-2 gap-4 text-base">
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-1">Technical</h4>
                      <ul className="space-y-1">
                        <li>• Python, SQL</li>
                        <li>• Basic ML (scikit-learn)</li>
                        <li>• Data visualization</li>
                        <li>• Git/version control</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-1">Soft Skills</h4>
                      <ul className="space-y-1">
                        <li>• Communication</li>
                        <li>• Collaboration</li>
                        <li>• Curiosity & Learning</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-900/30 rounded-lg p-3 mt-auto">
                  <h4 className="font-semibold mb-1 text-lg">Typical Projects</h4>
                  <p className="text-base">Small-scale analysis, feature engineering, model evaluation.</p>
                </div>
              </div>
            </div>
            
            {/* L4 - Data Scientist II */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-blue-500 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl font-bold text-blue-500">L4</span>
                <div>
                  <h2 className="text-4xl font-bold">Data Scientist II</h2>
                  <p className="text-lg text-blue-500">2-4 years experience</p>
                </div>
                <TrendingUp size={40} className="text-blue-500 ml-auto" />
              </div>
              
              <div className="space-y-4 flex-grow">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Core Responsibilities</h3>
                  <ul className="space-y-1 text-lg">
                    <li className="flex items-start gap-2"><span className="text-blue-500 mt-1.5">●</span><p>Own medium-complexity projects end-to-end</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-500 mt-1.5">●</span><p>Design and implement production-ready ML models</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-500 mt-1.5">●</span><p>Mentor L3 data scientists and interns</p></li>
                    <li className="flex items-start gap-2"><span className="text-blue-500 mt-1.5">●</span><p>Present findings clearly to stakeholders</p></li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-2">Key Skills</h3>
                  <div className="grid grid-cols-2 gap-4 text-base">
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-1">Technical</h4>
                      <ul className="space-y-1">
                        <li>• Advanced Python</li>
                        <li>• TensorFlow/PyTorch</li>
                        <li>• MLOps fundamentals</li>
                        <li>• Cloud platforms</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-1">Soft Skills</h4>
                      <ul className="space-y-1">
                        <li>• Stakeholder communication</li>
                        <li>• Project management</li>
                        <li>• Mentoring</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-900/30 rounded-lg p-3 mt-auto">
                  <h4 className="font-semibold mb-1 text-lg">Typical Projects</h4>
                  <p className="text-base">End-to-end ML solutions, automated reporting, analytics.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Progression Banner */}
          <div className="bg-amber-600/30 rounded-xl p-4 border border-amber-500/30">
            <div className="flex items-center justify-center gap-4">
              <ArrowRight size={28} className="text-amber-400" />
              <h3 className="text-2xl font-bold text-amber-400">L3 → L4 Progression</h3>
              <p className="text-lg text-center">Typically 2-3 years, showing growth, delivery, and mentorship.</p>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">5</p>
        </div>
      </div>
    </div>
  );
}
