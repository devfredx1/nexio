import React from 'react';
import { Building2, MapPin, Clock, CheckCircle2 } from 'lucide-react';

const NexioLandingPage = () => {
  const comparisonData = [
    { feature: "What matters", nexio: "Real work & impact", traditional: "Keywords & connections" },
    { feature: "Visibility", nexio: "Track in real-time", traditional: "Unknown black box" },
    { feature: "Employer response", nexio: "High-quality responses", traditional: "Apply into void" },
    { feature: "Matching", nexio: "Proof-based matches", traditional: "Manual job search" },
  ];

  return (
    <div className="bg-[#F8FAFC] font-sans selection:bg-blue-100">
      <section className="bg-white py-24 px-6 border-t border-slate-100">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <p className="text-[#449FED] font-semibold mb-4 text-lg">Our Platform</p>
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-[#0F172A]">
            <span className="text-[#449FED]">Nexio</span> vs Traditional Platforms
          </h2>
          <p className="text-[#475569] text-xl">Visibility is earned through capability and relevance.</p>
        </div>

        <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-slate-200 shadow-sm mb-12">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="p-6 text-[#475569] font-semibold border-b border-[#E2E8F0] w-1/4">Features</th>
                <th className="p-6 text-[#449FED] font-bold border-b border-[#E2E8F0] w-1/3">Nexio</th>
                <th className="p-6 text-[#475569] font-semibold border-b border-[#E2E8F0] w-1/3">Traditional Platforms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisonData.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="p-6 text-[#0F172A]">{row.feature}</td>
                  <td className="p-6">
                    <div className="flex items-center gap-3 text-[#449FED] font-bold">
                      <CheckCircle2 size={20} className="shrink-0" />
                      {row.nexio}
                    </div>
                  </td>
                  <td className="p-6 text-[#475569] font-medium">{row.traditional}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center">
          <button className="px-10 py-3 rounded-xl text-white font-semibold text-lg hover:brightness-110 transition-all active:scale-95"
            style={{ backgroundColor: '#449FED' }}>
            Start Building Proof
          </button>
        </div>
      </section>
    </div>
  );
};

export default NexioLandingPage;