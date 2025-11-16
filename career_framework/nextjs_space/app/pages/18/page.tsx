
import { CheckSquare, BookOpen, Mail, Rocket } from 'lucide-react';

export default function Slide18() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-emerald-500/30">
          <h1 className="text-6xl font-bold text-white mb-2">Next Steps & Resources</h1>
          <h2 className="text-3xl opacity-80">Taking action and accessing support</h2>
        </div>
        
        {/* Main Content - 2x2 Grid */}
        <div className="flex-1 grid grid-cols-2 gap-x-12 px-16 py-6">
          
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            {/* Action Items */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-emerald-500 flex-1 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <CheckSquare size={40} className="text-emerald-400" />
                <h2 className="text-3xl font-bold text-emerald-400">Immediate Next Steps</h2>
              </div>
              <div className="space-y-3 text-2xl">
                <div>
                  <h3 className="text-2xl font-bold text-blue-400">Leadership:</h3>
                  <ul className="space-y-1 text-xl list-disc list-inside pl-2">
                    <li>Review & approve framework</li>
                    <li>Commit resources & assign sponsors</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-emerald-400">Managers:</h3>
                  <ul className="space-y-1 text-xl list-disc list-inside pl-2">
                    <li>Attend training & review team levels</li>
                    <li>Schedule 1-on-1s to discuss framework</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-purple-400">Individuals:</h3>
                  <ul className="space-y-1 text-xl list-disc list-inside pl-2">
                    <li>Review documentation & self-assess</li>
                    <li>Discuss goals & create development plan</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-purple-500">
              <div className="flex items-center gap-4 mb-3">
                <Mail size={40} className="text-purple-400" />
                <h2 className="text-3xl font-bold text-purple-400">Questions & Support</h2>
              </div>
              <div className="space-y-2 text-xl">
                <p><strong>Primary:</strong> careerframework@agency.gov</p>
                <p><strong>HR:</strong> Your HR Business Partner</p>
                <p><strong>Feedback:</strong> careerframework-feedback@agency.gov</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Resources */}
            <div className="bg-slate-800/80 rounded-xl p-6 border-l-4 border-blue-500 flex-1 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <BookOpen size={40} className="text-blue-400" />
                <h2 className="text-3xl font-bold text-blue-400">Available Resources</h2>
              </div>
              <div className="space-y-3 text-2xl">
                <div>
                  <h3 className="text-2xl font-bold">Documentation:</h3>
                  <ul className="space-y-1 text-xl list-disc list-inside pl-2">
                    <li>Career Framework Guide (PDF)</li>
                    <li>Competency Rubrics & Promotion Packets</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Support:</h3>
                  <ul className="space-y-1 text-xl list-disc list-inside pl-2">
                    <li>Internal Career Portal & HR Consultations</li>
                    <li>Monthly Q&A Sessions & Training Workshops</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Tools:</h3>
                  <ul className="space-y-1 text-xl list-disc list-inside pl-2">
                    <li>Level Comparison & Skills Gap Assessment</li>
                    <li>Development Plan Templates</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Closing Message */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-3">
                <Rocket size={40} className="text-white" />
                <h2 className="text-4xl font-bold text-white">Building Your Future</h2>
              </div>
              <div className="space-y-3">
                <p className="text-xl">This framework is our commitment to your growth. We're here to support your journey and help you achieve your full potential.</p>
                <p className="text-2xl font-bold text-center mt-2 bg-white/20 rounded-lg p-2">Let's build the future of AI together.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none flex justify-between items-center px-16 py-3">
          <p className="text-lg opacity-70">End of Presentation</p>
          <p className="text-base opacity-50">18</p>
        </div>
      </div>
    </div>
  );
}
