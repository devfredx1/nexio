import React from 'react';
import { Building2, MapPin, Clock } from 'lucide-react';

const OpportunitiesSection = () => {
  const jobs = [
    {
      title: "Senior React Developer",
      company: "Techflow Inc",
      type: "Full Time",
      location: "Remote",
      salary: "₦3M-₦6M",
      posted: "2 hrs ago",
      urgent: true,
      tags: ["React", "TypeSetting", "GraphQL"]
    },
    {
      title: "Product Designer",
      company: "DesignStudio",
      type: "Contract",
      location: "Hybrid",
      salary: "₦750k-₦1M",
      posted: "1 hrs ago",
      urgent: false,
      tags: ["Figma", "User Research", "Design System"]
    },
    {
      title: "UI/UX Tutor",
      company: "Stangency",
      type: "Contract",
      location: "Remote",
      salary: "₦250k-₦500k",
      posted: "1 hrs ago",
      urgent: true,
      tags: ["Figma", "Design Principles", "Design AI"]
    }
  ];

  return (
    <div className="bg-gray-50 p-6 md:p-20 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="font-medium mb-4" style={{ color: '#FFA012' }}>Opportunities</p>
            <h1 className="text-3xl md:text-4xl font-semibold mb-4" style={{ color: '#0F172A' }}>
              Ready for <span style={{ color: '#FFA012' }}>Proven Talent</span>
            </h1>
            <p style={{ color: '#475569' }} className="text-md">
              Companies actively seeking verified professionals. Skip the queue.
            </p>
          </div>
          <button 
            className="px-8 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90 h-fit"
            style={{ backgroundColor: '#FFA012' }}
          >
            View all Jobs
          </button>
        </div>
        <div className="space-y-4">
          {jobs.map((job, index) => (
            <div 
              key={index} 
              className="border border-[#E2E8F0] rounded-xl p-6 hover:shadow-md"
            >
              <div className="flex flex-col md:flex-row justify-between gap-4">
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-2xl font-semibold" style={{ color: '#0F172A' }}>{job.title}</h3>
                    {job.urgent && (
                      <span 
                        className="text-[10px] px-3 py-1 rounded-full border uppercase font-semibold"
                        style={{ backgroundColor: '#FFF6E7', color: '#FFA012', borderColor: '#FFA012' }}
                      >
                        Urgent
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4" style={{ color: '#475569' }}>
                    <Building2 size={16} />
                    <span className="text-sm font-medium">{job.company}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-6" style={{ color: '#475569' }}>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span className="text-sm">{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      <span className="text-sm">{job.type}</span>
                    </div>
                    <div className="font-semibold text-sm">
                      {job.salary}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-2 justify-end">
                    {job.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-4 py-1.5 rounded-full border text-xs font-medium"
                        style={{ color: '#0F172A', borderColor: '#E2E8F0' }}
                      >
                        {tag}
                      </span>
                    ))}
                    <button 
                      className="px-6 py-2 rounded-lg text-white font-semibold text-sm ml-2"
                      style={{ backgroundColor: '#449FED' }}
                    >
                      Apply
                    </button>
                  </div>
                  <span style={{ color: '#475569' }} className="text-xs font-medium">
                    {job.posted}
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OpportunitiesSection;