import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaMobile, 
  FaCheck, 
  FaArrowLeft, 
  FaCalendarAlt,
  FaApple,
  FaAndroid,
  FaReact,
  FaGlobe,
  FaRocket,
  FaTools,
  FaLightbulb,
  FaUsers
} from 'react-icons/fa';

const MobileDevelopment = () => {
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
    title: 'Mobile Development',
    icon: FaMobile,
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    fullDescription: 'We build high-performance mobile applications that provide seamless user experiences across all devices and platforms. From native iOS/Android development to cross-platform solutions, we deliver apps that users love.',
    price: 'Starting at $8,000',
    timeline: '6-16 weeks',
    platforms: [
      { name: 'iOS Native', icon: FaApple, description: 'Swift & Objective-C' },
      { name: 'Android Native', icon: FaAndroid, description: 'Kotlin & Java' },
      { name: 'Cross-Platform', icon: FaReact, description: 'React Native & Flutter' },
      { name: 'PWA', icon: FaGlobe, description: 'Progressive Web Apps' }
    ],
    features: [
      'Native iOS & Android Development',
      'Cross-Platform App Development',
      'UI/UX Design for Mobile',
      'API Integration & Backend Services',
      'App Store Deployment',
      'Performance Optimization'
    ],
    process: [
      'Mobile Strategy & Planning',
      'UI/UX Design & Prototyping',
      'Development & Testing',
      'App Store Submission',
      'Launch & Marketing',
      'Maintenance & Updates'
    ],
    benefits: [
      'Reach users on their preferred devices',
      'Enhanced user engagement and retention',
      'Offline functionality and push notifications',
      'Access to device hardware features',
      'App store visibility and credibility'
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
              <span className="text-[#e8e2d6]">MOBILE DEVELOPMENT</span>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-[#3a4a5a] flex items-center justify-center border-2 border-[#5a6b82]">
                <FaMobile className="text-3xl text-[#e8e2d6]" />
              </div>
            </div>

            <h1 className={`text-5xl font-bold font-mono mb-6 transition-colors duration-500 ${
              scrolled ? 'text-[#2c3846]' : 'text-[#e8e2d6]'
            }`}>
              Mobile Development
            </h1>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-500 ${
              scrolled ? 'text-[#5a6b82]' : 'text-[#a8b4c4]'
            }`}>
              Powerful mobile experiences that engage users and drive business growth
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
                <h2 className="text-3xl font-bold text-[#2c3846] font-mono mb-6">Mobile Solutions</h2>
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

                {/* Platforms */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Development Platforms</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {serviceDetails.platforms.map((platform, index) => (
                      <div key={index} className="bg-[#f8f6f2] p-6 border border-[#e8e2d6] text-center hover:border-[#3a4a5a] transition duration-300 group">
                        <platform.icon className="text-3xl text-[#3a4a5a] mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                        <h4 className="font-semibold text-[#3a4a5a] mb-2">{platform.name}</h4>
                        <p className="text-[#5a6b82] text-sm">{platform.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Development Services</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {serviceDetails.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 hover:bg-[#f8f6f2] rounded transition duration-200">
                        <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-[#5a6b82]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Process */}
                <div>
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Our Mobile Development Process</h3>
                  <div className="space-y-4">
                    {serviceDetails.process.map((step, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-[#f8f6f2] border border-[#e8e2d6] rounded">
                        <div className="w-8 h-8 bg-[#3a4a5a] text-[#e8e2d6] rounded-full flex items-center justify-center text-sm font-bold font-mono flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#3a4a5a] mb-1">{step}</h4>
                        </div>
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
                className="flex items-center space-x-3 text-[#5a6b82] hover:text-[#3a4a5a] font-semibold transition duration-300 group p-4 bg-white border-2 border-[#c8bcac] hover:border-[#3a4a5a]"
              >
                <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" />
                <span>BACK TO ALL SERVICES</span>
              </Link>

              <div className="bg-white border-2 border-[#c8bcac] p-6">
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Benefits</h3>
                <div className="space-y-3">
                  {serviceDetails.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <FaLightbulb className="text-yellow-500 mt-1 flex-shrink-0" />
                      <span className="text-[#5a6b82] text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-2 border-[#c8bcac] p-6">
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Start Your Mobile Project</h3>
                <p className="text-[#5a6b82] text-sm mb-4">
                  Ready to build your mobile application?
                </p>
                <Link
                  to="/contact"
                  className="w-full bg-[#3a4a5a] hover:bg-[#2c3846] text-[#e8e2d6] px-6 py-4 font-semibold border-2 border-[#3a4a5a] hover:border-[#2c3846] transition-all duration-300 font-mono text-sm flex items-center justify-center space-x-3"
                >
                  <FaCalendarAlt />
                  <span>DISCUSS PROJECT</span>
                </Link>
              </div>

              {/* Related Services */}
              <div className="bg-white border-2 border-[#c8bcac] p-6">
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Related Services</h3>
                <div className="space-y-3">
                  <Link
                    to="/services/design"
                    className="flex items-center space-x-3 p-3 text-[#5a6b82] hover:bg-[#f8f6f2] hover:text-[#3a4a5a] transition duration-300 group"
                  >
                    <FaReact className="text-lg text-[#8c9aad] group-hover:text-[#3a4a5a]" />
                    <span className="font-medium">UI/UX Design</span>
                  </Link>
                  <Link
                    to="/services/development"
                    className="flex items-center space-x-3 p-3 text-[#5a6b82] hover:bg-[#f8f6f2] hover:text-[#3a4a5a] transition duration-300 group"
                  >
                    <FaTools className="text-lg text-[#8c9aad] group-hover:text-[#3a4a5a]" />
                    <span className="font-medium">Custom Development</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2c3846] font-mono mb-4">Why Choose Our Mobile Development</h2>
            <p className="text-lg text-[#5a6b82] max-w-2xl mx-auto">
              We deliver mobile solutions that drive real business results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#e8e2d6] border-2 border-[#c8bcac] mx-auto flex items-center justify-center mb-4">
                <FaRocket className="text-2xl text-[#3a4a5a]" />
              </div>
              <h3 className="text-xl font-bold text-[#2c3846] font-mono mb-3">Performance</h3>
              <p className="text-[#5a6b82]">Lightning-fast apps optimized for speed and efficiency</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#e8e2d6] border-2 border-[#c8bcac] mx-auto flex items-center justify-center mb-4">
                <FaUsers className="text-2xl text-[#3a4a5a]" />
              </div>
              <h3 className="text-xl font-bold text-[#2c3846] font-mono mb-3">User Experience</h3>
              <p className="text-[#5a6b82]">Intuitive interfaces designed for mobile-first experiences</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#e8e2d6] border-2 border-[#c8bcac] mx-auto flex items-center justify-center mb-4">
                <FaTools className="text-2xl text-[#3a4a5a]" />
              </div>
              <h3 className="text-xl font-bold text-[#2c3846] font-mono mb-3">Maintenance</h3>
              <p className="text-[#5a6b82]">Ongoing support and updates to keep your app current</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#3a4a5a] border-t border-[#47566a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaMobile className="text-4xl text-[#e8e2d6] mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-[#e8e2d6] font-mono mb-6">
            Ready to Go Mobile?
          </h2>
          <p className="text-xl text-[#a8b4c4] mb-8 max-w-2xl mx-auto">
            Let's build a mobile application that engages your users and grows your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#e8e2d6] hover:bg-[#d8d0c0] text-[#3a4a5a] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#d8d0c0] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
            >
              <FaCalendarAlt />
              <span>START MOBILE PROJECT</span>
            </Link>
            <Link
              to="/services"
              className="bg-transparent hover:bg-[#47566a] text-[#e8e2d6] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#47566a] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
            >
              <FaTools />
              <span>VIEW ALL SERVICES</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2c3846] border-t border-[#47566a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="w-10 h-10 bg-[#47566a] rounded-sm border-2 border-[#5a6b82] flex items-center justify-center">
                <span className="font-bold text-[#e8e2d6] font-mono text-sm">TI</span>
              </div>
              <span className="text-xl font-bold text-[#e8e2d6] font-mono">TrackIt Pro</span>
            </div>
            <p className="text-[#8c9aad] font-mono text-sm">
              Professional Task Suite • Since 1998 • Concept by Ashik Gurung
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MobileDevelopment;