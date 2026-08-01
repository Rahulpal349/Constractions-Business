"use client";

import { Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "HOME", href: "/" },
    { name: "ABOUT US", href: "/about" },
    { name: "SERVICES", href: "/#services" },
    { name: "PROJECTS", href: "/#projects" },
    { name: "GALLERY", href: "/#gallery" },
    { name: "CONTACT US", href: "/#contact" },
  ];

  return (
    <nav className="w-full absolute top-0 left-0 z-50 py-4 px-4 md:px-8">
      <div className="container mx-auto flex justify-between items-center bg-slate-900/40 backdrop-blur-md rounded-full px-6 py-3 border border-white/10 shadow-lg">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="text-yellow-400 border-2 border-yellow-400 p-1 font-bold text-xl rounded">RS</div>
          <div className="flex flex-col text-white">
            <span className="font-bold text-lg leading-tight uppercase tracking-wider">ENTERPRISE</span>
            <span className="text-[10px] text-gray-300 uppercase tracking-widest">Building Your Dreams</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-white hover:text-yellow-400 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Contact Button */}
        <div className="hidden md:block">
          <a href="tel:+918515902364" className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold py-2 px-6 rounded-full flex items-center gap-2 transition-colors text-sm">
            <Phone size={16} />
            +91 8515902364
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden mt-2 bg-slate-900 rounded-xl p-4 shadow-xl border border-white/10 flex flex-col gap-4">
          {links.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-white hover:text-yellow-400 text-sm font-bold uppercase tracking-wider p-2 border-b border-white/5"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a href="tel:+918515902364" className="bg-yellow-400 text-slate-900 font-bold py-3 px-4 rounded flex items-center justify-center gap-2 mt-2">
            <Phone size={18} />
            +91 8515902364
          </a>
        </div>
      )}
    </nav>
  );
}
