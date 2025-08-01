import React from 'react';
import { ArrowRight, TrendingUp, DollarSign } from 'lucide-react';

const HeroSection = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-24 pb-20 px-[7.6923%] min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/25 rounded-none">
              <TrendingUp className="w-4 h-4 text-[#00FFD1]" />
              <span className="body-small text-white/85">Financial Technology Solutions</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="display-huge">
                WE ALL
                <br />
                <span className="text-[#00FFD1]">RISE</span>
              </h1>
              <p className="body-large text-white/85 max-w-lg">
                Empowering individual investors and entrepreneurs with cutting-edge financial technology solutions. 
                Build wealth, grow your investments, and achieve financial freedom with REGILATOR TECH INDUSTRIES.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('services')}
                className="btn-primary group"
              >
                Explore Solutions
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollToSection('games')}
                className="btn-secondary group"
              >
                Play Games
                <DollarSign className="w-5 h-5" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-white/25">
              <div>
                <div className="heading-2 text-[#00FFD1]">500+</div>
                <div className="body-small text-white/60">Active Users</div>
              </div>
              <div>
                <div className="heading-2 text-[#00FFD1]">$2M+</div>
                <div className="body-small text-white/60">Assets Managed</div>
              </div>
              <div>
                <div className="heading-2 text-[#00FFD1]">98%</div>
                <div className="body-small text-white/60">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - 3D Animation Area */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md h-96 bg-gradient-to-br from-white/5 to-transparent border border-white/25 flex items-center justify-center">
              {/* Placeholder for 3D animation or graphics */}
              <div className="text-center space-y-4">
                <div className="w-32 h-32 mx-auto bg-[#00FFD1]/20 border-2 border-[#00FFD1] flex items-center justify-center">
                  <TrendingUp className="w-16 h-16 text-[#00FFD1]" />
                </div>
                <div className="body-medium text-white/85">
                  Financial Innovation
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#00FFD1] animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-white/30 animate-pulse delay-300"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;