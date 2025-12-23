import React from 'react';
import { Award, Eye, Target, ChevronRight } from 'lucide-react';
import { assets } from '../assets/assets';

const SelectionPage = () => {
  const steps = [
    {
      icon: <Award className="text-gray-700" size={20} />,
      title: "Build Your Proof",
      description: "Add real projects with measurable outcomes. Show what you've built, not what you claim."
    },
    {
      icon: <Eye className="text-gray-700" size={20} />,
      title: "Gain Visibility",
      description: "Your verified profile gets surfaced to employers actively seeking your exact skill set."
    },
    {
      icon: <Target className="text-gray-700" size={20} />,
      title: "Connect Directly",
      description: "Express interest in matched opportunities. No applying into black holes—get real responses."
    }
  ];

  const professionals = [
    {
      name: "Clifford Bigred",
      role: "Product designer",
      image: assets.card_one,
      achievement: "Redesigned checkout flow",
      metric: "+34% conversion rate",
      matches: 18,
      callbacks: 14,
      showArrow: true
    },
    {
      name: "Tiwalade Christain",
      role: "Software Engineer",
      image: assets.card_two,
      achievement: "Built API serving 10M+ request per day",
      metric: "",
      matches: 12,
      callbacks: 7,
      showArrow: false
    },
    {
      name: "Chisom Frank",
      role: "Marketing Lead",
      image: assets.card_three,
      achievement: "Campaign that generated $2M in revenue",
      metric: "",
      matches: 9,
      callbacks: 4,
      showArrow: false
    }
  ];

  return (
    <div className=" bg-white font-sans text-slate-800 p-8 md:p-16">
      <section className="max-w-6xl mx-auto mb-24 text-center">
        <p className="text-[#449FED] font-medium mb-4">How it works</p>
        <h1 className="text-4xl md:text-5xl font-semibold mb-6">
          Your Path to <span className="text-[#449FED]">Selection</span>
        </h1>
        <p className="text-gray-500 text-lg mb-12">
          A streamlined process designed to put your capabilities front and center
        </p>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 text-left min-h-[160px] w-full">
                <div className="mb-3">{step.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block text-[#449FED]">
                  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4">
                    <path d="M0 10H35M35 10L30 5M35 10L30 15" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto text-center">
        <p className="text-[#449FED] font-medium mb-4">Real Proof, Real Results</p>
        <h2 className="text-4xl md:text-5xl font-semibold mb-6">
          Verified <span className="text-[#449FED]">Professionals</span>
        </h2>
        <p className="text-gray-500 text-lg mb-12">
          Hand-picked talent with proven skills ready for their next opportunity
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {professionals.map((pro, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 text-left">
              <div className="flex items-center gap-3 mb-6">
                <img src={pro.image} alt={pro.name} className="w-12 h-12 rounded-full object-cover bg-gray-200" />
                <div>
                  <h4 className="font-bold text-gray-900">{pro.name}</h4>
                  <p className="text-gray-500 text-xs">{pro.role}</p>
                </div>
              </div>

              <div className={`rounded-xl p-4 mb-6 flex justify-between items-center ${pro.metric ? 'bg-[#ECF5FD] border border-blue-100' : 'bg-[#ECF5FD] border border-gray-200'}`}>
                <div className="flex gap-3">
                  <Award size={18} className="text-gray-600 mt-1 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-gray-800 leading-tight">{pro.achievement}</p>
                    {pro.metric && <p className="text-[#449FED] text-sm font-bold mt-1">{pro.metric}</p>}
                  </div>
                </div>
                {pro.showArrow && <ChevronRight size={16} className="text-gray-400" />}
              </div>

              <div className="flex justify-between border-t border-gray-50 pt-4">
                <div>
                  <p className="text-lg font-bold text-gray-900">{pro.matches}</p>
                  <p className="text-[#449FED] text-xs font-medium">matches</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">{pro.callbacks}</p>
                  <p className="text-[#449FED] text-xs font-medium">callbacks</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SelectionPage;