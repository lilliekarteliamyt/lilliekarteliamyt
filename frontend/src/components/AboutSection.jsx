import React from 'react';
import { 
  User, 
  Lightbulb, 
  Target, 
  Heart,
  Award,
  Rocket,
  Star,
  TrendingUp
} from 'lucide-react';

const AboutSection = () => {
  const achievements = [
    { icon: <Award className="w-5 h-5" />, label: "Young Entrepreneur", value: "21 Years Old" },
    { icon: <Rocket className="w-5 h-5" />, label: "Company Founded", value: "2024" },
    { icon: <Star className="w-5 h-5" />, label: "Vision", value: "Financial Freedom" },
    { icon: <TrendingUp className="w-5 h-5" />, label: "Focus", value: "Innovation" }
  ];

  const values = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation First",
      description: "Constantly pushing boundaries to create cutting-edge financial solutions that revolutionize how people manage wealth."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Ambitious Goals",
      description: "Setting high standards and working tirelessly to achieve them, because mediocrity is not an option."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "People-Centered",
      description: "Every solution we build is designed with real people in mind, making financial success accessible to everyone."
    }
  ];

  return (
    <section id="about" className="py-20 px-[7.6923%] bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/25 rounded-none mb-6">
            <User className="w-4 h-4 text-[#00FFD1]" />
            <span className="body-small text-[#00FFD1]">About Regilator</span>
          </div>
          <h2 className="display-large mb-6">
            Meet The
            <br />
            <span className="text-[#00FFD1]">Visionary</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Profile */}
            <div className="bg-white/5 border border-white/25 p-8">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-20 h-20 bg-[#00FFD1]/20 border-2 border-[#00FFD1] flex items-center justify-center">
                  <User className="w-10 h-10 text-[#00FFD1]" />
                </div>
                <div>
                  <h3 className="heading-1">Regilator</h3>
                  <p className="body-medium text-[#00FFD1]">Founder & CEO</p>
                  <p className="body-small text-white/70">REGILATOR TECH INDUSTRIES</p>
                </div>
              </div>

              {/* Achievement Stats */}
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center space-y-2">
                    <div className="flex items-center justify-center text-[#00FFD1]">
                      {achievement.icon}
                    </div>
                    <div className="body-small text-white/85 font-semibold">{achievement.value}</div>
                    <div className="text-xs text-white/60">{achievement.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote */}
            <div className="bg-white/5 border-l-4 border-[#00FFD1] p-6">
              <blockquote className="body-large text-white/85 italic mb-4">
                "At 21, I believe age is just a number when it comes to changing the world. 
                Every great innovation started with a dream, and I'm here to turn those dreams into reality."
              </blockquote>
              <cite className="body-small text-[#00FFD1]">- Regilator, Founder</cite>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            {/* Story */}
            <div>
              <h3 className="heading-2 mb-6">The Journey Begins</h3>
              <div className="space-y-4 text-white/85">
                <p className="body-medium">
                  At just 21 years old, Regilator embodies the spirit of young entrepreneurship and 
                  boundless ambition. With an unwavering belief that financial freedom should be 
                  accessible to everyone, he founded REGILATOR TECH INDUSTRIES to bridge the gap 
                  between traditional finance and modern technology.
                </p>
                <p className="body-medium">
                  Driven by innovation and fueled by dreams, Regilator saw the potential to 
                  revolutionize how individuals approach wealth building. His vision extends beyond 
                  profit – it's about empowering people to take control of their financial destiny.
                </p>
                <p className="body-medium">
                  "WE ALL RISE" isn't just a motto – it's a commitment to lifting others up through 
                  cutting-edge fintech solutions, educational games, and a community that believes 
                  in collective success.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-white/5 border border-white/25 p-6">
              <h4 className="heading-3 mb-4 flex items-center gap-3">
                <Target className="w-6 h-6 text-[#00FFD1]" />
                Our Mission
              </h4>
              <p className="body-medium text-white/85">
                To democratize financial technology and make wealth-building accessible to every 
                individual investor and entrepreneur, regardless of their background or starting point.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div>
          <h3 className="heading-1 text-center mb-12">Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center space-y-6 group">
                <div className="w-16 h-16 bg-[#00FFD1]/20 border border-[#00FFD1] flex items-center justify-center mx-auto text-[#00FFD1] group-hover:bg-[#00FFD1]/30 dark-transition">
                  {value.icon}
                </div>
                <div>
                  <h4 className="heading-3 mb-4">{value.title}</h4>
                  <p className="body-medium text-white/85">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 space-y-6">
          <h3 className="heading-2">Ready to Rise Together?</h3>
          <p className="body-large text-white/85 max-w-2xl mx-auto">
            Join Regilator and thousands of others on the journey to financial freedom. 
            Because when we all rise, we rise together.
          </p>
          <button className="btn-primary">
            Join Our Community
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;