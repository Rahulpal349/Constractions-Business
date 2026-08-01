"use client";

import { motion } from "framer-motion";
import { HardHat, Building2, Wrench, PenTool, CheckCircle, Clock, IndianRupee, User, Phone, Mail, FileText, Send, Lock, ShieldCheck, Award, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* HERO SECTION */}
      <section className="relative w-full h-[600px] md:h-[800px] bg-slate-900 overflow-hidden flex items-center">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('/hero-bg.jpg')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h2 className="text-yellow-400 font-bold uppercase tracking-wider mb-2 text-sm md:text-base">We Build</h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              STRONG FOUNDATIONS <br />
              <span className="text-yellow-400">FOR BETTER TOMORROWS</span>
            </h1>
            <p className="text-gray-300 text-lg mb-8 max-w-xl">
              RS ENTERPRISE is a trusted construction company delivering high-quality building solutions for homes, offices, and commercial spaces.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold py-3 px-8 rounded flex items-center gap-2 transition-colors">
                OUR SERVICES
                <span className="text-xl">→</span>
              </button>
              <a href="#quote" className="border border-white hover:bg-white hover:text-slate-900 text-white font-bold py-3 px-8 rounded flex items-center gap-2 transition-colors">
                GET A QUOTE
                <PenTool size={18} />
              </a>>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section id="services" className="w-full relative z-20 -mt-16 mb-20 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="bg-white rounded-xl shadow-xl p-4 md:p-8 flex flex-wrap justify-between gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {[
              { icon: <HardHat className="text-yellow-500 w-10 h-10" />, title: "RESIDENTIAL CONSTRUCTION", desc: "Building beautiful and comfortable homes." },
              { icon: <Building2 className="text-yellow-500 w-10 h-10" />, title: "COMMERCIAL CONSTRUCTION", desc: "Modern and functional commercial spaces." },
              { icon: <Wrench className="text-yellow-500 w-10 h-10" />, title: "RENOVATION & REMODELING", desc: "Transforming existing spaces with quality." },
              { icon: <PenTool className="text-yellow-500 w-10 h-10" />, title: "ARCHITECTURAL DESIGN", desc: "Creative designs that bring vision to life." },
              { icon: <CheckCircle className="text-yellow-500 w-10 h-10" />, title: "PROJECT MANAGEMENT", desc: "End-to-end management with timely delivery." }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="flex-1 min-w-[200px] flex flex-col items-center text-center p-4"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="font-bold text-sm text-slate-800 mb-2">{service.title}</h3>
                <p className="text-gray-500 text-xs">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="w-full py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 relative">
            <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" alt="Modern House" className="rounded-xl shadow-lg w-full h-[400px] object-cover" />
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-6 rounded-xl flex items-center gap-4 shadow-xl border-l-4 border-yellow-400"
            >
              <div className="p-3 border border-yellow-400 rounded-full text-yellow-400">
                <CheckCircle size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold">5+</div>
                <div className="text-xs text-gray-300">YEARS OF<br/>EXPERIENCE</div>
              </div>
            </motion.div>
          </div>
          
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-1 bg-yellow-400"></div>
              <span className="text-yellow-500 font-bold uppercase tracking-wider text-sm">About Us</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
              Building with Precision.<br/>
              Delivering with Pride.
            </h2>
            <p className="text-gray-600 text-lg">
              RS ENTERPRISE is a small construction company dedicated to providing reliable, affordable, and high-quality construction services. We believe in honesty, hard work, and customer satisfaction.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-200 mt-8">
              <div className="flex items-center gap-4">
                <div className="text-yellow-500"><Building2 size={32} /></div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">100+</div>
                  <div className="text-sm text-gray-500">Projects Completed</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-yellow-500"><CheckCircle size={32} /></div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">75+</div>
                  <div className="text-sm text-gray-500">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="w-full py-16 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="bg-slate-900 rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10 text-9xl">
              <HardHat />
            </div>
            
            <div className="flex items-center justify-center gap-2 mb-10">
              <div className="w-12 h-1 bg-yellow-400"></div>
              <span className="text-yellow-400 font-bold uppercase tracking-wider text-sm">Why Choose Us</span>
              <div className="w-12 h-1 bg-yellow-400"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <CheckCircle />, title: "Quality Assurance", desc: "We use high-quality materials and proven techniques." },
                { icon: <HardHat />, title: "Skilled Team", desc: "Our experienced team ensures precision and perfection." },
                { icon: <Clock />, title: "On-Time Delivery", desc: "We value time and deliver projects as promised." },
                { icon: <IndianRupee />, title: "Affordable Pricing", desc: "Transparent pricing with no hidden costs." },
              ].map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="text-yellow-400 p-2 border border-yellow-400 rounded-full h-fit">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">{feature.title}</h4>
                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROJECTS */}
      <section id="projects" className="w-full py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-12">
            <div className="w-12 h-1 bg-yellow-400"></div>
            <h2 className="text-3xl font-bold text-slate-900 uppercase">Our Projects</h2>
            <div className="w-12 h-1 bg-yellow-400"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop", title: "Residential Building" },
              { img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop", title: "Office Building" },
              { img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop", title: "Interior Work" },
              { img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop", title: "Renovation Project" },
            ].map((project, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl overflow-hidden shadow-md group cursor-pointer"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-yellow-400 text-slate-900 px-4 py-2 rounded font-bold text-sm">View Details</span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-slate-800">{project.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
          
          <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold py-3 px-8 rounded transition-colors uppercase text-sm tracking-wider">
            View All Projects
          </button>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="w-full py-16 px-4 md:px-8">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-12">
            <div className="w-12 h-1 bg-yellow-400"></div>
            <h2 className="text-3xl font-bold text-slate-900 uppercase">Our Gallery</h2>
            <div className="w-12 h-1 bg-yellow-400"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <img src="https://images.unsplash.com/photo-1541888081622-19e075027581?q=80&w=2070&auto=format&fit=crop" alt="Construction Site" className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-500 cursor-pointer" />
            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop" alt="Architecture" className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-500 cursor-pointer" />
            <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1974&auto=format&fit=crop" alt="Welding" className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-500 cursor-pointer" />
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356f58?q=80&w=2070&auto=format&fit=crop" alt="Cranes" className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-500 cursor-pointer" />
            <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" alt="Tools" className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-500 cursor-pointer hidden md:block" />
            <img src="https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=1974&auto=format&fit=crop" alt="Blueprint" className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-500 cursor-pointer hidden md:block" />
            <img src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop" alt="Skyscraper" className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-500 cursor-pointer hidden lg:block" />
            <img src="https://images.unsplash.com/photo-1531834685032-c90021b32d02?q=80&w=1999&auto=format&fit=crop" alt="Excavator" className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-500 cursor-pointer hidden lg:block" />
          </div>
        </div>
      </section>

      {/* GET A QUOTE */}
      <section id="quote" className="w-full relative bg-slate-900">
        <div className="flex flex-col lg:flex-row w-full min-h-[600px]">
          {/* Left Side: Background & Info */}
          <div className="relative w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center text-white overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541888081622-19e075027581?q=80&w=2070&auto=format&fit=crop')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50"></div>
            
            <div className="relative z-10 max-w-lg">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-1 bg-yellow-400"></div>
                <span className="text-yellow-400 font-bold uppercase tracking-wider text-sm">LET'S BUILD SOMETHING GREAT</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-extrabold uppercase mb-6 leading-tight tracking-tight">GET A QUOTE</h2>
              <p className="text-gray-300 text-lg mb-16 leading-relaxed">
                Have a project in mind? Share your requirements with us and we'll get back to you with the best solution and quotation.
              </p>

              <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-8 mt-auto">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="text-yellow-400"><ShieldCheck size={32} /></div>
                  <span className="text-sm font-bold text-gray-200">100% Trusted<br/>Company</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2 border-l border-white/20">
                  <div className="text-yellow-400"><Award size={32} /></div>
                  <span className="text-sm font-bold text-gray-200">Quality<br/>Work</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2 border-l border-white/20">
                  <div className="text-yellow-400"><Users size={32} /></div>
                  <span className="text-sm font-bold text-gray-200">On-Time<br/>Delivery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="w-full lg:w-1/2 bg-gray-100 p-8 md:p-16 flex items-center justify-center">
            <div className="w-full max-w-xl bg-white p-8 md:p-10 rounded-xl shadow-xl">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">Your Name <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <User size={18} />
                    </div>
                    <input type="text" placeholder="Enter your full name" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-700" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">Phone Number <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Phone size={18} />
                    </div>
                    <input type="tel" placeholder="Enter your phone number" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-700" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">Email Address <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Mail size={18} />
                    </div>
                    <input type="email" placeholder="Enter your email address" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-700" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">Subject <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <FileText size={18} />
                    </div>
                    <input type="text" placeholder="Enter the subject" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-700" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">Project Description <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute top-3 left-0 pl-3 pointer-events-none text-gray-400">
                      <PenTool size={18} />
                    </div>
                    <textarea rows={4} placeholder="Describe your project details..." className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-700 resize-none"></textarea>
                  </div>
                </div>

                <button type="submit" className="w-full bg-[#f6b300] hover:bg-yellow-500 text-slate-900 font-bold py-4 px-6 rounded-md flex justify-center items-center gap-2 transition-colors mt-2">
                  <Send size={18} />
                  SEND QUOTE REQUEST
                </button>
                
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-4 pt-2">
                  <Lock size={14} />
                  <span>Your information is safe with us.</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
