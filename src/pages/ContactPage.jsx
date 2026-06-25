import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, label: 'Boutique Address', value: '12, Silk Lane, Zaveri Bazaar, Mumbai 400004, India' },
  { icon: Phone, label: 'Phone', value: '+91 22 2345 6789' },
  { icon: Mail, label: 'Email', value: 'atelier@zarielara.com' },
  { icon: Clock, label: 'Hours', value: 'Mon–Sat: 10am–8pm · Sun: 11am–6pm' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
      style={{ background: '#0A0806' }}
    >
      {/* Hero */}
      <div className="relative pt-20 overflow-hidden" style={{ height: 320 }}>
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, #1a0f02 0%, #0A0806 100%)' }}
        />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-600/70 mb-3">Get in Touch</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold tracking-widest gold-text mb-3">Contact Us</h1>
            <p className="font-serif text-lg italic text-cream/50">We'd love to hear from you</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-3xl tracking-widest gold-text mb-4">Visit Our Atelier</h2>
            <p className="text-sm font-body text-cream/45 leading-relaxed mb-8 tracking-wide">
              Step into our flagship boutique and experience the full grandeur of Zari Elara. Our style consultants are here to guide you to your perfect outfit.
            </p>

            <div className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ border: '1px solid rgba(198,168,75,0.2)' }}
                  >
                    <item.icon size={16} style={{ color: '#c6a84b' }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-body tracking-widest uppercase text-gold-600/50 mb-0.5">{item.label}</p>
                    <p className="text-sm font-body text-cream/60 leading-relaxed">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div
              className="p-6"
              style={{ background: 'rgba(198,168,75,0.03)', border: '1px solid rgba(198,168,75,0.1)' }}
            >
              <p className="text-xs font-body tracking-widest uppercase text-gold-600/50 mb-3">WhatsApp Consultation</p>
              <p className="text-sm font-body text-cream/50 mb-4 tracking-wide">
                Chat with our style consultants directly for personalized recommendations and custom orders.
              </p>
              <button
                className="flex items-center gap-2 px-5 py-2.5 text-xs font-body tracking-widest uppercase transition-all"
                style={{
                  background: 'rgba(37,211,102,0.1)',
                  border: '1px solid rgba(37,211,102,0.3)',
                  color: '#25d366',
                }}
              >
                <MessageCircle size={14} />
                Chat on WhatsApp
              </button>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {sent ? (
              <motion.div
                className="h-full flex flex-col items-center justify-center text-center py-16"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-5xl mb-6">✉️</div>
                <h3 className="font-display text-2xl tracking-widest gold-text mb-3">Message Received</h3>
                <p className="text-sm font-body text-cream/40 tracking-wide max-w-xs">
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] font-body tracking-widest uppercase text-gold-600/50 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Priya Sharma"
                    className="w-full px-4 py-3 text-sm font-body tracking-wide bg-transparent text-cream/70 placeholder-cream/15 outline-none"
                    style={{ border: '1px solid rgba(198,168,75,0.15)', transition: 'border-color 0.3s' }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.45)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.15)'}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-body tracking-widest uppercase text-gold-600/50 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="priya@email.com"
                    className="w-full px-4 py-3 text-sm font-body tracking-wide bg-transparent text-cream/70 placeholder-cream/15 outline-none"
                    style={{ border: '1px solid rgba(198,168,75,0.15)', transition: 'border-color 0.3s' }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.45)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.15)'}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-body tracking-widest uppercase text-gold-600/50 mb-2">
                    Subject
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 text-sm font-body tracking-wide bg-[#0A0806] text-cream/60 outline-none cursor-pointer"
                    style={{ border: '1px solid rgba(198,168,75,0.15)' }}
                  >
                    <option value="">Select subject...</option>
                    <option>Bridal Consultation</option>
                    <option>Custom Order</option>
                    <option>Family Set Enquiry</option>
                    <option>Festival Collection</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-body tracking-widest uppercase text-gold-600/50 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your occasion, style preferences, or any special requirements..."
                    className="w-full px-4 py-3 text-sm font-body tracking-wide bg-transparent text-cream/70 placeholder-cream/15 outline-none resize-none"
                    style={{ border: '1px solid rgba(198,168,75,0.15)', transition: 'border-color 0.3s' }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.45)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(198,168,75,0.15)'}
                  />
                </div>
                <motion.button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 py-4 text-xs font-body tracking-widest uppercase"
                  style={{
                    background: 'linear-gradient(135deg, #c6a84b 0%, #f5e07b 50%, #8b6914 100%)',
                    color: '#0A0806',
                  }}
                  whileHover={{ boxShadow: '0 10px 40px rgba(198,168,75,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send size={14} />
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
