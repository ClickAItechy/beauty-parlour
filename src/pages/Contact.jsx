import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Sparkles, ArrowRight } from 'lucide-react'

const contactInfo = [
  { icon: MapPin, label: 'Visit Us', value: '123 Beauty Street, Fashion District, City 10001', color: 'from-primary/10 to-primary-light/20' },
  { icon: Phone, label: 'Call Us', value: '+1 (555) 123-4567', color: 'from-secondary/10 to-secondary-light/20' },
  { icon: Mail, label: 'Email Us', value: 'hello@clickaibeauty.com', color: 'from-primary/10 to-rose/10' },
  { icon: Clock, label: 'Working Hours', value: 'Monday – Saturday: 10:00 AM – 8:00 PM', color: 'from-accent/10 to-primary/10' },
]

const serviceOptions = [
  'Hair Styling', 'Hair Coloring', 'Facial Treatment', 'Bridal Makeup',
  'Party Makeup', 'Manicure & Pedicure', 'Nail Art', 'Skin Care',
  'Waxing', 'Lash Extensions', 'Other',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', date: '', message: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&q=80"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2c]/85 via-[#3d2c2c]/60 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center w-full">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-5 py-2 rounded-full text-sm font-medium mb-6 border border-white/10 animate-fade-in-up">
            <Mail className="w-4 h-4 text-secondary" /> Get in Touch
          </span>
          <h1 className="heading text-4xl md:text-6xl font-bold text-white mt-3 mb-6 animate-fade-in-up delay-100">
            Contact & Book
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto animate-fade-in-up delay-200">
            Ready to book your appointment? Fill out the form below or reach out to us directly.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative -mt-16 z-10 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((info, idx) => (
              <div
                key={info.label}
                className={`bg-white rounded-2xl p-6 shadow-xl shadow-primary/5 border border-cream-dark/30 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mb-4`}>
                  <info.icon className="w-5 h-5 text-primary-dark" />
                </div>
                <p className="text-xs font-semibold text-text-light uppercase tracking-wider mb-1">{info.label}</p>
                <p className="text-text font-medium text-sm">{info.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Map */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <h2 className="heading text-2xl font-bold text-text mb-6">Find Us</h2>
              <div className="section-divider mb-8" />
              <div className="rounded-2xl overflow-hidden shadow-lg shadow-primary/5 border border-cream-dark/30 h-80 lg:h-[calc(100%-80px)]">
                <iframe
                  title="Salon Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.182838481186!2d-73.98561968459375!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1649262587845!5m2!1sen!2sus"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <div className="bg-gradient-to-b from-cream/30 to-white rounded-3xl p-8 md:p-10 border border-cream-dark/30 shadow-sm">
                <h2 className="heading text-2xl font-bold text-text mb-2">Book an Appointment</h2>
                <p className="text-text-light text-sm mb-8">Fill in the details and we'll get back to you shortly.</p>
                <div className="section-divider mb-8" />

                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-in">
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="heading text-2xl font-semibold text-text mb-3 animate-fade-in-up delay-100">Thank You!</h3>
                    <p className="text-text-light animate-fade-in-up delay-200">
                      Your appointment request has been submitted. We'll contact you soon to confirm.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false)
                        setForm({ name: '', phone: '', email: '', service: '', date: '', message: '' })
                      }}
                      className="mt-8 inline-flex items-center gap-2 text-primary-dark font-semibold cursor-pointer bg-transparent border-0 hover:gap-3 transition-all animate-fade-in-up delay-300"
                    >
                      Book Another Appointment <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                          Full Name <span className="text-primary-dark">*</span>
                        </label>
                        <input
                          type="text" id="name" name="name" required
                          value={form.name} onChange={handleChange}
                          className="w-full px-5 py-3.5 rounded-xl border border-cream-dark bg-white text-text input-focus placeholder:text-text-light/50"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-text mb-2">
                          Phone Number <span className="text-primary-dark">*</span>
                        </label>
                        <input
                          type="tel" id="phone" name="phone" required
                          value={form.phone} onChange={handleChange}
                          className="w-full px-5 py-3.5 rounded-xl border border-cream-dark bg-white text-text input-focus placeholder:text-text-light/50"
                          placeholder="Your phone number"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                        Email Address
                      </label>
                      <input
                        type="email" id="email" name="email"
                        value={form.email} onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-xl border border-cream-dark bg-white text-text input-focus placeholder:text-text-light/50"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-text mb-2">
                          Service Interested In <span className="text-primary-dark">*</span>
                        </label>
                        <select
                          id="service" name="service" required
                          value={form.service} onChange={handleChange}
                          className="w-full px-5 py-3.5 rounded-xl border border-cream-dark bg-white text-text input-focus appearance-none"
                        >
                          <option value="">Select a service</option>
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="date" className="block text-sm font-medium text-text mb-2">
                          Preferred Date <span className="text-primary-dark">*</span>
                        </label>
                        <input
                          type="date" id="date" name="date" required
                          value={form.date} onChange={handleChange}
                          className="w-full px-5 py-3.5 rounded-xl border border-cream-dark bg-white text-text input-focus"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                        Message
                      </label>
                      <textarea
                        id="message" name="message" rows={4}
                        value={form.message} onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-xl border border-cream-dark bg-white text-text input-focus resize-none placeholder:text-text-light/50"
                        placeholder="Any special requests or notes..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-primary-dark to-accent text-white py-4 rounded-full text-base font-semibold cursor-pointer hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 border-0"
                    >
                      <Send className="w-4 h-4" /> Book Appointment
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
