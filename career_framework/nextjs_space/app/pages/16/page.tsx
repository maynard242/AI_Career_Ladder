
import { DollarSign, TrendingUp } from 'lucide-react';

export default function Slide16() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-emerald-500/30">
          <h1 className="text-6xl font-bold text-white mb-2">Salary Ranges & Market Positioning</h1>
          <h2 className="text-3xl opacity-80">Competitive compensation aligned with tech industry standards</h2>
        </div>
        
        {/* Context Section */}
        <div className="flex-none bg-slate-800/80 rounded-lg mx-16 my-4 p-4 border border-slate-600">
          <div className="flex items-center gap-4">
            <DollarSign size={40} className="text-emerald-400" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-emerald-400 mb-1">Compensation Philosophy</h2>
              <p className="text-lg">Targeting 60-75th percentile of tech market rates, adjusted for public sector context. Total comp includes base salary, bonus, and benefits.</p>
            </div>
          </div>
        </div>
        
        {/* Salary Table */}
        <div className="flex-1 px-16 flex flex-col min-h-0">
          <div className="bg-slate-800/80 rounded-xl p-6">
            <table className="w-full text-lg">
              <thead>
                <tr className="bg-slate-700 text-white">
                  <th className="p-3 text-left font-bold border-r border-slate-600">Level</th>
                  <th className="p-3 text-left font-bold border-r border-slate-600">Role Example</th>
                  <th className="p-3 text-center font-bold border-r border-slate-600">Years Exp.</th>
                  <th className="p-3 text-right font-bold border-r border-slate-600">Base Salary (USD)</th>
                  <th className="p-3 text-right font-bold">Target Total Comp</th>
                </tr>
              </thead>
              <tbody>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-3 font-bold text-blue-400 border-r border-slate-600">L3</td>
                  <td className="p-3 border-r border-slate-600">Data Scientist I</td>
                  <td className="p-3 text-center border-r border-slate-600">0-2</td>
                  <td className="p-3 text-right border-r border-slate-600">$85k - $110k</td>
                  <td className="p-3 text-right">$95k - $125k</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-3 font-bold text-blue-500 border-r border-slate-600">L4</td>
                  <td className="p-3 border-r border-slate-600">Data Scientist II</td>
                  <td className="p-3 text-center border-r border-slate-600">2-4</td>
                  <td className="p-3 text-right border-r border-slate-600">$110k - $145k</td>
                  <td className="p-3 text-right">$125k - $165k</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-3 font-bold text-blue-600 border-r border-slate-600">L5</td>
                  <td className="p-3 border-r border-slate-600">Senior Data Scientist</td>
                  <td className="p-3 text-center border-r border-slate-600">5-7</td>
                  <td className="p-3 text-right border-r border-slate-600">$145k - $190k</td>
                  <td className="p-3 text-right">$165k - $220k</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-3 font-bold text-purple-500 border-r border-slate-600">L6</td>
                  <td className="p-3 border-r border-slate-600">Staff Data Scientist</td>
                  <td className="p-3 text-center border-r border-slate-600">8-12</td>
                  <td className="p-3 text-right border-r border-slate-600">$190k - $250k</td>
                  <td className="p-3 text-right">$220k - $290k</td>
                </tr>
                 <tr className="bg-slate-700/50"><td className="p-1" colSpan={5}></td></tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-3 font-bold text-emerald-500 border-r border-slate-600">L5-M</td>
                  <td className="p-3 border-r border-slate-600">Manager</td>
                  <td className="p-3 text-center border-r border-slate-600">5-10</td>
                  <td className="p-3 text-right border-r border-slate-600">$150k - $210k</td>
                  <td className="p-3 text-right">$175k - $245k</td>
                </tr>
                <tr className="even:bg-slate-900/30 odd:bg-slate-800/30">
                  <td className="p-3 font-bold text-emerald-600 border-r border-slate-600">L6-M</td>
                  <td className="p-3 border-r border-slate-600">Senior Manager</td>
                  <td className="p-3 text-center border-r border-slate-600">10-12</td>
                  <td className="p-3 text-right border-r border-slate-600">$200k - $270k</td>
                  <td className="p-3 text-right">$235k - $315k</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Market Context */}
        <div className="flex-none grid grid-cols-3 gap-6 px-16 pb-6">
          <div className="bg-slate-800/80 rounded-lg p-4 border-l-4 border-amber-500">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp size={28} className="text-amber-400" />
              <h3 className="text-xl font-bold text-amber-400">Adjustment Factors</h3>
            </div>
            <p className="text-base">Offers adjusted for location, skills, competing offers, and internal equity.</p>
          </div>
          <div className="bg-slate-800/80 rounded-lg p-4 border-l-4 border-amber-500">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp size={28} className="text-amber-400" />
              <h3 className="text-xl font-bold text-amber-400">Progression</h3>
            </div>
            <p className="text-base">Promotions typically yield a 10-20% base salary increase and higher bonus targets.</p>
          </div>
          <div className="bg-slate-800/80 rounded-lg p-4 border-l-4 border-amber-500">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp size={28} className="text-amber-400" />
              <h3 className="text-xl font-bold text-amber-400">Market Reviews</h3>
            </div>
            <p className="text-base">Salary ranges are reviewed and adjusted annually based on market data.</p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">16</p>
        </div>
      </div>
    </div>
  );
}
