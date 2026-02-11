import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaDatabase, FaArrowLeft, FaCheck, FaCalendarAlt, FaChartLine, FaServer, FaCloud } from 'react-icons/fa';

const DataSolutions = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: FaDatabase,
      title: 'Database Design & Architecture',
      description: 'Scalable database solutions optimized for performance and reliability'
    },
    {
      icon: FaChartLine,
      title: 'Business Intelligence',
      description: 'Advanced analytics and reporting dashboards for data-driven decisions'
    },
    {
      icon: FaServer,
      title: 'Data Warehousing',
      description: 'Centralized data storage solutions for enterprise-level analytics'
    },
    {
      icon: FaCloud,
      title: 'Cloud Data Migration',
      description: 'Seamless migration and transformation of legacy data systems'
    }
  ];

  const processSteps = [
    'Data Assessment & Analysis',
    'Solution Architecture Design',
    'Implementation & Migration',
    'Testing & Optimization',
    'Training & Support'
  ];

  return (
    <div className="min-h-screen bg-[#f5f3f0]">
      {/* Header Section */}
      <section className={`pt-32 pb-20 transition-all duration-500 ${
        scrolled ? 'bg-[#e8e2d6]' : 'bg-[#3a4a5a]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Breadcrumb */}
            <div className="flex justify-center items-center space-x-2 text-sm text-[#8c9aad] font-mono mb-6">
              <Link to="/" className="hover:text-[#e8e2d6] transition duration-300">HOME</Link>
              <span>/</span>
              <Link to="/services" className="hover:text-[#e8e2d6] transition duration-300">SERVICES</Link>
              <span>/</span>
              <span className="text-[#e8e2d6]">DATA SOLUTIONS</span>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-[#3a4a5a] flex items-center justify-center border-2 border-[#5a6b82]">
                <FaDatabase className="text-3xl text-[#e8e2d6]" />
              </div>
            </div>

            <h1 className={`text-5xl font-bold font-mono mb-6 transition-colors duration-500 ${
              scrolled ? 'text-[#2c3846]' : 'text-[#e8e2d6]'
            }`}>
              Data Solutions
            </h1>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-500 ${
              scrolled ? 'text-[#5a6b82]' : 'text-[#a8b4c4]'
            }`}>
              Transform your data into actionable insights with comprehensive data management, 
              analytics, and business intelligence solutions tailored to your business needs.
            </p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 bg-[#e8e2d6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-white border-2 border-[#c8bcac] p-8 mb-8">
                <h2 className="text-3xl font-bold text-[#2c3846] font-mono mb-6">Data Solutions Overview</h2>
                <p className="text-[#5a6b82] text-lg leading-relaxed mb-8">
                  In today's data-driven world, effective data management is crucial for business success. 
                  Our comprehensive data solutions help you collect, process, analyze, and leverage your 
                  data to drive informed decisions and gain competitive advantage.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-[#f8f6f2] p-6 border border-[#e8e2d6]">
                    <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">INVESTMENT</h3>
                    <p className="text-2xl font-bold text-[#2c3846]">Starting at $4,500</p>
                  </div>
                  <div className="bg-[#f8f6f2] p-6 border border-[#e8e2d6]">
                    <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">TIMELINE</h3>
                    <p className="text-2xl font-bold text-[#2c3846]">4-10 weeks</p>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Our Data Solutions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-[#f8f6f2] border border-[#e8e2d6]">
                        <feature.icon className="text-[#3a4a5a] mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-[#3a4a5a] mb-1">{feature.title}</h4>
                          <p className="text-[#5a6b82] text-sm">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Process */}
                <div>
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Implementation Process</h3>
                  <div className="space-y-3">
                    {processSteps.map((step, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 bg-[#f8f6f2] border border-[#e8e2d6]">
                        <div className="w-8 h-8 bg-[#3a4a5a] text-[#e8e2d6] flex items-center justify-center font-mono text-sm font-bold">
                          {index + 1}
                        </div>
                        <span className="text-[#3a4a5a] font-medium">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Link
                to="/services"
                className="flex items-center space-x-3 text-[#5a6b82] hover:text-[#3a4a5a] font-semibold transition duration-300 group"
              >
                <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" />
                <span>BACK TO ALL SERVICES</span>
              </Link>

              <div className="bg-white border-2 border-[#c8bcac] p-6">
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Ready to Transform Your Data?</h3>
                <p className="text-[#5a6b82] text-sm mb-4">
                  Let's discuss how our Data Solutions can unlock insights and drive your business forward.
                </p>
                <Link
                  to="/contact"
                  className="w-full bg-[#3a4a5a] hover:bg-[#2c3846] text-[#e8e2d6] px-6 py-4 font-semibold border-2 border-[#3a4a5a] hover:border-[#2c3846] transition-all duration-300 font-mono text-sm flex items-center justify-center space-x-3"
                >
                  <FaCalendarAlt />
                  <span>SCHEDULE CONSULTATION</span>
                </Link>
              </div>

              {/* Quick Features */}
              <div className="bg-white border-2 border-[#c8bcac] p-6">
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">What You'll Get</h3>
                <div className="space-y-3">
                  {[
                    'Custom Database Design',
                    'Advanced Analytics',
                    'Real-time Reporting',
                    'Data Security',
                    'Scalable Architecture'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3 text-[#5a6b82]">
                      <FaCheck className="text-green-600 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataSolutions;