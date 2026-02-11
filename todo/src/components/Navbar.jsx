import React, { useState, useEffect, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUserTie,
  FaBriefcase,
  FaEnvelope,
  FaChevronDown,
  FaCalendarAlt,
  FaSave,
  FaUser,
} from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const { currentUser } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = (dropdown) =>
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);

  const navItems = [
    { path: "/", label: "Home", icon: FaHome },
    { path: "/about", label: "About", icon: FaUserTie },
    {
      path: "/services",
      label: "Services",
      icon: FaBriefcase,
      dropdown: [
        { path: "/services", label: "All Services" },
        { path: "/services/consulting", label: "Strategic Consulting" },
        { path: "/services/development", label: "Custom Development" },
        { path: "/services/design", label: "UI/UX Design" },
      ],
    },
    { path: "/contact", label: "Contact", icon: FaEnvelope },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#e8e2d6] shadow-sm border-b border-[#c8bcac]"
          : "bg-[#3a4a5a]"
      }`}
    >
      {/* Announcement Bar */}
      <div className="bg-[#2c3846] border-b border-[#47566a] py-2">
        <div className="text-center text-xs text-[#a8b4c4] font-mono flex justify-center items-center gap-2">
          <FaSave /> TrackIt Pro v2.1 • Since 1998
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 font-mono">
            <div className="w-12 h-12 bg-[#e8e2d6] border-2 border-[#5a6b82] flex items-center justify-center font-bold">
              TI
            </div>
            <div>
              <div className={`font-bold ${scrolled ? "text-[#2c3846]" : "text-[#e8e2d6]"}`}>TrackIt</div>
              <div className="text-xs text-[#a8b4c4]">Task Suite</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-5 py-3 border-b-2 transition ${
                  location.pathname === item.path
                    ? scrolled
                      ? "border-[#3a4a5a] text-[#3a4a5a]"
                      : "border-[#e8e2d6] text-[#e8e2d6]"
                    : "border-transparent"
                } ${scrolled ? "text-[#5a6b82]" : "text-[#a8b4c4]"}`}
              >
                <item.icon className="inline mr-2" /> {item.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/start-trial"
              className="bg-[#5a6b82] text-[#e8e2d6] px-6 py-3 font-mono text-sm border-2 border-[#47566a]"
            >
              <FaCalendarAlt className="inline mr-2" /> START TRIAL
            </Link>

            {currentUser ? (
              <Link
                to="/profile"
                className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#efe9df] border border-[#cbbfb2] hover:bg-[#e3dbcf] transition"
              >
                <div className="w-9 h-9 rounded-full bg-[#cbbfb2] flex items-center justify-center font-bold text-[#4a3b2f]">
                  {currentUser.username.charAt(0).toUpperCase()}
                </div>
                <span className="font-serif text-sm text-[#4a3b2f]">
                  {currentUser.username}
                </span>
              </Link>
            ) : (
              <Link
                to="/register"
                className="bg-[#8c9aad] px-6 py-3 font-mono text-sm border-2 border-[#6b7d95]"
              >
                <FaUser className="inline mr-2" /> SIGN UP
              </Link>
            )}
          </div>

          {/* Mobile Button */}
          <button onClick={toggleMenu} className="lg:hidden text-[#a8b4c4]">
            {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;