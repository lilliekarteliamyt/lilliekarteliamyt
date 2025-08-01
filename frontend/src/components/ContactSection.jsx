import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  Clock,
  MessageCircle,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { contactAPI } from '../services/api';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await contactAPI.submitContact(formData);
      
      toast({
        title: "Message Sent Successfully!",
        description: response.message,
        variant: "default",
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: "+2768311461",
      action: "Call Now"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: "regilatortechindustries@gmail.com",
      action: "Send Email"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      details: "Mon-Fri: 9AM-6PM (SAST)",
      action: "Available Now"
    }
  ];

  return (
    <section id="contact" className="py-20 px-[7.6923%] bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/25 rounded-none mb-6">
            <MessageCircle className="w-4 h-4 text-[#00FFD1]" />
            <span className="body-small text-[#00FFD1]">Get In Touch</span>
          </div>
          <h2 className="display-large mb-6">
            Let's Start Your
            <br />
            <span className="text-[#00FFD1]">Financial Journey</span>
          </h2>
          <p className="body-large text-white/85 max-w-2xl mx-auto">
            Ready to take control of your financial future? Get in touch with Regilator 
            and discover how our solutions can help you achieve your goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="heading-2 mb-8">Get In Touch</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="group bg-white/5 border border-white/25 p-6 hover:bg-white/10 dark-transition">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#00FFD1]/20 border border-[#00FFD1] flex items-center justify-center text-[#00FFD1] flex-shrink-0">
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="heading-3 mb-2">{info.title}</h4>
                        <p className="body-medium text-white/85 mb-3">{info.details}</p>
                        <button className="body-small text-[#00FFD1] hover:text-white flex items-center gap-2 group-hover:gap-3 dark-transition">
                          {info.action}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/5 border border-white/25 p-6">
              <h4 className="heading-3 mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <button className="w-full btn-secondary justify-start">
                  <Phone className="w-4 h-4" />
                  Schedule a Call
                </button>
                <button 
                  className="w-full btn-secondary justify-start"
                  onClick={() => window.location.href = 'mailto:regilatortechindustries@gmail.com'}
                >
                  <Mail className="w-4 h-4" />
                  Send Direct Email
                </button>
                <button className="w-full btn-secondary justify-start">
                  <MessageCircle className="w-4 h-4" />
                  Live Chat Support
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-[#00FFD1]/10 to-transparent border border-[#00FFD1]/30 p-6">
              <h4 className="heading-3 mb-2">Ready to Get Started?</h4>
              <p className="body-medium text-white/85 mb-4">
                Join hundreds of successful investors and entrepreneurs who chose REGILATOR TECH INDUSTRIES.
              </p>
              <button className="btn-primary">
                Start Your Journey
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 border border-white/25 p-8">
            <h3 className="heading-2 mb-8">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block body-small text-white/85 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 bg-white/10 border border-white/25 text-white placeholder-white/50 focus:border-[#00FFD1] focus:outline-none dark-transition"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block body-small text-white/85 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 bg-white/10 border border-white/25 text-white placeholder-white/50 focus:border-[#00FFD1] focus:outline-none dark-transition"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block body-small text-white/85 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full p-3 bg-white/10 border border-white/25 text-white placeholder-white/50 focus:border-[#00FFD1] focus:outline-none dark-transition"
                  placeholder="What can we help you with?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block body-small text-white/85 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  required
                  className="w-full p-3 bg-white/10 border border-white/25 text-white placeholder-white/50 focus:border-[#00FFD1] focus:outline-none dark-transition resize-vertical"
                  placeholder="Tell us more about your needs..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;