import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaRocket, 
  FaCalendarAlt, 
  FaCheck, 
  FaClock, 
  FaUsers,
  FaShieldAlt,
  FaCog,
  FaArrowRight,
  FaStar,
  FaLightbulb,
  FaCode,
  FaMobile,
  FaDatabase
} from 'react-icons/fa';

const StartTrial = () => {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    timeline: '',
    budget: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('starter');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Trial request submitted:', formData);
      setIsSubmitting(false);
      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        timeline: '',
        budget: '',
        requirements: ''
      });
      alert('Thank you for your trial request! We\'ll contact you within 24 hours to set up your trial period.');
    }, 2000);
  };

  const trialPlans = [
    {
      id: 'starter',
      name: 'Starter Trial',
      icon: FaRocket,
      price: 'Free',
      duration: '14 Days',
      description: 'Perfect for small projects and initial exploration',
      features: [
        'Basic consulting session',
        'Project scope analysis',
        'Technical recommendations',
        'Initial design mockups',
        'Email support'
      ],
      recommended: false
    },
    {
      id: 'professional',
      name: 'Professional Trial',
      icon: FaUsers,
      price: '$499',
      duration: '30 Days',
      description: 'Comprehensive trial for medium to large projects',
      features: [
        'Extended consulting sessions',
        'Detailed project planning',
        'Technical architecture design',
        'Interactive prototypes',
        'Priority email & phone support',
        'Dedicated project manager'
      ],
      recommended: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Trial',
      icon: FaCog,
      price: 'Custom',
      duration: '45 Days',
      description: 'Full-scale trial for complex enterprise solutions',
      features: [
        'Unlimited consulting sessions',
        'Comprehensive project roadmap',
        'Full technical specification',
        'Working proof-of-concept',
        '24/7 priority support',
        'Dedicated team',
        'Security assessment',
        'Performance testing'
      ],
      recommended: false
    }
  ];

  const projectTypes = [
    {
      icon: FaCode,
      name: 'Web Application',
      description: 'Custom web apps and platforms'
    },
    {
      icon: FaMobile,
      name: 'Mobile App',
      description: 'iOS, Android or cross-platform'
    },
    {
      icon: FaDatabase,
      name: 'Data Solutions',
      description: 'Database and analytics projects'
    },
    {
      icon: FaCog,
      name: 'System Integration',
      description: 'API and system integration'
    }
  ];

  const timelineOptions = [
    'Immediate start (1-2 weeks)',
    'Within 1 month',
    '1-3 months',
    '3-6 months',
    '6+ months (Planning phase)'
  ];

  const budgetRanges = [
    'Less than $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000+'
  ];

  const benefits = [
    {
      icon: FaClock,
      title: 'No Obligation',
      description: 'Explore our services risk-free with no commitment required'
    },
    {
      icon: FaShieldAlt,
      title: 'Full Confidentiality',
      description: 'Your project details and ideas are protected by NDA'
    },
    {
      icon: FaCheck,
      title: 'Proven Results',
      description: 'See tangible outcomes before making long-term decisions'
    },
    {
      icon: FaStar,
      title: 'Expert Guidance',
      description: 'Work directly with our senior developers and consultants'
    }
  ];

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
              <span className="text-[#e8e2d6]">START TRIAL</span>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-[#3a4a5a] flex items-center justify-center border-2 border-[#5a6b82]">
                <FaRocket className="text-3xl text-[#e8e2d6]" />
              </div>
            </div>

            <h1 className={`text-5xl font-bold font-mono mb-6 transition-colors duration-500 ${
              scrolled ? 'text-[#2c3846]' : 'text-[#e8e2d6]'
            }`}>
              Start Your Trial
            </h1>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-500 ${
              scrolled ? 'text-[#5a6b82]' : 'text-[#a8b4c4]'
            }`}>
              Experience our expertise firsthand with a risk-free trial period. 
              See how we can transform your ideas into reality before making a long-term commitment.
            </p>
          </div>
        </div>
      </section>

      {/* Trial Plans Section */}
      <section className="py-20 bg-[#e8e2d6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2c3846] font-mono mb-4">Choose Your Trial Plan</h2>
            <p className="text-lg text-[#5a6b82] max-w-2xl mx-auto">
              Select the trial option that best fits your project needs and goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {trialPlans.map((plan) => (
              <div 
                key={plan.id}
                className={`bg-white border-2 relative ${
                  plan.recommended 
                    ? 'border-[#3a4a5a] transform scale-105 shadow-lg' 
                    : 'border-[#c8bcac]'
                } transition-all duration-300 group`}
              >
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-[#3a4a5a] text-[#e8e2d6] px-4 py-2 font-mono text-sm font-semibold">
                      MOST POPULAR
                    </div>
                  </div>
                )}
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 bg-[#3a4a5a] flex items-center justify-center group-hover:bg-[#2c3846] transition duration-300">
                      <plan.icon className="text-2xl text-[#e8e2d6]" />
                    </div>
                    {plan.recommended && (
                      <FaStar className="text-yellow-500 text-xl" />
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-2">{plan.name}</h3>
                  <p className="text-[#5a6b82] mb-4">{plan.description}</p>

                  <div className="mb-6">
                    <div className="text-3xl font-bold text-[#3a4a5a] mb-1">{plan.price}</div>
                    <div className="text-sm text-[#8c9aad] font-mono">{plan.duration} Trial</div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-[#5a6b82]">
                        <FaCheck className="text-green-600 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full py-4 font-semibold border-2 transition-all duration-300 font-mono text-sm flex items-center justify-center space-x-3 ${
                      selectedPlan === plan.id
                        ? 'bg-[#3a4a5a] border-[#3a4a5a] text-[#e8e2d6]'
                        : 'bg-transparent border-[#3a4a5a] text-[#3a4a5a] hover:bg-[#3a4a5a] hover:text-[#e8e2d6]'
                    }`}
                  >
                    <span>{selectedPlan === plan.id ? 'SELECTED' : 'SELECT PLAN'}</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Trial Form Section */}
          <div className="bg-white border-2 border-[#c8bcac] p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-[#3a4a5a] flex items-center justify-center">
                    <FaCalendarAlt className="text-xl text-[#e8e2d6]" />
                  </div>
                  <h2 className="text-3xl font-bold text-[#2c3846] font-mono">Start Your Trial</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                        FULL NAME *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                      COMPANY
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                      placeholder="Your company name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                      PROJECT TYPE *
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                    >
                      <option value="">Select project type</option>
                      <option value="web-app">Web Application</option>
                      <option value="mobile-app">Mobile Application</option>
                      <option value="data-solutions">Data Solutions</option>
                      <option value="system-integration">System Integration</option>
                      <option value="consulting">Strategic Consulting</option>
                      <option value="design">UI/UX Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                        TIMELINE *
                      </label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                      >
                        <option value="">Select timeline</option>
                        {timelineOptions.map((option, index) => (
                          <option key={index} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                        BUDGET RANGE *
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                      >
                        <option value="">Select budget range</option>
                        {budgetRanges.map((range, index) => (
                          <option key={index} value={range}>{range}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                      PROJECT REQUIREMENTS *
                    </label>
                    <textarea
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300 resize-none"
                      placeholder="Briefly describe your project requirements, goals, and any specific challenges you're facing..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#3a4a5a] hover:bg-[#2c3846] text-[#e8e2d6] px-8 py-4 font-semibold border-2 border-[#3a4a5a] hover:border-[#2c3846] transition-all duration-300 font-mono text-sm flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#e8e2d6] border-t-transparent rounded-full animate-spin"></div>
                        <span>SUBMITTING...</span>
                      </>
                    ) : (
                      <>
                        <FaRocket />
                        <span>START MY TRIAL</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Benefits Sidebar */}
              <div className="space-y-6">
                <div className="bg-[#2c3846] border-2 border-[#47566a] p-6">
                  <h3 className="font-semibold text-[#e8e2d6] font-mono mb-4">Selected Plan</h3>
                  <div className="text-center py-4">
                    <div className="text-2xl font-bold text-[#e8e2d6] font-mono mb-2">
                      {trialPlans.find(p => p.id === selectedPlan)?.name}
                    </div>
                    <div className="text-[#a8b4c4] text-sm">
                      {trialPlans.find(p => p.id === selectedPlan)?.duration} Trial
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#c8bcac] p-6">
                  <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Trial Benefits</h3>
                  <div className="space-y-4">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <benefit.icon className="text-[#3a4a5a] mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-[#3a4a5a] text-sm">{benefit.title}</h4>
                          <p className="text-[#5a6b82] text-xs">{benefit.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border-2 border-[#c8bcac] p-6">
                  <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">What Happens Next?</h3>
                  <div className="space-y-3 text-sm text-[#5a6b82]">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-[#3a4a5a] text-[#e8e2d6] flex items-center justify-center text-xs font-bold">1</div>
                      <span>We review your application within 24 hours</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-[#3a4a5a] text-[#e8e2d6] flex items-center justify-center text-xs font-bold">2</div>
                      <span>Schedule initial consultation call</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-[#3a4a5a] text-[#e8e2d6] flex items-center justify-center text-xs font-bold">3</div>
                      <span>Kick off your trial period</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Types Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2c3846] font-mono mb-4">Project Types We Handle</h2>
            <p className="text-lg text-[#5a6b82] max-w-2xl mx-auto">
              We specialize in various types of digital projects and solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projectTypes.map((project, index) => (
              <div key={index} className="bg-[#f8f6f2] border border-[#e8e2d6] p-6 text-center group hover:border-[#3a4a5a] transition duration-300">
                <div className="w-16 h-16 bg-[#3a4a5a] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#2c3846] transition duration-300">
                  <project.icon className="text-2xl text-[#e8e2d6]" />
                </div>
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-2">{project.name}</h3>
                <p className="text-sm text-[#5a6b82]">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-[#3a4a5a] border-t border-[#47566a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaLightbulb className="text-4xl text-[#e8e2d6] mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-[#e8e2d6] font-mono mb-6">
            Ready to Transform Your Ideas?
          </h2>
          <p className="text-xl text-[#a8b4c4] mb-8 max-w-2xl mx-auto">
            Join dozens of satisfied clients who started with a trial and stayed for the results. 
            Your journey to exceptional digital solutions starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-[#e8e2d6] hover:bg-[#d8d0c0] text-[#3a4a5a] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#d8d0c0] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
            >
              <FaRocket />
              <span>START TRIAL NOW</span>
            </button>
            <Link
              to="/contact"
              className="bg-transparent hover:bg-[#47566a] text-[#e8e2d6] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#47566a] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
            >
              <FaUsers />
              <span>CONTACT SALES</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StartTrial;