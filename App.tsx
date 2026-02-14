
import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Target, 
  Cpu, 
  MessageSquare, 
  MapPin, 
  Mail, 
  Linkedin, 
  ChevronRight, 
  Download, 
  ArrowRight,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { 
  PERSONAL_INFO, 
  EXPERIENCES, 
  SKILL_CATEGORIES, 
  CASE_STUDIES 
} from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'vision', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Experience', id: 'experience' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Vision', id: 'vision' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 font-bold text-xl tracking-tighter text-violet-500">
              ME.PORTFOLIO
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                      activeSection === link.id ? 'text-violet-400 bg-slate-900/50' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-900"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-950 border-b border-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-900"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay - Using local photo.jpg from constants */}
        <div 
          className="absolute inset-0 z-0 bg-contain bg-right bg-no-repeat bg-slate-950"
          style={{ backgroundImage: `url(${PERSONAL_INFO.heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-violet-600/20 border border-violet-500/30 text-violet-400 text-sm font-medium mb-6">
              <Sparkles size={14} />
              <span>Customer Success Manager</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-4 hero-text-shadow">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-medium mb-4">
              Marketing Strategy | Automation | Branding | Growth
            </p>
            <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-xl leading-relaxed italic">
              “{PERSONAL_INFO.tagline}”
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-lg transition-all transform hover:scale-105">
                Contact Me <ArrowRight className="ml-2" size={18} />
              </a>
              <a href="#projects" className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg backdrop-blur-md transition-all">
                View Projects
              </a>
              <button className="inline-flex items-center justify-center px-8 py-4 border border-slate-700 hover:border-violet-500 text-slate-300 hover:text-white font-bold rounded-lg transition-all group">
                Download CV <Download className="ml-2 group-hover:translate-y-1 transition-transform" size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">The Bridge Between Strategy & Impact</h2>
              <div className="w-20 h-1 bg-violet-600"></div>
              <p className="text-lg text-slate-400 leading-relaxed">
                My journey in the marketing landscape began with a fundamental belief: <span className="text-violet-400 font-semibold">Systems drive performance.</span> 
                From my early BTS studies to obtaining a Master’s in Marketing & Commercial Management, 
                I've transitioned from understanding consumer behavior to architecting complex automation funnels.
              </p>
              <p className="text-lg text-slate-400 leading-relaxed">
                Currently, at <span className="text-white font-semibold">Afflatus Consulting Group</span>, 
                I focus on customer success by merging strategic branding with data-driven automation. 
                I don't just run campaigns; I build sustainable growth engines that reduce churn and maximize CLV.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-3xl font-bold text-violet-500">Master's</div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-semibold">Degree in Marketing</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-3xl font-bold text-violet-500">Expert</div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-semibold">CRM Automation</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="Strategy meeting" className="w-full h-full object-cover opacity-90" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-violet-600/20 rounded-full blur-3xl z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Professional Journey</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">A proven track record of delivering excellence through strategic execution.</p>
          </div>

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="relative pl-8 border-l-2 border-violet-600/30 pb-12 last:pb-0">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-violet-600 border-4 border-slate-950"></div>
                <div className="flex flex-col md:flex-row md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-violet-400 font-semibold">{exp.company}</p>
                  </div>
                  <div className="text-slate-500 font-medium mt-1 md:mt-0">{exp.period}</div>
                </div>
                <ul className="space-y-3 mb-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start text-slate-400">
                      <ChevronRight className="text-violet-500 mt-1 mr-2 flex-shrink-0" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {exp.kpis && (
                  <div className="flex flex-wrap gap-4">
                    {exp.kpis.map((kpi, i) => (
                      <span key={i} className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium">
                        ✓ {kpi}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Competencies</h2>
            <div className="w-24 h-1 bg-violet-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-violet-600/50 transition-colors group">
                <h3 className="text-xl font-bold text-white mb-6 group-hover:text-violet-400 transition-colors">{cat.title}</h3>
                <ul className="space-y-4">
                  {cat.skills.map((skill, i) => (
                    <li key={i} className="flex items-center text-slate-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mr-3"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects/Case Studies Section */}
      <section id="projects" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Case Studies</h2>
              <p className="text-slate-400">Turning theory into tangible results.</p>
            </div>
            <a href="#" className="mt-4 md:mt-0 text-violet-400 font-semibold flex items-center hover:text-violet-300 transition-colors">
              Explore All Works <ArrowRight className="ml-2" size={18} />
            </a>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study, idx) => (
              <div key={idx} className="flex flex-col p-8 rounded-3xl bg-slate-950 border border-slate-800 hover:translate-y-[-8px] transition-all duration-300">
                <div className="mb-6 flex justify-between items-start">
                  <span className="px-3 py-1 rounded-full bg-violet-600/20 text-violet-400 text-xs font-bold uppercase tracking-wider border border-violet-500/20">
                    {study.category}
                  </span>
                  <Target className="text-slate-700" size={20} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{study.title}</h3>
                <p className="text-slate-500 text-sm mb-6 flex-grow">{study.context}</p>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className="text-violet-400 text-xs font-bold uppercase mb-2">Impact</h4>
                    <ul className="space-y-1">
                      {study.results.map((res, i) => (
                        <li key={i} className="text-white font-semibold text-sm">{res}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {study.tools.map((tool, i) => (
                      <span key={i} className="text-slate-600 text-[10px] font-bold px-2 py-0.5 border border-slate-800 rounded">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button className="mt-auto w-full py-3 rounded-xl border border-slate-800 hover:bg-violet-600 hover:border-violet-600 text-white font-bold text-sm transition-all">
                  Read Full Strategy
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-32 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(76,29,149,0.1),transparent_50%)]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-slate-500 uppercase tracking-widest font-bold text-sm mb-8">My Vision</h2>
          <blockquote className="text-3xl md:text-5xl font-light text-white italic leading-tight mb-12">
            “The future of marketing belongs to those who can harmonize <span className="text-violet-500 font-bold">human storytelling</span> with <span className="text-violet-500 font-bold">algorithmic precision</span>. Automation isn't about replacing the human touch; it's about amplifying it where it matters most.”
          </blockquote>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-0.5 bg-slate-800"></div>
            <p className="text-slate-400 font-medium">Building high-impact systems for 2025 and beyond.</p>
            <div className="w-12 h-0.5 bg-slate-800"></div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Let's build systems, not just campaigns.</h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                Whether you're looking to optimize your CRM, refresh your brand strategy, or explore how automation can scale your business—I'm ready to help.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-500 mr-4">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 font-bold uppercase mb-1">Email Me</div>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xl text-white font-semibold hover:text-violet-400 transition-colors">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-500 mr-4">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 font-bold uppercase mb-1">Location</div>
                    <div className="text-xl text-white font-semibold">{PERSONAL_INFO.location}</div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-500 mr-4">
                    <Linkedin size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 font-bold uppercase mb-1">LinkedIn</div>
                    <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-xl text-white font-semibold hover:text-violet-400 transition-colors">
                      Professional Profile
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-400 uppercase mb-2">Name</label>
                    <input type="text" className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-600 transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-400 uppercase mb-2">Email</label>
                    <input type="email" className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-600 transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 uppercase mb-2">Subject</label>
                  <input type="text" className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-600 transition-all" placeholder="Consulting Inquiry" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 uppercase mb-2">Message</label>
                  <textarea rows={4} className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-600 transition-all" placeholder="How can I help your growth?"></textarea>
                </div>
                <button className="w-full py-5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl shadow-lg shadow-violet-600/20 transition-all transform hover:scale-[1.02]">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-500 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Mohammed Elboukhari. All rights reserved.
            </div>
            <div className="flex space-x-6 text-slate-500 text-sm">
              <a href="#" className="hover:text-violet-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-violet-500 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
