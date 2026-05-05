import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight, Camera, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'

const categories = ['All', 'Bridal Makeup', 'Hair Styling', 'Nail Art', 'Salon Interior']

const galleryItems = [
  { id: 1, category: 'Bridal Makeup', title: 'Classic Bridal Look', img: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=800&q=80' },
  { id: 2, category: 'Hair Styling', title: 'Elegant Updo', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80' },
  { id: 3, category: 'Nail Art', title: 'Floral Nail Design', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80' },
  { id: 4, category: 'Salon Interior', title: 'Reception Area', img: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=800&q=80' },
  { id: 5, category: 'Bridal Makeup', title: 'South Asian Bride', img: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&q=80' },
  { id: 6, category: 'Hair Styling', title: 'Balayage Color', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80' },
  { id: 7, category: 'Nail Art', title: 'Gel Nail Art', img: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&q=80' },
  { id: 8, category: 'Salon Interior', title: 'Treatment Room', img: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80' },
  { id: 9, category: 'Bridal Makeup', title: 'Engagement Glam', img: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=800&q=80' },
  { id: 10, category: 'Hair Styling', title: 'Curly Transformation', img: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80' },
  { id: 11, category: 'Nail Art', title: 'Minimalist Nails', img: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80' },
  { id: 12, category: 'Salon Interior', title: 'Styling Station', img: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=800&q=80' },
]

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory)

  const navigateLightbox = (dir) => {
    if (!selectedItem) return
    const currentIdx = filtered.findIndex((item) => item.id === selectedItem.id)
    const nextIdx = dir === 'next'
      ? (currentIdx + 1) % filtered.length
      : (currentIdx - 1 + filtered.length) % filtered.length
    setSelectedItem(filtered[nextIdx])
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=1920&q=80"
            alt="Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2c]/85 via-[#3d2c2c]/60 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center w-full">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-5 py-2 rounded-full text-sm font-medium mb-6 border border-white/10 animate-fade-in-up">
            <Camera className="w-4 h-4 text-secondary" /> Our Work
          </span>
          <h1 className="heading text-4xl md:text-6xl font-bold text-white mt-3 mb-6 animate-fade-in-up delay-100">
            Gallery
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto animate-fade-in-up delay-200">
            Browse through our collection of stunning transformations and beautiful work.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer border-0 ${
                  activeCategory === cat
                    ? 'bg-primary-dark text-white shadow-lg shadow-primary/20'
                    : 'bg-cream text-text-light hover:bg-cream-dark hover:text-text'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative w-full rounded-2xl overflow-hidden cursor-pointer border-0 p-0 bg-transparent break-inside-avoid"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                  style={{ minHeight: idx % 3 === 0 ? '300px' : idx % 3 === 1 ? '220px' : '260px' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3d2c2c]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-2xl flex items-end">
                  <div className="p-5 w-full">
                    <p className="text-white font-semibold text-left">{item.title}</p>
                    <p className="text-white/60 text-sm text-left mt-1">{item.category}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute -top-14 right-0 text-white/70 hover:text-white transition-colors cursor-pointer bg-transparent border-0 z-10"
              aria-label="Close"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation */}
            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer border-0 z-10"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer border-0 z-10"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <img
              src={selectedItem.img}
              alt={selectedItem.title}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <div className="text-center mt-4">
              <p className="heading text-xl font-semibold text-white">{selectedItem.title}</p>
              <p className="text-white/50 mt-1">{selectedItem.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-accent" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-10 h-10 text-secondary-light mx-auto mb-6 animate-float" />
          <h2 className="heading text-3xl md:text-5xl font-bold text-white mb-5">Love What You See?</h2>
          <p className="text-white/70 text-lg mb-10">Book your appointment and be our next stunning transformation.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary-dark px-10 py-4 rounded-full text-base font-bold no-underline hover:bg-cream hover:-translate-y-0.5 transition-all duration-300 shadow-2xl"
          >
            Book Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
