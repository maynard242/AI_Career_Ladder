
import { Info } from 'lucide-react';

const levels = [
  {
    level: 'L3',
    title: 'Software Engineer II / Data Scientist I',
    experience: '0-2 years',
    scope: 'Individual tasks',
    autonomy: 'Supervised',
    impact: 'Component-level',
    color: 'border-blue-400',
    textColor: 'text-blue-400',
  },
  {
    level: 'L4',
    title: 'Software Engineer III / Data Scientist II',
    experience: '2-4 years',
    scope: 'Features/modules',
    autonomy: 'Semi-autonomous',
    impact: 'Feature-level',
    color: 'border-blue-500',
    textColor: 'text-blue-500',
  },
  {
    level: 'L5',
    title: 'Senior Engineer / Senior Data Scientist',
    experience: '5-7 years',
    scope: 'Projects/systems',
    autonomy: 'Autonomous',
    impact: 'Project-level',
    color: 'border-blue-600',
    textColor: 'text-blue-600',
  },
  {
    level: 'L6',
    title: 'Staff Engineer / Staff Data Scientist',
    experience: '8-12 years',
    scope: 'Multiple teams',
    autonomy: 'Fully autonomous',
    impact: 'Multi-team',
    color: 'border-purple-500',
    textColor: 'text-purple-500',
  },
  {
    level: 'L7',
    title: 'Senior Staff Engineer / Senior Manager',
    experience: '12-15 years',
    scope: 'Department/domain',
    autonomy: 'Strategic',
    impact: 'Departmental',
    color: 'border-purple-600',
    textColor: 'text-purple-600',
  },
  {
    level: 'L8',
    title: 'Principal Engineer / Director',
    experience: '15-20 years',
    scope: 'Organization-wide',
    autonomy: 'Executive',
    impact: 'Organizational',
    color: 'border-purple-700',
    textColor: 'text-purple-700',
  },
  {
    level: 'L9',
    title: 'Distinguished Engineer / Sr. Director',
    experience: '20-25 years',
    scope: 'Cross-org/industry',
    autonomy: 'Strategic leadership',
    impact: 'Industry',
    color: 'border-amber-500',
    textColor: 'text-amber-500',
  },
  {
    level: 'L10',
    title: 'Google Fellow / VP',
    experience: '25-30 years',
    scope: 'Global/strategic',
    autonomy: 'Visionary',
    impact: 'Global',
    color: 'border-amber-600',
    textColor: 'text-amber-600',
  },
  {
    level: 'L11',
    title: 'Senior Fellow / SVP',
    experience: '30+ years',
    scope: 'Transformational',
    autonomy: 'Thought leader',
    impact: 'Transformational',
    color: 'border-amber-700',
    textColor: 'text-amber-700',
  },
];

export default function Slide4() {
  return (
    <div className="relative w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full py-8 px-16">
        {/* Header */}
        <div className="flex-none text-center">
          <h1 className="text-6xl font-bold text-white mb-2">Google L3-L11 Leveling System Adaptation</h1>
          <h2 className="text-3xl opacity-80">Structured progression framework for government technology</h2>
        </div>
        
        {/* Context Banner */}
        <div className="flex-none bg-slate-800/80 rounded-lg my-4 p-3 border border-slate-600">
          <div className="flex items-center justify-center gap-3">
            <Info size={24} className="text-blue-400 flex-shrink-0" />
            <p className="text-base text-center">
              Levels define career stages based on scope, autonomy, and impact. Each level has clear expectations for technical skills, leadership, and contribution.
            </p>
          </div>
        </div>
        
        {/* Levels Grid */}
        <div className="flex-1 grid grid-cols-3 grid-rows-3 gap-4 min-h-0">
          {levels.map(({ level, title, experience, scope, autonomy, impact, color, textColor }) => (
            <div key={level} className={`bg-slate-800/80 rounded-lg p-4 flex flex-col border-t-4 ${color}`}>
              <h2 className={`text-4xl font-bold ${textColor} mb-1`}>{level}</h2>
              <h3 className="text-xl font-bold mb-2 h-14">{title}</h3>
              <div className="space-y-1 text-base opacity-90">
                <p><span className="font-semibold">Exp:</span> {experience}</p>
                <p><span className="font-semibold">Scope:</span> {scope}</p>
                <p><span className="font-semibold">Autonomy:</span> {autonomy}</p>
                <p><span className="font-semibold">Impact:</span> {impact}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right -mt-2">
          <p className="text-base opacity-50">4</p>
        </div>
      </div>
    </div>
  );
}
