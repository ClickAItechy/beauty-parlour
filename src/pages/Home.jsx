import { Link } from 'react-router-dom'
import {
  Scissors, Sparkles, Heart, Hand, Droplets,
  Award, ShieldCheck, Leaf, Users,
  Star, ArrowRight, ChevronRight, Quote
} from 'lucide-react'

const services = [
  { icon: Scissors, title: 'Hair Styling', desc: 'Trendy cuts, styling, and treatments for all hair types.', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80' },
  { icon: Sparkles, title: 'Facial Treatments', desc: 'Rejuvenating facials to refresh and nourish your skin.', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80' },
  { icon: Heart, title: 'Bridal Makeup', desc: 'Look stunning on your special day with our bridal packages.', img: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&q=80' },
  { icon: Hand, title: 'Manicure & Pedicure', desc: 'Pamper your hands and feet with our premium nail care.', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80' },
  { icon: Droplets, title: 'Skin Care', desc: 'Advanced skincare solutions for a radiant, healthy glow.', img: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=600&q=80' },
]

const benefits = [
  { icon: Award, title: 'Experienced Professionals', desc: 'Our team brings years of expertise to every treatment.' },
  { icon: ShieldCheck, title: 'Premium Products', desc: 'We use only high-quality, trusted beauty products.' },
  { icon: Leaf, title: 'Relaxing Environment', desc: 'A hygienic, calming space designed for your comfort.' },
  { icon: Users, title: 'Personalized Care', desc: 'Custom consultations tailored to your unique beauty needs.' },
]

const testimonials = [
  { name: 'Sarah M.', text: 'Amazing service and very friendly staff. My go-to salon for facials and hair styling.', rating: 5, initials: 'SM' },
  { name: 'Priya K.', text: 'The bridal makeup was absolutely flawless. I felt like a queen on my wedding day!', rating: 5, initials: 'PK' },
  { name: 'Jessica L.', text: 'Love the relaxing atmosphere and the attention to detail. Highly recommend their skincare treatments.', rating: 5, initials: 'JL' },
  { name: 'Aisha R.', text: 'Best nail art in town! The staff is so creative and professional. Always leave feeling pampered.', rating: 5, initials: 'AR' },
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
            alt="Beauty salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2c]/90 via-[#3d2c2c]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3d2c2c]/40 to-transparent" />
        </div>

        {/* Decorative Blobs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-40 w-56 h-56 bg-secondary/20 rounded-full blur-3xl animate-float delay-300" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-5 py-2 rounded-full text-sm font-medium mb-8 border border-white/10 animate-fade-in-up">
              <Sparkles className="w-4 h-4 text-secondary" />
              Welcome to ClickAI Beauty Parlours
            </span>
            <h1 className="heading text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up delay-100">
              Enhancing Your{' '}
              <span className="italic text-primary-light">Natural Beauty</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-xl animate-fade-in-up delay-200">
              Professional beauty care, premium products, and relaxing treatments tailored just for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary-dark to-accent text-white px-8 py-4 rounded-full text-base font-semibold no-underline hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Book Appointment <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full text-base font-medium no-underline hover:bg-white/20 transition-all duration-300"
              >
                View Services <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-700">
          <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-dark text-sm font-semibold uppercase tracking-widest">What We Offer</span>
            <h2 className="heading text-3xl md:text-5xl font-bold text-text mt-3">Our Popular Services</h2>
            <div className="section-divider mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Link
                key={service.title}
                to="/services"
                className="group relative bg-cream/30 rounded-2xl overflow-hidden no-underline transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                    <service.icon className="w-6 h-6 text-primary-dark" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="heading text-xl font-semibold text-text mb-2 group-hover:text-primary-dark transition-colors">{service.title}</h3>
                  <p className="text-text-light text-sm leading-relaxed">{service.desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-cream text-primary-dark px-8 py-3.5 rounded-full text-sm font-semibold no-underline hover:bg-primary-dark hover:text-white hover:gap-3 transition-all duration-300"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-primary-light/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-dark text-sm font-semibold uppercase tracking-widest">Why Choose Us</span>
            <h2 className="heading text-3xl md:text-5xl font-bold text-text mt-3">The ClickAI Difference</h2>
            <div className="section-divider mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-cream-dark/50"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary-light/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-7 h-7 text-primary-dark" />
                </div>
                <h3 className="heading text-lg font-semibold text-text mb-3">{benefit.title}</h3>
                <p className="text-text-light text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-dark text-sm font-semibold uppercase tracking-widest">Testimonials</span>
            <h2 className="heading text-3xl md:text-5xl font-bold text-text mt-3">What Our Clients Say</h2>
            <div className="section-divider mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={t.name}
                className="group relative bg-gradient-to-b from-cream/50 to-white rounded-2xl p-7 border border-cream-dark/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-text-light text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-cream-dark/30">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">{t.initials}</span>
                  </div>
                  <p className="text-text font-semibold text-sm">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=80"
            alt="Beauty"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2c]/90 to-[#8b6f6f]/80" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-10 h-10 text-secondary mx-auto mb-6 animate-float" />
          <h2 className="heading text-3xl md:text-5xl font-bold text-white mb-5">
            Ready for Your Beauty Transformation?
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Book your appointment today and let our expert team pamper you with the best beauty treatments.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary-dark px-10 py-4 rounded-full text-base font-bold no-underline hover:bg-cream hover:-translate-y-0.5 transition-all duration-300 shadow-2xl"
          >
            Book Your Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
