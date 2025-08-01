import React from 'react';
import { 
  TrendingUp, 
  Shield, 
  Smartphone, 
  BarChart3, 
  CreditCard, 
  Users,
  ArrowRight 
} from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Investment Analytics",
      description: "Advanced AI-powered analytics to identify profitable investment opportunities and market trends.",
      features: ["Real-time market analysis", "Risk assessment", "Portfolio optimization"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Trading Platform",
      description: "Trade on-the-go with our cutting-edge mobile application designed for modern investors.",
      features: ["Instant execution", "Mobile alerts", "Social trading"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure Wallet Solutions",
      description: "Bank-grade security for your digital assets with multi-layer encryption and cold storage.",
      features: ["Multi-signature security", "Cold storage", "Insurance coverage"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Financial Planning Tools",
      description: "Comprehensive tools to plan your financial future and achieve your wealth goals.",
      features: ["Goal tracking", "Budget planning", "Retirement calculator"]
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Payment Processing",
      description: "Seamless payment solutions for businesses with low fees and instant settlements.",
      features: ["Low transaction fees", "Instant settlements", "Global payments"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Platform",
      description: "Connect with like-minded investors and share strategies in our exclusive community.",
      features: ["Expert insights", "Peer discussions", "Educational resources"]
    }
  ];

  return (
    <section id="services" className="py-20 px-[7.6923%] bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/25 rounded-none mb-6">
            <span className="body-small text-[#00FFD1]">Our Services</span>
          </div>
          <h2 className="display-large mb-6">
            Financial Technology
            <br />
            <span className="text-[#00FFD1]">Solutions</span>
          </h2>
          <p className="body-large text-white/85 max-w-2xl mx-auto">
            Comprehensive fintech solutions designed to empower your financial journey 
            and maximize your investment potential.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white/5 border border-white/25 p-8 hover:bg-white/10 dark-transition dark-hover cursor-pointer"
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-[#00FFD1]/20 border border-[#00FFD1] flex items-center justify-center text-[#00FFD1]">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="heading-2">{service.title}</h3>
                <p className="body-medium text-white/85">{service.description}</p>
                
                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="body-small text-white/70 flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#00FFD1] rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <div className="pt-4">
                  <button className="body-small text-[#00FFD1] hover:text-white flex items-center gap-2 group-hover:gap-3 dark-transition">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="btn-primary">
            Get Started Today
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;