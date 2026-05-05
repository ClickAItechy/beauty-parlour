import { Link } from 'react-router-dom'
import { Scissors, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, ArrowUp, Heart } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative bg-gradient-to-b from-[#2d1f1f] to-[#1a1010] text-cream overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 no-underline mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center">
                <Scissors className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="heading text-xl font-bold text-white">ClickAI</span>
                <span className="block text-[10px] text-primary-light tracking-[0.2em] uppercase -mt-0.5">
                  Beauty Parlours
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Professional beauty care, premium products, and relaxing treatments tailored just for you.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'Twitter' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gradient-to-br hover:from-primary hover:to-primary-dark transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3 list-none">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Contact', path: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-gray-400 text-sm no-underline hover:text-primary-light transition-colors inline-flex items-center gap-2 hover:gap-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 list-none">
              {['Hair Styling', 'Facial Treatments', 'Bridal Makeup', 'Manicure & Pedicure', 'Skin Care'].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to="/services"
                      className="text-gray-400 text-sm no-underline hover:text-primary-light transition-colors inline-flex items-center gap-2 hover:gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary/50" />
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Get in Touch</h4>
            <ul className="space-y-4 list-none">
              {[
                { icon: MapPin, text: '123 Beauty Street, Fashion District, City 10001' },
                { icon: Phone, text: '+1 (555) 123-4567' },
                { icon: Mail, text: 'hello@clickaibeauty.com' },
                { icon: Clock, text: 'Mon – Sat: 10:00 AM – 8:00 PM' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-gray-400 text-sm">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm flex items-center gap-1">
            &copy; {new Date().getFullYear()} ClickAI Beauty Parlours. Made with
            <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> for beauty.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all duration-300 hover:-translate-y-1 cursor-pointer border-0"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </footer>
  )
}
