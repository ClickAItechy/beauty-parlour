import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Scissors, Droplets, Sparkles, Hand, Plus,
  ArrowRight, ChevronDown
} from 'lucide-react'

const serviceCategories = [
  {
    icon: Scissors,
    title: 'Hair Services',
    img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80',
    services: [
      { name: 'Hair Cut', desc: 'Precision cuts tailored to your face shape and style preference.' },
      { name: 'Hair Styling', desc: 'From elegant updos to casual waves, styled for any occasion.' },
      { name: 'Hair Coloring', desc: 'Balayage, highlights, full color — vibrant, long-lasting results.' },
      { name: 'Hair Spa', desc: 'Deep conditioning treatments to restore shine and health.' },
      { name: 'Hair Treatments', desc: 'Keratin, smoothing, and repair treatments for damaged hair.' },
    ],
  },
  {
    icon: Droplets,
    title: 'Skin Care',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    services: [
      { name: 'Facial Treatments', desc: 'Customized facials for hydration, brightening, and rejuvenation.' },
      { name: 'Skin Polishing', desc: 'Exfoliating treatments for a smooth, radiant complexion.' },
      { name: 'Anti-aging Treatments', desc: 'Advanced treatments to reduce fine lines and restore youthful skin.' },
      { name: 'Acne Treatment', desc: 'Targeted solutions to clear and prevent breakouts effectively.' },
    ],
  },
  {
    icon: Sparkles,
    title: 'Makeup Services',
    img: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&q=80',
    services: [
      { name: 'Party Makeup', desc: 'Glamorous looks for parties, events, and special occasions.' },
      { name: 'Bridal Makeup', desc: 'Stunning bridal packages for your most memorable day.' },
      { name: 'Engagement Makeup', desc: 'Beautiful, camera-ready looks for your engagement ceremony.' },
    ],
  },
  {
    icon: Hand,
    title: 'Nail Care',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80',
    services: [
      { name: 'Manicure', desc: 'Classic and luxury manicures for beautifully groomed hands.' },
      { name: 'Pedicure', desc: 'Relaxing pedicure treatments for soft, pampered feet.' },
      { name: 'Nail Art', desc: 'Creative and trendy nail art designs by skilled artists.' },
      { name: 'Gel Nails', desc: 'Long-lasting gel nails with a flawless, glossy finish.' },
    ],
  },
  {
    icon: Plus,
    title: 'Additional Services',
    img: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=600&q=80',
    services: [
      { name: 'Eyebrow Threading', desc: 'Perfectly shaped brows using precise threading technique.' },
      { name: 'Waxing', desc: 'Gentle and effective full-body waxing services.' },
      { name: 'Lash Extensions', desc: 'Natural-looking lash extensions for a fuller, dramatic look.' },
    ],
  },
]

export default function Services() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=80"
            alt="Beauty services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2c]/85 via-[#3d2c2c]/60 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center w-full">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-5 py-2 rounded-full text-sm font-medium mb-6 border border-white/10 animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-secondary" /> Our Services
          </span>
          <h1 className="heading text-4xl md:text-6xl font-bold text-white mt-3 mb-6 animate-fade-in-up delay-100">
            Beauty Services for You
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto animate-fade-in-up delay-200">
            From hair styling to skincare, we offer a complete range of premium beauty treatments.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-cream-dark/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-1 py-3 no-scrollbar">
            {serviceCategories.map((cat, idx) => (
              <button
                key={cat.title}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 cursor-pointer border-0 ${
                  activeCategory === idx
                    ? 'bg-primary-dark text-white shadow-md shadow-primary/20'
                    : 'bg-transparent text-text-light hover:bg-cream hover:text-text'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {serviceCategories.map((category, idx) => (
            <div key={category.title} id={`category-${idx}`}>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
                {/* Category Image & Header */}
                <div className="lg:col-span-2 lg:sticky lg:top-44">
                  <div className="rounded-2xl overflow-hidden mb-6 shadow-lg shadow-primary/10">
                    <img
                      src={category.img}
                      alt={category.title}
                      className="w-full h-64 lg:h-80 object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-secondary-light/30 rounded-2xl flex items-center justify-center shrink-0">
                      <category.icon className="w-7 h-7 text-primary-dark" />
                    </div>
                    <div>
                      <h2 className="heading text-2xl md:text-3xl font-bold text-text">{category.title}</h2>
                      <p className="text-text-light text-sm mt-1">{category.services.length} services available</p>
                    </div>
                  </div>
                </div>

                {/* Service Cards */}
                <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {category.services.map((service, sIdx) => (
                    <div
                      key={service.name}
                      className="group relative bg-gradient-to-b from-cream/30 to-white rounded-2xl p-6 border border-cream-dark/30 hover:border-primary/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary/50 absolute top-6 right-6 group-hover:bg-primary transition-colors" />
                      <h3 className="heading text-lg font-semibold text-text mb-2 group-hover:text-primary-dark transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-text-light text-sm leading-relaxed">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {idx < serviceCategories.length - 1 && (
                <div className="border-b border-cream-dark/50 mt-20" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
            alt="Beauty"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2c]/90 to-[#8b6f6f]/80" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading text-3xl md:text-5xl font-bold text-white mb-5">Ready to Get Started?</h2>
          <p className="text-white/70 text-lg mb-10">Book your appointment and experience premium beauty care today.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary-dark px-10 py-4 rounded-full text-base font-bold no-underline hover:bg-cream hover:-translate-y-0.5 transition-all duration-300 shadow-2xl"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
