
import { Target, Lightbulb } from 'lucide-react';

export default function Slide2() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-12 border-b border-blue-500/30">
          <h1 className="text-6xl font-bold text-white">Framework Overview & Objectives</h1>
        </div>
        
        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-2 grid-rows-[auto_1fr] gap-12 p-16">
          {/* Top Left - Primary Objectives */}
          <div className="bg-slate-800/80 rounded-xl p-8 border-l-4 border-blue-500">
            <div className="flex items-center gap-4 mb-8">
              <Target size={48} className="text-blue-400" />
              <h2 className="text-4xl font-bold text-blue-400">Primary Objectives</h2>
            </div>
            <ul className="space-y-4 text-xl">
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1">✓</span>
                <p>Establish clear career progression paths for AI professionals across 6 distinct roles</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1">✓</span>
                <p>Align with global tech industry standards (Google, OpenAI, Microsoft, Anthropic)</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1">✓</span>
                <p>Integrate Generative AI and LLM competencies at all levels</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1">✓</span>
                <p>Support both technical expertise and leadership development</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1">✓</span>
                <p>Enable competitive talent acquisition and retention in the Gen AI era</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1">✓</span>
                <p>Provide transparent assessment and advancement criteria</p>
              </li>
            </ul>
          </div>
          
          {/* Top Right - Key Principles */}
          <div className="bg-slate-800/80 rounded-xl p-8 border-l-4 border-emerald-500">
            <div className="flex items-center gap-4 mb-8">
              <Lightbulb size={48} className="text-emerald-400" />
              <h2 className="text-4xl font-bold text-emerald-400">Key Principles</h2>
            </div>
            <ul className="space-y-4 text-xl">
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">★</span>
                <p>Merit-based progression focused on impact and capability</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">★</span>
                <p>Dual track system: Individual Contributor & Management</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">★</span>
                <p>Role-specific competencies: distinct paths for Data Engineers, ML Engineers, Gen AI Engineers, Data Scientists, Researchers, and MLOps Engineers</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">★</span>
                <p>Continuous learning emphasis with Gen AI/LLM skill development at all levels</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">★</span>
                <p>Flexible, non-linear career advancement across role boundaries</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">★</span>
                <p>Regular calibration against rapidly evolving industry benchmarks</p>
              </li>
            </ul>
          </div>
          
          {/* Bottom Left - Framework Basis */}
          <div className="bg-slate-800/80 rounded-xl p-8">
            <p className="text-xl opacity-70 mb-2">Framework Basis</p>
            <h3 className="text-3xl font-bold text-purple-500 mb-2">Google L3-L11 Leveling System</h3>
            <h4 className="text-2xl text-purple-300 mb-4">Thoughtworks Career Philosophy</h4>
            <p className="text-xl">Combines structured leveling with flexible, learning-focused progression</p>
          </div>
          
          {/* Bottom Right - Scope & Coverage */}
          <div className="bg-slate-800/80 rounded-xl p-8">
            <p className="text-xl opacity-70 mb-2">Scope & Coverage</p>
            <h3 className="text-3xl font-bold text-amber-500 mb-2">L3 to L11</h3>
            <h4 className="text-2xl text-amber-300 mb-4">Entry to Distinguished Fellow</h4>
            <p className="text-xl">Complete career spectrum spanning 0-30+ years of professional growth</p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-4">
          <p className="text-base opacity-50">2</p>
        </div>
      </div>
    </div>
  );
}
