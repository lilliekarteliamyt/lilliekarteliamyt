import React from 'react';
import { 
  Mail, 
  Phone, 
  ExternalLink,
  ArrowUp,
  TrendingUp
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', action: () => scrollToSection('home') },
    { name: 'Services', action: () => scrollToSection('services') },
    { name: 'Games', action: () => scrollToSection('games') },
    { name: 'About', action: () => scrollToSection('about') },
    { name: 'Contact', action: () => scrollToSection('contact') }
  ];

  const services = [
    'Investment Analytics',
    'Mobile Trading',
    'Secure Wallets',
    'Financial Planning',
    'Payment Processing',
    'Community Platform'
  ];

  return (
    <footer className="bg-black border-t border-white/25 pt-16 pb-8 px-[7.6923%]">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="heading-2 mb-4 flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-[#00FFD1]" />
                REGILATOR TECH
              </h3>
              <p className="body-medium text-white/85 max-w-md">
                Empowering the next generation of investors and entrepreneurs with 
                cutting-edge financial technology solutions. Founded by Regilator, 
                a visionary 21-year-old entrepreneur who believes WE ALL RISE together.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#00FFD1]" />
                <span className="body-small text-white/85">+2768311461</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#00FFD1]" />
                <span className="body-small text-white/85">regilatortechindustries@gmail.com</span>
              </div>
            </div>

            {/* Mission Statement */}
            <div className="bg-white/5 border-l-4 border-[#00FFD1] p-4">
              <p className="body-small text-white/85 italic">
                "Building the future of finance, one innovation at a time. 
                Join us on the journey to financial freedom."
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="heading-3 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={link.action}
                    className="body-small text-white/70 hover:text-[#00FFD1] dark-transition flex items-center gap-2 group"
                  >
                    {link.name}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 dark-transition" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="heading-3 mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="body-small text-white/70">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white/5 border border-white/25 p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="heading-2 mb-2">Stay Updated</h4>
              <p className="body-medium text-white/85">
                Get the latest insights, market updates, and exclusive offers 
                delivered straight to your inbox.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 p-3 bg-white/10 border border-white/25 text-white placeholder-white/50 focus:border-[#00FFD1] focus:outline-none dark-transition"
              />
              <button className="btn-primary px-6">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/25">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <p className="body-small text-white/60">
              © 2024 REGILATOR TECH INDUSTRIES. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button className="body-small text-white/60 hover:text-white dark-transition">
                Privacy Policy
              </button>
              <button className="body-small text-white/60 hover:text-white dark-transition">
                Terms of Service
              </button>
              <button className="body-small text-white/60 hover:text-white dark-transition">
                Cookie Policy
              </button>
            </div>
          </div>

          {/* Back to Top */}
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 bg-white/10 border border-white/25 px-4 py-2 hover:bg-white/20 dark-transition group"
          >
            <span className="body-small text-white/85">Back to Top</span>
            <ArrowUp className="w-4 h-4 text-[#00FFD1] group-hover:-translate-y-1 dark-transition" />
          </button>
        </div>

        {/* Final Tagline */}
        <div className="text-center mt-8 pt-8 border-t border-white/25">
          <p className="heading-3 text-[#00FFD1]">WE ALL RISE</p>
          <p className="body-small text-white/60 mt-2">
            Empowering dreams, building futures, rising together.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;