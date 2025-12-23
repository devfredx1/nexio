import React from 'react';
import { Sparkles, MoreHorizontal } from 'lucide-react';
import { assets } from '../assets/assets';

const Hero = () => {
  const headingStyle = {
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: '600',
    lineHeight: '120%',
    letterSpacing: '0%',
  };

  return (
    <section className="relative w-full bg-[#F8FAFC] overflow-hidden flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 py-16 sm:py-20">

      <div
        className="
          absolute top-[6%] left-[3%]
          bg-white border border-gray-100
          w-[150px] sm:w-[170px] md:w-[200px]
          p-2 sm:p-3
          rounded-xl
          rotate-[-12deg] sm:rotate-[-16deg] md:rotate-[-20deg]
          scale-90 sm:scale-95 md:scale-100
        "
      >
        <div className="flex justify-between items-start">
          <div className="flex gap-2">
            <img src={assets.card_one} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full" alt="" />
            <div>
              <h4 className="text-[9px] sm:text-[10px] font-bold text-gray-800">
                Clifford Bigred
              </h4>
              <p className="text-[7px] sm:text-[8px] text-gray-500">
                Product designer
              </p>
            </div>
          </div>
          <MoreHorizontal size={10} className="text-gray-400" />
        </div>
        <p className="text-[#449FED] text-[8px] sm:text-[9px] font-semibold mt-1">
          23 job matches so far
        </p>
      </div>

      <div
        className="
          absolute top-[6%] right-[3%]
          bg-white border border-gray-100
          w-[150px] sm:w-[170px] md:w-[200px]
          p-2 sm:p-3
          rounded-xl
          rotate-[10deg] sm:rotate-[14deg] md:rotate-[18deg]
          scale-90 sm:scale-95 md:scale-100
        "
      >
        <div className="flex justify-between items-start">
          <div className="flex gap-2">
            <img src={assets.card_two} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full" alt="" />
            <div>
              <h4 className="text-[9px] sm:text-[10px] font-bold text-gray-800">
                Martha Aston
              </h4>
              <p className="text-[7px] sm:text-[8px] text-gray-500">
                Backend Developer
              </p>
            </div>
          </div>
          <MoreHorizontal size={10} className="text-gray-400" />
        </div>
        <p className="text-[#449FED] text-[8px] sm:text-[9px] font-semibold mt-1">
          14 callbacks
        </p>
      </div>

      <div
        className="
          absolute bottom-[30%] left-[5%]
          hidden xl:flex
          bg-[#449FED] text-white
          w-[200px] h-[55px]
          p-3 gap-2
          rounded-[100px_4px_28px_100px]
        "
      >
        <img
          src={assets.card_three}
          className="w-8 h-8 rounded-full border border-white/30"
          alt=""
        />
        <div>
          <h4 className="text-[10px] font-bold leading-tight">
            Clara Temi
          </h4>
          <p className="text-[8px] opacity-80">
            Project Manager
          </p>
        </div>
      </div>
      <div className="max-w-[1200px] w-full text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-gray-50/50 text-gray-600 text-xs sm:text-sm mb-6 sm:mb-8">
          <Sparkles size={16} className="text-gray-400" />
          <span className="font-medium">The Future of Talent Discovery</span>
        </div>

        <h1
          className="hidden md:block text-gray-900 mb-6"
          style={{ ...headingStyle, fontSize: 'clamp(42px, 5vw, 65px)' }}
        >
          Prove Your <span className="text-[#449FED]">Capability</span> <br />
          Not Just Your Resume
        </h1>

        <h1 className="md:hidden text-3xl sm:text-4xl font-bold mb-6 text-gray-900">
          Prove Your <span className="text-[#449FED]">Capability</span> Not Just Your Resume
        </h1>

        <p className="text-gray-500 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 px-2">
          Skip the CV. Skip LinkedIn. Show real work with measurable impact and
          get matched to companies actively looking for your proof.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <button className="px-8 py-4 rounded-xl border border-[#449FED] text-[#449FED] font-semibold w-full sm:w-auto">
            See How it Works
          </button>
          <button className="px-8 py-4 rounded-xl bg-[#449FED] text-white font-semibold w-full sm:w-auto">
            Start Building Proof
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
