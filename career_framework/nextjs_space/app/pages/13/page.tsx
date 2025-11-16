
export default function Slide13() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-blue-500/30">
          <h1 className="text-6xl font-bold text-white mb-2">Core Competencies Matrix</h1>
          <h2 className="text-3xl opacity-80">Skills and capabilities required at each level</h2>
        </div>
        
        {/* Main Table */}
        <div className="flex-1 px-16 py-4 overflow-hidden">
          <div className="bg-slate-800/80 rounded-xl p-4 h-full">
            <table className="w-full text-base">
              <thead>
                <tr className="bg-slate-700 text-white">
                  <th className="p-2 text-left font-bold border-r border-slate-600">Competency Area</th>
                  <th className="p-2 text-center font-bold border-r border-slate-600 bg-blue-600/30">L3-L4 (Entry)</th>
                  <th className="p-2 text-center font-bold border-r border-slate-600 bg-blue-700/30">L5 (Senior)</th>
                  <th className="p-2 text-center font-bold border-r border-slate-600 bg-purple-600/30">L6 (Staff)</th>
                  <th className="p-2 text-center font-bold border-r border-slate-600 bg-purple-700/30">L7-L8 (Principal)</th>
                  <th className="p-2 text-center font-bold bg-amber-600/30">L9+ (Distinguished)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Technical Depth</td>
                  <td className="p-2 border-r border-slate-600">Core tech skills (Python, SQL, ML basics)</td>
                  <td className="p-2 border-r border-slate-600">Advanced skill in 2-3 domains; production ML</td>
                  <td className="p-2 border-r border-slate-600">Deep expertise in a specialized domain</td>
                  <td className="p-2 border-r border-slate-600">Recognized technical authority</td>
                  <td className="p-2">Field-defining expertise</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Technical Breadth</td>
                  <td className="p-2 border-r border-slate-600">Aware of data science ecosystem</td>
                  <td className="p-2 border-r border-slate-600">Proficient across ML lifecycle</td>
                  <td className="p-2 border-r border-slate-600">Cross-domain, system-level thinking</td>
                  <td className="p-2 border-r border-slate-600">Holistic view of tech landscape</td>
                  <td className="p-2">Strategic tech vision</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Problem Solving</td>
                  <td className="p-2 border-r border-slate-600">Solves well-defined problems</td>
                  <td className="p-2 border-r border-slate-600">Solves complex problems independently</td>
                  <td className="p-2 border-r border-slate-600">Solves ambiguous, strategic problems</td>
                  <td className="p-2 border-r border-slate-600">Solves organization's hardest problems</td>
                  <td className="p-2">Solves industry-defining challenges</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">System Design</td>
                  <td className="p-2 border-r border-slate-600">Understands component design</td>
                  <td className="p-2 border-r border-slate-600">Designs features and services</td>
                  <td className="p-2 border-r border-slate-600">Designs multi-team systems</td>
                  <td className="p-2 border-r border-slate-600">Designs organizational architectures</td>
                  <td className="p-2">Designs industry-standard frameworks</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Leadership & Influence</td>
                  <td className="p-2 border-r border-slate-600">Contributes ideas to team</td>
                  <td className="p-2 border-r border-slate-600">Mentors juniors, influences team</td>
                  <td className="p-2 border-r border-slate-600">Leads tech direction for multiple teams</td>
                  <td className="p-2 border-r border-slate-600">Drives strategy across organization</td>
                  <td className="p-2">Shapes industry direction</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Communication</td>
                  <td className="p-2 border-r border-slate-600">Documents work, presents to team</td>
                  <td className="p-2 border-r border-slate-600">Presents to stakeholders, writes specs</td>
                  <td className="p-2 border-r border-slate-600">Influences via compelling narratives</td>
                  <td className="p-2 border-r border-slate-600">Executive comms, thought leadership</td>
                  <td className="p-2">Keynotes, standards bodies</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Project Management</td>
                  <td className="p-2 border-r border-slate-600">Delivers tasks on time</td>
                  <td className="p-2 border-r border-slate-600">Leads projects end-to-end</td>
                  <td className="p-2 border-r border-slate-600">Drives multi-team initiatives</td>
                  <td className="p-2 border-r border-slate-600">Manages strategic program portfolio</td>
                  <td className="p-2">Drives multi-year initiatives</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Business Acumen</td>
                  <td className="p-2 border-r border-slate-600">Understands team objectives</td>
                  <td className="p-2 border-r border-slate-600">Connects work to business outcomes</td>
                  <td className="p-2 border-r border-slate-600">Aligns tech strategy with business goals</td>
                  <td className="p-2 border-r border-slate-600">Partners with execs on strategy</td>
                  <td className="p-2">Influences market and policy</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Collaboration</td>
                  <td className="p-2 border-r border-slate-600">Effective within team</td>
                  <td className="p-2 border-r border-slate-600">Collaborates across teams</td>
                  <td className="p-2 border-r border-slate-600">Builds consensus across org</td>
                  <td className="p-2 border-r border-slate-600">Aligns diverse stakeholders</td>
                  <td className="p-2">Builds cross-industry partnerships</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-2 font-semibold border-r border-slate-600">Innovation</td>
                  <td className="p-2 border-r border-slate-600">Applies existing approaches</td>
                  <td className="p-2 border-r border-slate-600">Improves current systems</td>
                  <td className="p-2 border-r border-slate-600">Introduces novel solutions</td>
                  <td className="p-2 border-r border-slate-600">Drives breakthrough innovations</td>
                  <td className="p-2">Pioneers new fields</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">13</p>
        </div>
      </div>
    </div>
  );
}
