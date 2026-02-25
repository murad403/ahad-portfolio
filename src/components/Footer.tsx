import React from 'react';
import { Twitter, Linkedin, Instagram, Github, Mail, Phone, MapPin, Send } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="pt-24 pb-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[150px] rounded-full -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* CTA Section */}
        <div className="glass-card p-12 md:p-20 text-center mb-24 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 max-w-3xl mx-auto leading-tight">
            Ready to build something <span className="text-primary">great</span>?
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-xl mx-auto">
            Let's collaborate on your next digital project and create something extraordinary.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
            <div className="relative w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <button className="w-full md:w-auto px-10 py-4 bg-primary text-white rounded-full font-bold flex items-center justify-center gap-2 hover:neon-glow transition-all whitespace-nowrap">
              Join Newsletter <Send size={18} />
            </button>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <a href="#home" className="text-2xl font-bold flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">N</span>
              </div>
              <span className="tracking-tight">NEXUS</span>
            </a>
            <p className="text-white/50 mb-8 leading-relaxed">
              A premium design studio focused on creating high-impact digital experiences for modern brands.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all">
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-white/50 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="text-white/50 hover:text-primary transition-colors">Services</a></li>
              <li><a href="#work" className="text-white/50 hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#pricing" className="text-white/50 hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#blog" className="text-white/50 hover:text-primary transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Mail className="text-primary shrink-0" size={20} />
                <span className="text-white/50">hello@nexusdesign.com</span>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="text-primary shrink-0" size={20} />
                <span className="text-white/50">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="text-primary shrink-0" size={20} />
                <span className="text-white/50">San Francisco, CA</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-8">Newsletter</h4>
            <p className="text-white/50 mb-6">Subscribe to get the latest design news and updates.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors text-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:text-white transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-sm">
            © {currentYear} Nexus Design Studio. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
