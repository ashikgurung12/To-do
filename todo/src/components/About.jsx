import React from 'react';
import { FaUsers, FaRocket, FaAward, FaHistory, FaChartLine, FaCog, FaHandshake, FaLightbulb } from 'react-icons/fa';

const About = () => {
  const teamMembers = [
    { name: "Ashik Gurung", role: "Founder & CEO", year: "Since 1998" },
    { name: "Sarah Chen", role: "Lead Developer", year: "Since 2001" },
    { name: "Marcus Johnson", role: "UX Director", year: "Since 2003" },
    { name: "Elena Rodriguez", role: "Support Manager", year: "Since 2005" }
  ];

  const milestones = [
    { year: "1998", event: "TrackIt Founded", description: "First version launched for Windows 95" },
    { year: "2002", event: "Web Version", description: "Browser-based platform released" },
    { year: "2008", event: "10K Users", description: "Reached milestone of 10,000 active teams" },
    { year: "2015", event: "Mobile Launch", description: "iOS and Android apps released" },
    { year: "2023", event: "v2.1 Update", description: "Latest major feature release" }
  ];

  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      {/* Header Section */}
      <section className="bg-[#3a4a5a] text-[#e8e2d6] py-16 border-b border-[#47566a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-[#47566a] border border-[#5a6b82] rounded-full mb-6">
              <FaHistory className="text-[#a8b4c4] mr-2" />
              <span className="text-sm font-mono text-[#a8b4c4] uppercase tracking-wide">
                Established 1998
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-mono mb-6">
              About <span className="text-[#8c9aad]">TrackIt</span>
            </h1>
            <p className="text-xl text-[#a8b4c4] max-w-3xl mx-auto leading-relaxed">
              For over two decades, we've been revolutionizing task management with 
              reliable, professional-grade solutions that stand the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white border-b border-[#d4cdbf]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Mission Text */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#e8e2d6] border border-[#c8bcac] flex items-center justify-center">
                  <FaLightbulb className="text-2xl text-[#5a6b82]" />
                </div>
                <h2 className="text-3xl font-bold font-mono text-[#3a4a5a]">Our Mission</h2>
              </div>
              <p className="text-lg text-[#5a5248] leading-relaxed">
                In an era of fleeting trends and constant change, TrackIt remains committed 
                to providing stable, dependable task management tools that professionals 
                can rely on day after day, year after year.
              </p>
              <p className="text-lg text-[#5a5248] leading-relaxed">
                Founded during the dawn of the digital productivity revolution, we've 
                maintained our core philosophy: simplicity, reliability, and power should 
                never be mutually exclusive.
              </p>
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex items-center space-x-2 text-sm text-[#8c7b6b]">
                  <FaChartLine className="text-[#5a6b82]" />
                  <span>98% Customer Satisfaction</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-[#8c7b6b]">
                  <FaUsers className="text-[#5a6b82]" />
                  <span>10K+ Teams Served</span>
                </div>
              </div>
            </div>

            {/* Mission Visual */}
            <div className="relative">
              <div className="bg-[#e8e2d6] border-2 border-[#c8bcac] p-8 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="bg-white border border-[#c8bcac] p-6">
                  <div className="bg-[#3a4a5a] text-[#e8e2d6] px-4 py-2 mb-4 text-sm font-mono uppercase tracking-wide inline-block">
                    Core Values
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-3 border border-[#e8e2d6] hover:border-[#c8bcac] transition duration-300">
                      <FaCog className="text-2xl text-[#5a6b82]" />
                      <div>
                        <h4 className="font-bold text-[#3a4a5a] font-mono">Reliability</h4>
                        <p className="text-sm text-[#5a5248]">Built to last since 1998</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-3 border border-[#e8e2d6] hover:border-[#c8bcac] transition duration-300">
                      <FaHandshake className="text-2xl text-[#5a6b82]" />
                      <div>
                        <h4 className="font-bold text-[#3a4a5a] font-mono">Trust</h4>
                        <p className="text-sm text-[#5a5248]">Enterprise-grade security</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-3 border border-[#e8e2d6] hover:border-[#c8bcac] transition duration-300">
                      <FaRocket className="text-2xl text-[#5a6b82]" />
                      <div>
                        <h4 className="font-bold text-[#3a4a5a] font-mono">Innovation</h4>
                        <p className="text-sm text-[#5a5248]">Timeless solutions</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#5a6b82] opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-[#e8e2d6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <FaHistory className="text-2xl text-[#5a6b82]" />
              <h2 className="text-3xl font-bold font-mono text-[#3a4a5a]">Our Journey</h2>
            </div>
            <p className="text-lg text-[#5a5248] max-w-2xl mx-auto">
              From humble beginnings to trusted enterprise partner - our timeline tells the story.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#c8bcac] h-full"></div>
            
            {/* Timeline Items */}
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white border border-[#c8bcac] p-6 transform hover:scale-105 transition duration-300">
                      <div className="text-2xl font-bold font-mono text-[#3a4a5a] mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-lg font-bold text-[#5a6b82] mb-2">
                        {milestone.event}
                      </h3>
                      <p className="text-[#5a5248]">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Year Marker */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-[#3a4a5a] border-4 border-[#e8e2d6] rounded-full flex items-center justify-center z-10">
                    <span className="text-white font-bold font-mono text-sm">{milestone.year}</span>
                  </div>
                  
                  {/* Empty spacer for alternating sides */}
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <FaUsers className="text-2xl text-[#5a6b82]" />
              <h2 className="text-3xl font-bold font-mono text-[#3a4a5a]">Our Team</h2>
            </div>
            <p className="text-lg text-[#5a5248] max-w-2xl mx-auto">
              Dedicated professionals committed to maintaining the TrackIt legacy of excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={member.name} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-32 h-32 mx-auto bg-[#e8e2d6] border-2 border-[#c8bcac] rounded-full flex items-center justify-center group-hover:border-[#5a6b82] transition duration-300">
                    <div className="w-28 h-28 bg-[#3a4a5a] rounded-full flex items-center justify-center text-white font-bold text-2xl font-mono">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-[#5a6b82] text-white px-3 py-1 rounded-full text-xs font-mono">
                    {member.year}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-[#3a4a5a] mb-2">{member.name}</h3>
                <p className="text-[#5a6b82] font-mono text-sm mb-2">{member.role}</p>
                <div className="w-12 h-1 bg-[#c8bcac] mx-auto group-hover:bg-[#5a6b82] transition duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#3a4a5a] text-[#e8e2d6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <FaAward className="text-4xl text-[#8c9aad] mx-auto mb-4" />
              <div className="text-3xl font-bold font-mono">25+</div>
              <div className="text-sm text-[#a8b4c4] font-mono">Years Experience</div>
            </div>
            <div className="space-y-2">
              <FaUsers className="text-4xl text-[#8c9aad] mx-auto mb-4" />
              <div className="text-3xl font-bold font-mono">10K+</div>
              <div className="text-sm text-[#a8b4c4] font-mono">Teams Served</div>
            </div>
            <div className="space-y-2">
              <FaChartLine className="text-4xl text-[#8c9aad] mx-auto mb-4" />
              <div className="text-3xl font-bold font-mono">98%</div>
              <div className="text-sm text-[#a8b4c4] font-mono">Satisfaction Rate</div>
            </div>
            <div className="space-y-2">
              <FaRocket className="text-4xl text-[#8c9aad] mx-auto mb-4" />
              <div className="text-3xl font-bold font-mono">v2.1</div>
              <div className="text-sm text-[#a8b4c4] font-mono">Current Version</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;