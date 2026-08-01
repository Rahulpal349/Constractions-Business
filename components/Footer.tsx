import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative text-white pt-16 pb-8 px-4 md:px-8 border-t border-slate-800 overflow-hidden" id="contact">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: "url('/footer-bg.jpg')" }}></div>
      <div className="absolute inset-0 bg-slate-900/70"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="text-yellow-400 border-2 border-yellow-400 p-1 font-bold text-xl rounded">RS</div>
              <div className="flex flex-col text-white">
                <span className="font-bold text-lg leading-tight uppercase tracking-wider">ENTERPRISE</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Building Your Dreams</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm">
              We are committed to building strong relationships and delivering exceptional construction services.
            </p>
            <div className="text-xs text-yellow-400 font-mono">
              GSTN: 19AKFR3327G1Z0
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><MessageCircle size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-yellow-400 font-bold uppercase tracking-wider mb-6 text-sm">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'About Us', href: '/about' },
                { name: 'Services', href: '/#services' },
                { name: 'Projects', href: '/#projects' },
                { name: 'Gallery', href: '/#gallery' },
                { name: 'Contact Us', href: '/#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white hover:pl-2 transition-all text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-yellow-400 font-bold uppercase tracking-wider mb-6 text-sm">Our Services</h3>
            <ul className="space-y-3">
              {['Residential Construction', 'Commercial Construction', 'Renovation & Remodeling', 'Architectural Design', 'Project Management'].map((service) => (
                <li key={service}>
                  <Link href="#" className="text-gray-400 hover:text-white hover:pl-2 transition-all text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-yellow-400 font-bold uppercase tracking-wider mb-6 text-sm">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-400">
                <Phone className="text-yellow-400 shrink-0" size={18} />
                <span>+91 8515902364</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <Mail className="text-yellow-400 shrink-0" size={18} />
                <span>rsenterpris85@gmail.com</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <MapPin className="text-yellow-400 shrink-0" size={18} />
                <span>Andal Gram, Dhubchururia, Durgapur, Paschim Bardhaman - 713321</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} R. S. ENTERPRISE. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
