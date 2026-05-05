import { Link } from 'react-router-dom'
import { Heart, Target, ArrowRight, Award, Users, Clock, Smile, Sparkles } from 'lucide-react'

const team = [
  {
    name: 'Anita Sharma',
    role: 'Lead Beauty Specialist',
    experience: '10+ years of experience in skincare and bridal makeup.',
    initials: 'AS',
    img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80',
  },
  {
    name: 'Meera Patel',
    role: 'Senior Hair Stylist',
    experience: '8+ years specializing in trendy cuts, coloring, and hair treatments.',
    initials: 'MP',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
  {
    name: 'Sophia Chen',
    role: 'Nail Art Expert',
    experience: '6+ years creating stunning nail designs and premium nail care.',
    initials: 'SC',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
  },
  {
    name: 'Riya Kapoor',
    role: 'Skincare Therapist',
    experience: '7+ years in advanced facial treatments and skin rejuvenation.',
    initials: 'RK',
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
  },
]

const stats = [
  { icon: Users, value: '5,000+', label: 'Happy Clients' },
  { icon: Award, value: '10+', label: 'Years Experience' },
  { icon: Smile, value: '50+', label: 'Beauty Services' },
  { icon: Clock, value: '20+', label: 'Expert Staff' },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=1920&q=80"
            alt="Beauty salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2c]/85 via-[#3d2c2c]/60 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center w-full">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-5 py-2 rounded-full text-sm font-medium mb-6 border border-white/10 animate-fade-in-up">
            <Heart className="w-4 h-4 text-primary-light" /> About Us
          </span>
          <h1 className="heading text-4xl md:text-6xl font-bold text-white mt-3 mb-6 animate-fade-in-up delay-100">
            Our Story
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto animate-fade-in-up delay-200">
            Discover the passion and dedication behind ClickAI Beauty Parlours.
          </p>
        </div>
      </section>

      {/* Salon Story */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary-dark text-sm font-semibold uppercase tracking-widest">Our Journey</span>
              <h2 className="heading text-3xl md:text-4xl font-bold text-text mt-3 mb-6">
                Where Beauty Meets Excellence
              </h2>
              <div className="section-divider mb-8" />
              <p className="text-text-light leading-relaxed mb-6">
                ClickAI Beauty Parlours was founded with the vision of providing high-quality beauty and wellness services
                in a relaxing and welcoming environment. What started as a small salon has grown into a trusted destination
                for thousands of clients seeking premium beauty care.
              </p>
              <p className="text-text-light leading-relaxed mb-8">
                Our team of trained professionals is dedicated to helping every client look and feel their best.
                We combine traditional beauty techniques with modern innovations to deliver results that exceed expectations.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-primary-dark text-white px-7 py-3 rounded-full text-sm font-semibold no-underline hover:bg-accent hover:gap-3 transition-all duration-300 shadow-lg shadow-primary/20"
              >
                Explore Our Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
                <img
                  src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80"
                  alt="Our salon"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-cream-dark/50">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center">
                    <Heart className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="heading text-2xl font-bold text-text">Est. 2015</p>
                    <p className="text-text-light text-sm">Serving beauty with love</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-primary-light/20" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-secondary-light/50 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Target className="w-10 h-10 text-secondary" />
            </div>
            <h2 className="heading text-3xl md:text-4xl font-bold text-text mb-6">Our Mission</h2>
            <div className="section-divider mx-auto mb-8" />
            <p className="text-text-light text-lg leading-relaxed">
              Our mission is to enhance natural beauty while providing a luxurious and comfortable salon experience.
              We believe every person deserves to feel confident and beautiful, and we strive to make that happen
              through personalized care, premium products, and a warm, welcoming atmosphere.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=1920&q=80"
            alt="Beauty"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2c]/90 to-[#8b6f6f]/85" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-colors">
                  <stat.icon className="w-7 h-7 text-primary-light" />
                </div>
                <p className="heading text-3xl md:text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-primary-light/80 text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-dark text-sm font-semibold uppercase tracking-widest">Our Team</span>
            <h2 className="heading text-3xl md:text-5xl font-bold text-text mt-3">Meet Our Experts</h2>
            <div className="section-divider mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative mb-6 rounded-2xl overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3d2c2c]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="heading text-lg font-semibold text-text">{member.name}</h3>
                <p className="text-primary-dark text-sm font-medium mt-1">{member.role}</p>
                <p className="text-text-light text-sm mt-3 leading-relaxed">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-accent" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-10 h-10 text-secondary-light mx-auto mb-6 animate-float" />
          <h2 className="heading text-3xl md:text-5xl font-bold text-white mb-5">Want to Experience the Difference?</h2>
          <p className="text-white/70 text-lg mb-10">Visit us today and let our expert team take care of your beauty needs.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary-dark px-10 py-4 rounded-full text-base font-bold no-underline hover:bg-cream hover:-translate-y-0.5 transition-all duration-300 shadow-2xl"
          >
            Book Your Visit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
