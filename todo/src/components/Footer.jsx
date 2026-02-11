import React from 'react';
import { FaEnvelope, FaPhone, FaRegCopyright, FaArrowUp, FaWindows, FaApple, FaPalette } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2c3846] text-[#a8b4c4] border-t border-[#47566a]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#47566a] border border-[#5a6b82] flex items-center justify-center">
                <span className="font-bold text-[#e8e2d6] font-mono text-sm">TI</span>
              </div>
              <div>
                <h3 className="font-bold text-[#e8e2d6] font-mono text-lg">TrackIt</h3>
                <p className="text-xs text-[#8c9aad]">Professional Task Suite</p>
              </div>
            </div>
            <p className="text-sm text-[#8c9aad] leading-relaxed">
              Enterprise task management solutions since 1998. Helping professionals achieve more with less.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#e8e2d6] font-mono text-sm uppercase tracking-wide border-b border-[#47566a] pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/home" className="hover:text-[#e8e2d6] transition duration-300 border-l-2 border-transparent hover:border-[#e8e2d6] pl-2">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-[#e8e2d6] transition duration-300 border-l-2 border-transparent hover:border-[#e8e2d6] pl-2">
                  About
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-[#e8e2d6] transition duration-300 border-l-2 border-transparent hover:border-[#e8e2d6] pl-2">
                  Services
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-[#e8e2d6] transition duration-300 border-l-2 border-transparent hover:border-[#e8e2d6] pl-2">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#e8e2d6] font-mono text-sm uppercase tracking-wide border-b border-[#47566a] pb-2">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-[#8c9aad] text-xs" />
                <a
                  href="mailto:support@trackit.com"
                  className="hover:text-[#e8e2d6] transition duration-300"
                >
                  support@trackit.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-[#8c9aad] text-xs" />
                <a
                  href="tel:+1234567890"
                  className="hover:text-[#e8e2d6] transition duration-300"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="text-xs text-[#8c9aad] mt-4">
                Mon-Fri: 9AM-6PM EST<br />
                Support: 24/7 Available
              </li>
            </ul>
          </div>

          {/* Compatibility */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#e8e2d6] font-mono text-sm uppercase tracking-wide border-b border-[#47566a] pb-2">
              Compatible With
            </h4>
            <div className="flex space-x-4">
              <FaWindows className="text-2xl text-[#8c9aad] hover:text-[#e8e2d6] transition duration-300" />
              <FaApple className="text-2xl text-[#8c9aad] hover:text-[#e8e2d6] transition duration-300" />
              <FaPalette className="text-2xl text-[#8c9aad] hover:text-[#e8e2d6] transition duration-300" />
            </div>
            <div className="text-xs text-[#8c9aad] space-y-1">
              <div>Windows 95+</div>
              <div>Mac OS 8+</div>
              <div>Creative Suite</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#47566a] my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="flex items-center space-x-2 text-xs text-[#8c9aad] font-mono">
            <FaRegCopyright className="text-[#8c9aad]" />
            <span>1998-{new Date().getFullYear()} TrackIt Professional. All rights reserved.</span>
            <span className="text-[#5a6b82]">|</span>
            <span>Concept by Ashik Gurung</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <div className="text-xs text-[#8c9aad] font-mono uppercase tracking-wide">
              Connect:
            </div>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8c9aad] hover:text-[#e8e2d6] transition duration-300 text-sm font-mono border border-[#47566a] px-3 py-1 hover:border-[#5a6b82]"
                aria-label="Facebook"
              >
                FB
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8c9aad] hover:text-[#e8e2d6] transition duration-300 text-sm font-mono border border-[#47566a] px-3 py-1 hover:border-[#5a6b82]"
                aria-label="Twitter"
              >
                TW
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8c9aad] hover:text-[#e8e2d6] transition duration-300 text-sm font-mono border border-[#47566a] px-3 py-1 hover:border-[#5a6b82]"
                aria-label="LinkedIn"
              >
                LI
              </a>
            </div>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-xs text-[#8c9aad] hover:text-[#e8e2d6] transition duration-300 font-mono border border-[#47566a] px-3 py-1 hover:border-[#5a6b82]"
          >
            <FaArrowUp className="text-xs" />
            <span>BACK TO TOP</span>
          </button>
        </div>

        {/* System Status Bar */}
        <div className="mt-8 bg-[#1a222d] border border-[#47566a] p-3">
          <div className="flex justify-between items-center text-xs font-mono">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[#8c9aad]">System Status:</span>
              <span className="text-green-400">All Systems Operational</span>
            </div>
            <div className="text-[#8c9aad]">
              TrackIt Pro v2.1 • Server: Online
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;