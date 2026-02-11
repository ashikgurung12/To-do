import React, { useState, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { 
  FaChartLine, 
  FaCode, 
  FaPaintBrush, 
  FaMobile, 
  FaDatabase, 
  FaShieldAlt,
  FaRocket,
  FaCheck,
  FaArrowRight,
  FaCalendarAlt,
  FaUsers,
  FaLightbulb,
  FaArrowLeft,
  FaCog,
  FaSync,
  FaTools
} from 'react-icons/fa';

const Services = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const location = useLocation();
  const { serviceId } = useParams();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset active service when location changes
  useEffect(() => {
    // Reset activeService when navigating away from service detail page
    setActiveService(null);
  }, [location.pathname]);

  // Set active service based on route - only when serviceId is present
  useEffect(() => {
    if (serviceId) {
      const service = allServices.find(s => s.id === serviceId);
      setActiveService(service);
      // Scroll to top when service changes
      window.scrollTo(0, 0);
    } else {
      setActiveService(null);
    }
  }, [serviceId]);

  const mainServices = [
    {
      id: 'consulting',
      icon: FaChartLine,
      title: 'Strategic Consulting',
      description: 'Expert guidance to optimize your business processes and maximize efficiency with proven methodologies.',
      features: ['Process Analysis', 'Workflow Optimization', 'Performance Metrics', 'Strategic Planning'],
      price: 'Starting at $2,500',
      timeline: '2-4 weeks',
      fullDescription: 'Our strategic consulting services provide comprehensive business analysis and optimization strategies. We help organizations streamline operations, improve efficiency, and achieve sustainable growth through data-driven insights and industry best practices.',
      detailedFeatures: [
        {
          title: 'Business Process Analysis',
          description: 'Comprehensive evaluation of your current workflows and identification of improvement opportunities'
        },
        {
          title: 'Performance Optimization',
          description: 'Implementation of metrics and KPIs to track and enhance organizational performance'
        },
        {
          title: 'Strategic Roadmapping',
          description: 'Development of long-term business strategies aligned with your organizational goals'
        }
      ]
    },
    {
      id: 'development',
      icon: FaCode,
      title: 'Custom Development',
      description: 'Tailored software solutions built with modern technologies to meet your specific business requirements.',
      features: ['Web Applications', 'API Development', 'System Integration', 'Quality Assurance'],
      price: 'Starting at $5,000',
      timeline: '4-12 weeks',
      fullDescription: 'We specialize in building custom software solutions that address your unique business challenges. Using cutting-edge technologies and agile methodologies, we deliver robust, scalable applications that drive business value and competitive advantage.',
      detailedFeatures: [
        {
          title: 'Full-Stack Development',
          description: 'End-to-end development of web applications using modern frameworks and technologies'
        },
        {
          title: 'API & Integration',
          description: 'Seamless integration with existing systems and third-party services through robust APIs'
        },
        {
          title: 'Quality Assurance',
          description: 'Comprehensive testing and quality control to ensure reliable, bug-free applications'
        }
      ]
    },
    {
      id: 'design',
      icon: FaPaintBrush,
      title: 'UI/UX Design',
      description: 'User-centered design solutions that create engaging experiences and drive customer satisfaction.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
      price: 'Starting at $3,000',
      timeline: '3-6 weeks',
      fullDescription: 'Our UI/UX design services focus on creating intuitive, visually appealing interfaces that enhance user engagement and satisfaction. We combine user research, modern design principles, and iterative testing to deliver exceptional digital experiences.',
      detailedFeatures: [
        {
          title: 'User Research & Testing',
          description: 'In-depth user research and usability testing to inform design decisions'
        },
        {
          title: 'Interactive Prototyping',
          description: 'High-fidelity prototypes that demonstrate user flows and interactions'
        },
        {
          title: 'Design System Development',
          description: 'Comprehensive design systems for consistent brand experiences across platforms'
        }
      ]
    }
  ];

  const additionalServices = [
    {
      id: 'mobile',
      icon: FaMobile,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      fullDescription: 'We build high-performance mobile applications that provide seamless user experiences across all devices and platforms.',
      features: ['Native iOS/Android', 'Cross-Platform', 'App Store Deployment', 'Performance Optimization']
    },
    {
      id: 'data',
      icon: FaDatabase,
      title: 'Data Solutions',
      description: 'Database design, optimization, and business intelligence solutions.',
      fullDescription: 'Transform your data into actionable insights with our comprehensive data solutions and business intelligence services.',
      features: ['Database Design', 'ETL Processes', 'Data Warehousing', 'Analytics Dashboards']
    },
    {
      id: 'security',
      icon: FaShieldAlt,
      title: 'Security Audit',
      description: 'Comprehensive security assessments and vulnerability testing.',
      fullDescription: 'Protect your digital assets with our thorough security audits and vulnerability assessments.',
      features: ['Penetration Testing', 'Security Assessment', 'Compliance Review', 'Risk Mitigation']
    }
  ];

  const allServices = [...mainServices, ...additionalServices];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We analyze your requirements and define project scope'
    },
    {
      step: '02',
      title: 'Planning',
      description: 'Detailed project roadmap and timeline development'
    },
    {
      step: '03',
      title: 'Execution',
      description: 'Agile development with regular progress updates'
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Thorough testing and deployment with ongoing support'
    }
  ];

  // Individual Service Page
  if (activeService) {
    return (
      <div className="min-h-screen bg-[#f5f3f0]">
        {/* Header Section */}
        <section className={`pt-32 pb-20 transition-all duration-500 ${
          scrolled ? 'bg-[#e8e2d6]' : 'bg-[#3a4a5a]'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              {/* 90s Style Breadcrumb */}
              <div className="flex justify-center items-center space-x-2 text-sm text-[#8c9aad] font-mono mb-6">
                <Link to="/" className="hover:text-[#e8e2d6] transition duration-300">HOME</Link>
                <span>/</span>
                <Link to="/services" className="hover:text-[#e8e2d6] transition duration-300">SERVICES</Link>
                <span>/</span>
                <span className="text-[#e8e2d6]">{activeService.title.toUpperCase()}</span>
              </div>
              
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-[#3a4a5a] flex items-center justify-center border-2 border-[#5a6b82]">
                  <activeService.icon className="text-3xl text-[#e8e2d6]" />
                </div>
              </div>

              <h1 className={`text-5xl font-bold font-mono mb-6 transition-colors duration-500 ${
                scrolled ? 'text-[#2c3846]' : 'text-[#e8e2d6]'
              }`}>
                {activeService.title}
              </h1>
              <p className={`text-xl max-w-3xl mx-auto transition-colors duration-500 ${
                scrolled ? 'text-[#5a6b82]' : 'text-[#a8b4c4]'
              }`}>
                {activeService.fullDescription}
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
                  <h2 className="text-3xl font-bold text-[#2c3846] font-mono mb-6">Service Overview</h2>
                  <p className="text-[#5a6b82] text-lg leading-relaxed mb-8">
                    {activeService.fullDescription}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-[#f8f6f2] p-6 border border-[#e8e2d6]">
                      <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">INVESTMENT</h3>
                      <p className="text-2xl font-bold text-[#2c3846]">{activeService.price}</p>
                    </div>
                    <div className="bg-[#f8f6f2] p-6 border border-[#e8e2d6]">
                      <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">TIMELINE</h3>
                      <p className="text-2xl font-bold text-[#2c3846]">{activeService.timeline}</p>
                    </div>
                  </div>

                  {/* Detailed Features */}
                  {activeService.detailedFeatures && (
                    <div>
                      <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">What's Included</h3>
                      <div className="space-y-4">
                        {activeService.detailedFeatures.map((feature, index) => (
                          <div key={index} className="flex items-start space-x-4 p-4 bg-[#f8f6f2] border border-[#e8e2d6]">
                            <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-semibold text-[#3a4a5a] mb-1">{feature.title}</h4>
                              <p className="text-[#5a6b82]">{feature.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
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
                  <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Ready to Start?</h3>
                  <p className="text-[#5a6b82] text-sm mb-4">
                    Let's discuss how {activeService.title} can benefit your business.
                  </p>
                  <Link
                    to="/contact"
                    className="w-full bg-[#3a4a5a] hover:bg-[#2c3846] text-[#e8e2d6] px-6 py-4 font-semibold border-2 border-[#3a4a5a] hover:border-[#2c3846] transition-all duration-300 font-mono text-sm flex items-center justify-center space-x-3"
                  >
                    <FaCalendarAlt />
                    <span>SCHEDULE CONSULTATION</span>
                  </Link>
                </div>

                {/* Related Services */}
                <div className="bg-white border-2 border-[#c8bcac] p-6">
                  <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Other Services</h3>
                  <div className="space-y-3">
                    {allServices
                      .filter(service => service.id !== activeService.id)
                      .slice(0, 3)
                      .map(service => (
                        <Link
                          key={service.id}
                          to={`/services/${service.id}`}
                          className="flex items-center space-x-3 p-3 text-[#5a6b82] hover:bg-[#f8f6f2] hover:text-[#3a4a5a] transition duration-300 group"
                        >
                          <service.icon className="text-lg text-[#8c9aad] group-hover:text-[#3a4a5a]" />
                          <span className="font-medium">{service.title}</span>
                        </Link>
                      ))
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-[#3a4a5a] border-t border-[#47566a]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FaLightbulb className="text-4xl text-[#e8e2d6] mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-[#e8e2d6] font-mono mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-[#a8b4c4] mb-8 max-w-2xl mx-auto">
              Ready to transform your business with our {activeService.title} services?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-[#e8e2d6] hover:bg-[#d8d0c0] text-[#3a4a5a] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#d8d0c0] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
              >
                <FaCalendarAlt />
                <span>GET STARTED</span>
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
      </div>
    );
  }

  // Main Services Page
  return (
    <div className="min-h-screen bg-[#f5f3f0]">
      {/* Header Section */}
      <section className={`pt-32 pb-20 transition-all duration-500 ${
        scrolled ? 'bg-[#e8e2d6]' : 'bg-[#3a4a5a]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* 90s Style Breadcrumb */}
            <div className="flex justify-center items-center space-x-2 text-sm text-[#8c9aad] font-mono mb-6">
              <Link to="/" className="hover:text-[#e8e2d6] transition duration-300">HOME</Link>
              <span>/</span>
              <span className="text-[#e8e2d6]">SERVICES</span>
            </div>
            
            <h1 className={`text-5xl font-bold font-mono mb-6 transition-colors duration-500 ${
              scrolled ? 'text-[#2c3846]' : 'text-[#e8e2d6]'
            }`}>
              Our Services
            </h1>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-500 ${
              scrolled ? 'text-[#5a6b82]' : 'text-[#a8b4c4]'
            }`}>
              Professional solutions tailored to your business needs. Since 1998, we've been delivering 
              exceptional results for clients worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-20 bg-[#e8e2d6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2c3846] font-mono mb-4">Core Services</h2>
            <p className="text-lg text-[#5a6b82] max-w-2xl mx-auto">
              Explore our main service offerings designed to transform your business operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {mainServices.map((service, index) => (
              <div 
                key={service.id}
                className="bg-white border-2 border-[#c8bcac] hover:border-[#3a4a5a] transition-all duration-300 group"
              >
                {/* Service Header */}
                <div className="p-8 border-b border-[#e8e2d6]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-[#3a4a5a] flex items-center justify-center group-hover:bg-[#2c3846] transition duration-300">
                      <service.icon className="text-2xl text-[#e8e2d6]" />
                    </div>
                    <span className="text-sm font-mono text-[#8c9aad]">0{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-3">{service.title}</h3>
                  <p className="text-[#5a6b82] leading-relaxed">{service.description}</p>
                </div>

                {/* Features List */}
                <div className="p-8">
                  <h4 className="font-semibold text-[#3a4a5a] mb-4 font-mono">KEY FEATURES</h4>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-[#5a6b82]">
                        <FaCheck className="text-green-600 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Pricing & Timeline */}
                  <div className="flex justify-between items-center pt-4 border-t border-[#e8e2d6]">
                    <div>
                      <div className="text-sm text-[#8c9aad] font-mono">INVESTMENT</div>
                      <div className="font-bold text-[#3a4a5a]">{service.price}</div>
                    </div>
                    <div>
                      <div className="text-sm text-[#8c9aad] font-mono">TIMELINE</div>
                      <div className="font-bold text-[#3a4a5a]">{service.timeline}</div>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="p-8 pt-0">
                  <Link
                    to={`/services/${service.id}`}
                    className="inline-flex items-center justify-center w-full bg-[#3a4a5a] hover:bg-[#2c3846] text-[#e8e2d6] px-6 py-4 font-semibold border-2 border-[#3a4a5a] hover:border-[#2c3846] transition-all duration-300 font-mono text-sm group/btn"
                  >
                    <span>EXPLORE {service.title.toUpperCase()}</span>
                    <FaArrowRight className="ml-3 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Services */}
          <div className="bg-[#2c3846] border-2 border-[#47566a] p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-[#e8e2d6] font-mono mb-2">Specialized Solutions</h3>
              <p className="text-[#a8b4c4]">Additional services to complement your project needs</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {additionalServices.map((service, index) => (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  className="bg-[#3a4a5a] border border-[#47566a] p-6 hover:border-[#5a6b82] transition duration-300 group block"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#47566a] flex items-center justify-center group-hover:bg-[#5a6b82] transition duration-300">
                      <service.icon className="text-lg text-[#e8e2d6]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#e8e2d6] font-mono">{service.title}</h4>
                      <p className="text-sm text-[#a8b4c4] mt-1">{service.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2c3846] font-mono mb-4">Our Process</h2>
            <p className="text-lg text-[#5a6b82] max-w-2xl mx-auto">
              A structured approach to ensure project success and client satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-[#e8e2d6] border-2 border-[#c8bcac] mx-auto flex items-center justify-center group-hover:bg-[#3a4a5a] group-hover:border-[#3a4a5a] transition duration-300">
                    <span className="text-2xl font-bold text-[#3a4a5a] group-hover:text-[#e8e2d6] font-mono">
                      {step.step}
                    </span>
                  </div>
                  <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-8 h-1 bg-[#c8bcac] group-last:hidden lg:block hidden"></div>
                </div>
                <h3 className="text-xl font-bold text-[#2c3846] font-mono mb-3">{step.title}</h3>
                <p className="text-[#5a6b82]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#3a4a5a] border-t border-[#47566a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaLightbulb className="text-4xl text-[#e8e2d6] mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-[#e8e2d6] font-mono mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-[#a8b4c4] mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and create a customized solution that drives results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#e8e2d6] hover:bg-[#d8d0c0] text-[#3a4a5a] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#d8d0c0] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
            >
              <FaCalendarAlt />
              <span>SCHEDULE CONSULTATION</span>
            </Link>
            <Link
              to="/contact"
              className="bg-transparent hover:bg-[#47566a] text-[#e8e2d6] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#47566a] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
            >
              <FaUsers />
              <span>CONTACT OUR TEAM</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;