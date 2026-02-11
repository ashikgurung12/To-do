import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaCode, 
  FaCheck, 
  FaArrowLeft, 
  FaCalendarAlt,
  FaLaptopCode,
  FaMobile,
  FaServer,
  FaCloud
} from 'react-icons/fa';

const CustomDevelopment = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceDetails = {
    title: 'Custom Development',
    icon: FaCode,
    description: 'Tailored software solutions built with modern technologies to meet your specific business requirements.',
    fullDescription: 'We specialize in building custom software solutions that address your unique business challenges. Using cutting-edge technologies and agile methodologies, we deliver robust, scalable applications that drive business value and competitive advantage.',
    price: 'Starting at $5,000',
    timeline: '4-12 weeks',
    technologies: ['React & Next.js', 'Node.js & Express', 'Python & Django', 'PostgreSQL & MongoDB', 'AWS & Azure', 'Docker & Kubernetes'],
    features: [
      'Full-Stack Web Application Development',
      'RESTful API Design & Development',
      'Database Architecture & Optimization',
      'Third-Party System Integration',
      'Cloud Deployment & DevOps',
      'Quality Assurance & Testing'
    ],
    process: [
      'Requirements Analysis & Planning',
      'UI/UX Design & Prototyping',
      'Agile Development & Iterations',
      'Quality Assurance & Testing',
      'Deployment & Launch',
      'Maintenance & Support'
    ]
  };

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
              <span className="text-[#e8e2d6]">CUSTOM DEVELOPMENT</span>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-[#3a4a5a] flex items-center justify-center border-2 border-[#5a6b82]">
                <FaCode className="text-3xl text-[#e8e2d6]" />
              </div>
            </div>

            <h1 className={`text-5xl font-bold font-mono mb-6 transition-colors duration-500 ${
              scrolled ? 'text-[#2c3846]' : 'text-[#e8e2d6]'
            }`}>
              Custom Development
            </h1>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-500 ${
              scrolled ? 'text-[#5a6b82]' : 'text-[#a8b4c4]'
            }`}>
              Bespoke software solutions engineered for your unique business needs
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
                <h2 className="text-3xl font-bold text-[#2c3846] font-mono mb-6">Development Expertise</h2>
                <p className="text-[#5a6b82] text-lg leading-relaxed mb-8">
                  {serviceDetails.fullDescription}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-[#f8f6f2] p-6 border border-[#e8e2d6]">
                    <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">INVESTMENT</h3>
                    <p className="text-2xl font-bold text-[#2c3846]">{serviceDetails.price}</p>
                  </div>
                  <div className="bg-[#f8f6f2] p-6 border border-[#e8e2d6]">
                    <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">TIMELINE</h3>
                    <p className="text-2xl font-bold text-[#2c3846]">{serviceDetails.timeline}</p>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Technologies We Use</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {serviceDetails.technologies.map((tech, index) => (
                      <div key={index} className="bg-[#f8f6f2] p-4 border border-[#e8e2d6] text-center">
                        <span className="text-[#5a6b82] font-medium">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Development Services</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {serviceDetails.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-[#5a6b82]">{feature}</span>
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
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Development Process</h3>
                <div className="space-y-3">
                  {serviceDetails.process.map((step, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-[#3a4a5a] text-[#e8e2d6] text-xs flex items-center justify-center font-mono">
                        {index + 1}
                      </div>
                      <span className="text-[#5a6b82] text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-2 border-[#c8bcac] p-6">
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Start Your Project</h3>
                <p className="text-[#5a6b82] text-sm mb-4">
                  Ready to build your custom solution?
                </p>
                <Link
                  to="/contact"
                  className="w-full bg-[#3a4a5a] hover:bg-[#2c3846] text-[#e8e2d6] px-6 py-4 font-semibold border-2 border-[#3a4a5a] hover:border-[#2c3846] transition-all duration-300 font-mono text-sm flex items-center justify-center space-x-3"
                >
                  <FaCalendarAlt />
                  <span>DISCUSS PROJECT</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomDevelopment;