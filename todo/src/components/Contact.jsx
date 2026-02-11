import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaClock, 
  FaPaperPlane,
  FaLinkedin,
  FaTwitter,
  FaGithub,
  FaUser,
  FaBuilding,
  FaComment
} from 'react-icons/fa';

const Contact = () => {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
      });
      alert('Thank you for your message! We\'ll get back to you soon.');
    }, 2000);
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email Us',
      details: 'hello@company.com',
      subtitle: 'Send us an email anytime'
    },
    {
      icon: FaPhone,
      title: 'Call Us',
      details: '+1 (555) 123-4567',
      subtitle: 'Mon-Fri from 9am to 6pm'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Visit Us',
      details: '123 Business District',
      subtitle: 'San Francisco, CA 94105'
    },
    {
      icon: FaClock,
      title: 'Office Hours',
      details: 'Monday - Friday',
      subtitle: '9:00 AM - 6:00 PM PST'
    }
  ];

  const socialLinks = [
    {
      icon: FaLinkedin,
      name: 'LinkedIn',
      url: '#',
      color: 'hover:text-[#0077b5]'
    },
    {
      icon: FaTwitter,
      name: 'Twitter',
      url: '#',
      color: 'hover:text-[#1da1f2]'
    },
    {
      icon: FaGithub,
      name: 'GitHub',
      url: '#',
      color: 'hover:text-[#333]'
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
              <span className="text-[#e8e2d6]">CONTACT</span>
            </div>
            
            <h1 className={`text-5xl font-bold font-mono mb-6 transition-colors duration-500 ${
              scrolled ? 'text-[#2c3846]' : 'text-[#e8e2d6]'
            }`}>
              Get In Touch
            </h1>
            <p className={`text-xl max-w-3xl mx-auto transition-colors duration-500 ${
              scrolled ? 'text-[#5a6b82]' : 'text-[#a8b4c4]'
            }`}>
              Ready to start your next project? Let's discuss how we can help bring your ideas to life. 
              We're here to answer any questions and provide the solutions you need.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 bg-[#e8e2d6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white border-2 border-[#c8bcac] p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#3a4a5a] flex items-center justify-center">
                  <FaPaperPlane className="text-xl text-[#e8e2d6]" />
                </div>
                <h2 className="text-3xl font-bold text-[#2c3846] font-mono">Send Message</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                      <FaUser className="inline mr-2" />
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                      <FaEnvelope className="inline mr-2" />
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                      <FaBuilding className="inline mr-2" />
                      COMPANY
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                      placeholder="Your company name"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                      <FaComment className="inline mr-2" />
                      SUBJECT *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300"
                      placeholder="What is this regarding?"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#3a4a5a] font-mono mb-2">
                    MESSAGE *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-[#c8bcac] bg-[#f8f6f2] text-[#2c3846] font-mono text-sm focus:outline-none focus:border-[#3a4a5a] transition duration-300 resize-none"
                    placeholder="Tell us about your project, requirements, or any questions you have..."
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
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Info Cards */}
              <div>
                <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-6">Contact Information</h3>
                <div className="grid grid-cols-1 gap-6">
                  {contactInfo.map((item, index) => (
                    <div key={index} className="bg-white border-2 border-[#c8bcac] p-6 hover:border-[#3a4a5a] transition duration-300 group">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-[#3a4a5a] flex items-center justify-center group-hover:bg-[#2c3846] transition duration-300">
                          <item.icon className="text-xl text-[#e8e2d6]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#3a4a5a] font-mono">{item.title}</h4>
                          <p className="text-lg text-[#2c3846] font-medium mt-1">{item.details}</p>
                          <p className="text-sm text-[#5a6b82] mt-1">{item.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white border-2 border-[#c8bcac] p-6">
                <h3 className="font-semibold text-[#3a4a5a] font-mono mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className={`w-12 h-12 bg-[#f8f6f2] border border-[#e8e2d6] flex items-center justify-center text-[#5a6b82] ${social.color} transition duration-300 hover:border-[#3a4a5a]`}
                      aria-label={social.name}
                    >
                      <social.icon className="text-xl" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Response Info */}
              <div className="bg-[#2c3846] border-2 border-[#47566a] p-6">
                <h3 className="font-semibold text-[#e8e2d6] font-mono mb-3">Response Time</h3>
                <p className="text-[#a8b4c4] text-sm mb-4">
                  We typically respond to all inquiries within 24 hours during business days. 
                  For urgent matters, please call us directly.
                </p>
                <div className="flex items-center text-[#e8e2d6] text-sm">
                  <FaClock className="mr-2" />
                  <span>Average response: 4-6 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Location Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#2c3846] font-mono mb-4">Our Location</h2>
            <p className="text-lg text-[#5a6b82] max-w-2xl mx-auto">
              Visit our headquarters in San Francisco. We'd love to meet you in person and discuss your project over coffee.
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="bg-[#e8e2d6] border-2 border-[#c8bcac] p-12 text-center">
            <div className="max-w-md mx-auto">
              <FaMapMarkerAlt className="text-6xl text-[#3a4a5a] mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-[#2c3846] font-mono mb-4">Interactive Map</h3>
              <p className="text-[#5a6b82] mb-6">
                Map integration would be implemented here with services like Google Maps or Mapbox.
              </p>
              <div className="bg-[#3a4a5a] text-[#e8e2d6] p-4 font-mono text-sm">
                123 BUSINESS DISTRICT<br/>
                SAN FRANCISCO, CA 94105<br/>
                UNITED STATES
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#3a4a5a] border-t border-[#47566a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaPaperPlane className="text-4xl text-[#e8e2d6] mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-[#e8e2d6] font-mono mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-[#a8b4c4] mb-8 max-w-2xl mx-auto">
            Let's discuss your requirements and create something amazing together. 
            We're excited to hear about your ideas and help bring them to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#e8e2d6] hover:bg-[#d8d0c0] text-[#3a4a5a] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#d8d0c0] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
            >
              <FaEnvelope />
              <span>CONTACT US NOW</span>
            </Link>
            <a
              href="tel:+15551234567"
              className="bg-transparent hover:bg-[#47566a] text-[#e8e2d6] px-8 py-4 font-semibold border-2 border-[#e8e2d6] hover:border-[#47566a] transition-all duration-300 flex items-center justify-center space-x-3 font-mono text-sm"
            >
              <FaPhone />
              <span>CALL DIRECTLY</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;