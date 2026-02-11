import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlay, FaArrowRight, FaCalendarCheck, FaChartLine } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="bg-[#f5f1e8] text-[#2c2c2c] py-16 sm:py-24 border-b border-[#d4cdbf]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          {/* Vintage Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-[#e8e0d0] border border-[#c4b8a5] rounded-full mb-6">
            <FaCalendarCheck className="text-[#8c7b6b] mr-2" />
            <span className="text-sm font-medium text-[#6b5c48] uppercase tracking-wide">
              Since 1998 • Trusted Worldwide
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold tracking-tight leading-tight">
            <span className="text-[#2c2c2c]">Organize Your Work</span>
            <br />
            <span className="text-[#6b5c48] italic font-light">The Professional Way</span>
          </h1>
          
          <p className="mt-6 text-lg text-[#5a5248] max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
            Enterprise-grade task management built on decades of productivity research. 
            Streamline workflows, enhance collaboration, and achieve measurable results.
          </p>

          {/* Stats */}
          <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#8c7b6b]">98%</div>
              <div className="text-sm text-[#6b5c48]">Efficiency Gain</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#8c7b6b]">10K+</div>
              <div className="text-sm text-[#6b5c48]">Teams Served</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#8c7b6b]">24/7</div>
              <div className="text-sm text-[#6b5c48]">Support</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/signup"
              className="group bg-[#8c7b6b] hover:bg-[#6b5c48] text-[#f5f1e8] px-8 py-4 rounded-none border border-[#6b5c48] font-semibold transition-all duration-300 flex items-center justify-center space-x-3 shadow-sm hover:shadow-md"
            >
              <FaChartLine className="text-[#d4cdbf]" />
              <span>Start Free Trial</span>
              <FaArrowRight className="text-[#d4cdbf] group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            
            <Link
              to="/demo"
              className="group bg-transparent hover:bg-[#e8e0d0] text-[#8c7b6b] px-8 py-4 rounded-none border border-[#c4b8a5] font-semibold transition-all duration-300 flex items-center justify-center space-x-3"
            >
              <FaPlay className="text-[#8c7b6b]" />
              <span>Watch Demo</span>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 text-center lg:text-left">
            <p className="text-sm text-[#8c7b6b] font-light">
              Trusted by Fortune 500 companies since 1998
            </p>
          </div>
        </div>

        {/* Visual Element - 90s Inspired */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end">
          <div className="relative">
            {/* Main Card */}
            <div className="bg-white border-2 border-[#d4cdbf] p-6 shadow-lg transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-[#f5f1e8] border border-[#d4cdbf] p-4">
                {/* 90s Style Header */}
                <div className="bg-[#8c7b6b] text-[#f5f1e8] px-4 py-2 mb-4 text-sm font-mono uppercase tracking-wide">
                  Task Dashboard v2.1
                </div>
                
                {/* Content Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Task List */}
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-[#6b5c48] border-b border-[#d4cdbf] pb-1">
                      Today's Priority
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-[#8c7b6b]"></div>
                      <span className="text-sm text-[#5a5248]">Quarterly Report</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-[#c4b8a5]"></div>
                      <span className="text-sm text-[#5a5248]">Team Meeting</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-[#c4b8a5]"></div>
                      <span className="text-sm text-[#5a5248]">Client Proposal</span>
                    </div>
                  </div>
                  
                  {/* Progress */}
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-[#6b5c48] border-b border-[#d4cdbf] pb-1">
                      Weekly Progress
                    </div>
                    <div className="text-2xl font-bold text-[#8c7b6b]">78%</div>
                    <div className="w-full bg-[#e8e0d0] h-2">
                      <div className="bg-[#8c7b6b] h-2" style={{ width: '78%' }}></div>
                    </div>
                    <div className="text-xs text-[#8c7b6b]">15/19 Tasks Complete</div>
                  </div>
                </div>
                
                {/* Status Bar */}
                <div className="mt-4 pt-3 border-t border-[#d4cdbf] flex justify-between text-xs text-[#8c7b6b]">
                  <span>Ready</span>
                  <span>System: Online</span>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#e8e0d0] border border-[#c4b8a5] transform rotate-12 opacity-80"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#8c7b6b] opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;