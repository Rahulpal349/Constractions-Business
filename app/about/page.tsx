"use client";

import { motion } from "framer-motion";
import { 
  ShieldCheck, User, Clock, HeartHandshake, Package, 
  Users, Building2, Target, Award, 
  HardHat, TrendingUp
} from "lucide-react";

export default function AboutPage() {
  const whyChooseUs = [
    { icon: <ShieldCheck size={36} strokeWidth={1.5} />, title: "QUALITY\nASSURANCE", desc: "We never compromise on quality." },
    { icon: <User size={36} strokeWidth={1.5} />, title: "EXPERIENCED\nTEAM", desc: "Skilled and dedicated professionals." },
    { icon: <Clock size={36} strokeWidth={1.5} />, title: "TIMELY\nDELIVERY", desc: "We value time and commitment." },
    { icon: <HeartHandshake size={36} strokeWidth={1.5} />, title: "CUSTOMER\nSATISFACTION", desc: "Customer happiness is our priority." },
    { icon: <Package size={36} strokeWidth={1.5} />, title: "WIDE RANGE\nOF SUPPLIES", desc: "All types of general orders under one roof." },
  ];

  const values = [
    { icon: <HeartHandshake size={36} strokeWidth={1.5} />, title: "INTEGRITY", desc: "We conduct business with honesty and transparency." },
    { icon: <Award size={36} strokeWidth={1.5} />, title: "QUALITY", desc: "We deliver superior quality in every project and supply." },
    { icon: <Users size={36} strokeWidth={1.5} />, title: "TEAMWORK", desc: "We believe in collaboration and mutual respect." },
    { icon: <HardHat size={36} strokeWidth={1.5} />, title: "SAFETY", desc: "We prioritize safety in every construction and supply process." },
    { icon: <TrendingUp size={36} strokeWidth={1.5} />, title: "GROWTH", desc: "We aim for continuous improvement and long-term growth." },
  ];

  const stats = [
    { icon: <Users size={40} className="text-white/80" />, number: "100+", text: "Projects Completed" },
    { icon: <Building2 size={40} className="text-white/80" />, number: "50+", text: "Happy Clients" },
    { icon: <Target size={40} className="text-white/80" />, number: "10+", text: "Years of Experience" },
    { icon: <Award size={40} className="text-white/80" />, number: "100%", text: "Quality Commitment" },
  ];

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-white text-slate-800">
      
      {/* HERO SECTION (Split Layout) */}
      <section className="w-full pt-20 md:pt-24 flex flex-col md:flex-row min-h-[500px]">
        {/* Left Image */}
        <div className="w-full md:w-1/2 relative h-[300px] md:h-auto">
          <img 
            src="https://images.unsplash.com/photo-1541888081622-19e075027581?q=80&w=2070&auto=format&fit=crop" 
            alt="Construction Cranes at Sunset" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        {/* Right Content */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-white relative">
          <div className="max-w-lg">
            <h1 className="text-4xl md:text-5xl font-extrabold text-purple-900 uppercase tracking-wide mb-6">
              About Us
              <div className="w-12 h-1 bg-amber-700 mt-2"></div>
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-amber-700 mb-6 leading-snug">
              Building Trust. Delivering Quality. Supplying Excellence.
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              R. S. Enterprise is a trusted name in Civil Construction and General Order Supply, delivering quality, reliability, and customer satisfaction in every project we undertake and every product we supply.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE SECTION */}
      <section className="w-full py-20 px-4 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-purple-900 uppercase tracking-wide">Who We Are</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                R. S. Enterprise, owned by Subrata Gorai, is a Durgapur-based entrepreneurial venture dedicated to providing high-quality civil construction services and a wide range of general order supplies.
              </p>
              <p>
                With years of experience, skilled professionals, and a commitment to excellence, we ensure that every project is built on strong foundations of trust, quality, and timely delivery.
              </p>
            </div>
            <div className="pt-6">
              <div className="font-serif text-3xl text-purple-900 italic mb-1" style={{ fontFamily: 'Georgia, serif' }}>Subrata Gorai</div>
              <div className="text-sm font-semibold text-gray-600 uppercase tracking-widest">Founder & Entrepreneur</div>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="w-full lg:w-1/2 relative p-4">
            <div className="absolute inset-0 border-2 border-green-700/30 translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop" 
              alt="Hardhat and Blueprints" 
              className="relative w-full h-[400px] object-cover shadow-xl z-10"
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="w-full py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-purple-900 uppercase tracking-wide inline-block relative">
            Why Choose Us
            <div className="w-16 h-1 bg-green-700 mx-auto mt-2"></div>
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {whyChooseUs.map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="text-purple-900 mb-4 p-4 border-2 border-transparent group-hover:border-purple-100 rounded-full transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="font-bold text-slate-800 text-sm uppercase whitespace-pre-line mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-xs">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="w-full py-16 px-4 bg-purple-900 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-white/20">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center text-center px-4">
              <div className="mb-4">{stat.icon}</div>
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
              <div className="text-purple-200 text-sm uppercase tracking-wider">{stat.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* OUR VALUES SECTION */}
      <section className="w-full py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-purple-900 uppercase tracking-wide inline-block relative">
            Our Values
            <div className="w-16 h-1 bg-green-700 mx-auto mt-2"></div>
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {values.map((value, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="text-purple-900 mb-4 p-4">
                {value.icon}
              </div>
              <h3 className="font-bold text-slate-800 text-sm uppercase mb-3">{value.title}</h3>
              <p className="text-gray-500 text-xs">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
      
    </div>
  );
}
