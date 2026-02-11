import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaArrowLeft, FaCheck, FaCalendarAlt, FaBug, FaLock, FaUserShield, FaClipboardCheck } from 'react-icons/fa';

const SecurityAudit = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const auditTypes = [
    {
      icon: FaBug,
      title: 'Penetration Testing',
      description: 'Simulated cyber attacks to identify vulnerabilities'
    },
    {
      icon: FaLock,
      title: 'Vulnerability Assessment',
      description: 'Comprehensive scanning for security weaknesses'
    },
    {
      icon: FaUserShield,
      title: 'Security Compliance',
      description: 'Ensure compliance with industry standards'
    },
    {
      icon: FaClipboardCheck,
      title: 'Risk Analysis',
      description: 'Identify and prioritize security risks'
    }
  ];

  const securityStandards = [
    'OWASP Top 10',
    'NIST Framework',
    'ISO 27001',
    'GDPR Compliance',
    'HIPAA Requirements'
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
              <span className="text-[#e8e2d6]">SECURITY AUDIT</span>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-[#3a4a5a] flex items-center justify-center border-2 border-[#5a6b82]">
                <FaShieldAlt className="text-3xl text-[#e8e2d6]" />
              </div>
            </div>

            <h1 className={`text-5xl font-bold font-mono mb-6 transition-colors duration-500 ${
              scrolled ? 'text-[#2c3846]' : 'text-[#e8e2d6]'
            }`}>
              Security Audit
            </h1>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-500 ${
              scrolled ? 'text-[#5a6b82]' : 'text-[#a8b4c4]'
            }`}>
              Protect your digital assets with comprehensive security assessments, 
              vulnerability testing, and actionable recommendations to safeguard your systems.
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
                <h2 className="text-3xl font-bold text-[#2c3846] font-mono mb-6">Security Audit Overview</h2>
                <p className="text-[#5a6b82] text-lg leading-relaxed mb-8">
                  In an era of increasing cyber threats, proactive security measures are essential. 
                  Our comprehensive security audits identify vulnerabilities, assess risks, and provide 
                  actionable recommendations to protect your systems, data, and reputation.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-[#f8f6f2] p-6 border border-[#e8e2d6]">
                    <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">INVESTMENT</h3>
                    <p className="text-2xl font-bold text-[#2c3846]">Starting at $3,500</p>
                  </div>
                  <div className="bg-[#f8f6f2] p-6 border border-[#e8e2d6]">
                    <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">TIMELINE</h3>
                    <p className="text-2xl font-bold text-[#2c3846]">2-5 weeks</p>
                  </div>
                </div>

                {/* Audit Types */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Our Audit Services</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {auditTypes.map((audit, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-[#f8f6f2] border border-[#e8e2d6]">
                        <audit.icon className="text-[#3a4a5a] mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-[#3a4a5a] mb-1">{audit.title}</h4>
                          <p className="text-[#5a6b82] text-sm">{audit.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security Standards */}
                <div>
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Compliance Standards</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {securityStandards.map((standard, index) => (
                      <div key={index} className="bg-[#f8f6f2] border border-[#e8e2d6] p-4 text-center">
                        <span className="text-[#3a4a5a] font-medium text-sm">{standard}</span>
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
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Need Security Assessment?</h3>
                <p className="text-[#5a6b82] text-sm mb-4">
                  Protect your business from cyber threats with our comprehensive security audit services.
                </p>
                <Link
                  to="/contact"
                  className="w-full bg-[#3a4a5a] hover:bg-[#2c3846] text-[#e8e2d6] px-6 py-4 font-semibold border-2 border-[#3a4a5a] hover:border-[#2c3846] transition-all duration-300 font-mono text-sm flex items-center justify-center space-x-3"
                >
                  <FaCalendarAlt />
                  <span>SCHEDULE AUDIT</span>
                </Link>
              </div>

              {/* Quick Features */}
              <div className="bg-white border-2 border-[#c8bcac] p-6">
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Audit Deliverables</h3>
                <div className="space-y-3">
                  {[
                    'Detailed Vulnerability Report',
                    'Risk Assessment Matrix',
                    'Remediation Plan',
                    'Compliance Checklist',
                    'Security Recommendations'
                  ].map((deliverable, index) => (
                    <div key={index} className="flex items-center space-x-3 text-[#5a6b82]">
                      <FaCheck className="text-green-600 flex-shrink-0" />
                      <span className="text-sm">{deliverable}</span>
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

export default SecurityAudit;