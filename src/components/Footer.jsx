import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

// Social icons as inline SVGs since lucide-react v0.5+ renamed these
const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);

const footerLinks = {
  Collections: [
    { label: 'Women', path: '/collections/women' },
    { label: 'Men', path: '/collections/men' },
    { label: 'Kids', path: '/collections/kids' },
    { label: 'Festival Wear', path: '/collections/festival' },
    { label: 'Wedding', path: '/collections/wedding' },
  ],
  Explore: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Fabrics', path: '/about#fabrics' },
    { label: 'Designer Story', path: '/about#story' },
    { label: 'Contact', path: '/contact' },
  ],
  Info: [
    { label: 'Privacy Policy', path: '#' },
    { label: 'Terms of Service', path: '#' },
    { label: 'Shipping Info', path: '#' },
    { label: 'Care Guide', path: '#' },
  ],
};

const socials = [
  { icon: InstagramIcon, label: 'Instagram', href: '#' },
  { icon: FacebookIcon, label: 'Facebook', href: '#' },
  { icon: YoutubeIcon, label: 'YouTube', href: '#' },
  { icon: TwitterIcon, label: 'Twitter', href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0A0806 0%, #050302 100%)',
        borderTop: '1px solid rgba(198,168,75,0.1)',
      }}
    >
      {/* Ambient glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,75,0.4), transparent)', filter: 'blur(4px)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-20">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="block mb-6">
              <span
                className="font-display text-3xl font-bold tracking-widest"
                style={{
                  background: 'linear-gradient(135deg, #c6a84b 0%, #f5e07b 50%, #8b6914 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                ZARI ELARA
              </span>
            </Link>
            <p className="text-sm font-body text-cream/40 leading-relaxed mb-6 max-w-xs">
              Where tradition meets timeless fashion. Curating India's finest handcrafted garments for generations of celebrations.
            </p>

            {/* Socials */}
            <div className="flex gap-4">
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300"
                  style={{
                    border: '1px solid rgba(198,168,75,0.2)',
                    color: 'rgba(245,240,232,0.4)',
                  }}
                  whileHover={{
                    borderColor: 'rgba(198,168,75,0.6)',
                    color: '#c6a84b',
                    boxShadow: '0 0 15px rgba(198,168,75,0.2)',
                  }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-[10px] font-body tracking-[0.25em] uppercase text-gold-500/80 mb-5">
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm font-body text-cream/40 hover:text-gold-400 transition-colors duration-200 tracking-wide"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div
          className="p-8 mb-16 relative overflow-hidden"
          style={{
            background: 'rgba(198,168,75,0.03)',
            border: '1px solid rgba(198,168,75,0.1)',
          }}
        >
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(198,168,75,0.03) 0%, transparent 70%)' }}
          />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl tracking-widest gold-text mb-1">
                Join the Inner Circle
              </h3>
              <p className="text-xs font-body text-cream/40 tracking-wide">
                Be the first to know about new collections, exclusive offers, and festival specials.
              </p>
            </div>
            {subscribed ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-sm font-body text-gold-400 tracking-wider"
              >
                ✦ Welcome to the inner circle
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-3 w-full md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 md:w-64 px-4 py-2.5 text-sm font-body tracking-wide bg-transparent text-cream/70 placeholder-cream/20 outline-none"
                  style={{ border: '1px solid rgba(198,168,75,0.2)' }}
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 flex items-center gap-2 text-xs font-body tracking-widest uppercase"
                  style={{
                    background: 'linear-gradient(135deg, #c6a84b, #f5e07b)',
                    color: '#0A0806',
                  }}
                >
                  <Send size={13} />
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-6 mb-8">
          <div className="h-px flex-1" style={{ background: 'rgba(198,168,75,0.1)' }} />
          <span className="text-gold-600/40 text-sm">✦</span>
          <div className="h-px flex-1" style={{ background: 'rgba(198,168,75,0.1)' }} />
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-body text-cream/25 tracking-widest">
            © 2024 Zari Elara. All rights reserved. Crafted with ♥ in India.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[11px] font-body text-cream/25 tracking-widest">
              Handwoven · Heritage · Haute Couture
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
