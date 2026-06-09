import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, User, LogOut, PhoneCall, ShieldPlus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Doctors", path: "/doctors" },
    { name: "Appointment", path: "/appointment" },
    { name: "Departments", path: "/departments" },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-700 ${scrolled ? "py-4" : "py-10"}`}>
      <div className={`max-w-7xl mx-auto px-4 lg:px-8`}>
        <div className={`bg-white/70 backdrop-blur-3xl px-8 py-5 rounded-[4rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-white/40 flex items-center justify-between transition-all ${scrolled ? 'shadow-blue-200/20' : ''}`}>
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-blue-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl group-hover:scale-105 transition-all duration-500 relative overflow-hidden">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-blue-400/20 rounded-full"
              />
              <ShieldPlus size={24} className="relative z-10" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif italic font-bold text-gray-900 tracking-tightest leading-none">Smart<span className="not-italic font-sans font-black text-blue-600 uppercase ml-0.5">Medicare</span></span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mt-1">Prime Care 2.0</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`text-[10px] font-black transition-all uppercase tracking-widest-xl relative group/link ${location.pathname === link.path ? 'text-blue-600' : 'text-gray-400 hover:text-gray-900'}`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 h-0.5 bg-blue-600 transition-all duration-500 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover/link:w-full'}`} />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <a href="tel:+123456789" className="hidden xl:flex items-center gap-4 group/tel">
                <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover/tel:bg-blue-600 group-hover/tel:text-white transition-all"><PhoneCall size={18} /></div>
                <div className="text-left">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Emergency</p>
                    <p className="text-xs font-black leading-none text-gray-900 group-hover/tel:text-blue-600 transition-colors">+1 234 567</p>
                </div>
            </a>

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link
                  to={user?.role === 'Admin' ? '/dashboard/admin' : user?.role === 'Doctor' ? '/dashboard/doctor' : '/dashboard/patient'}
                  className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                >
                  <User size={20} />
                </Link>
                <button
                  onClick={logout}
                  className="hidden md:flex px-6 py-3 bg-gray-900 text-white text-xs font-bold rounded-2xl hover:bg-red-600 transition-all"
                >
                  LOGOUT
                </button>
              </div>
            ) : (
              <Link to="/login" className="px-8 py-4 bg-gray-900 text-white text-sm font-bold rounded-2xl hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-200">
                SIGN IN
              </Link>
            )}

            <button className="lg:hidden p-3 bg-gray-100 rounded-xl text-gray-900" onClick={() => setShowMenu(!showMenu)}>
                {showMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-100 px-8 py-10 space-y-6"
          >
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} onClick={() => setShowMenu(false)} className="block text-2xl font-bold text-gray-900">{link.name}</Link>
            ))}
            {!isAuthenticated && (
                <Link to="/register" onClick={() => setShowMenu(false)} className="block text-2xl font-bold text-blue-600">Register</Link>
            )}
            {isAuthenticated && (
                <button onClick={logout} className="block text-2xl font-bold text-red-600">Logout</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
