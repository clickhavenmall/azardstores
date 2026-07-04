import Link from 'next/link'
import { Cpu, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import BrandsMarquee from './BrandsMarquee'

export default function Footer() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '254140122685'
  const email = process.env.NEXT_PUBLIC_STORE_EMAIL || 'karanieyan9@gmail.com'

  return (
    <footer style={{ background: 'var(--navy)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div style={{ background: 'var(--teal-primary)' }} className="w-8 h-8 rounded-lg flex items-center justify-center">
                <Cpu size={16} color="white" />
              </div>
              <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.2rem', color: 'white' }}>
                Azard<span style={{ color: 'var(--teal-primary)' }}>stores</span>
              </span>
            </Link>
            <p style={{ color: '#B8C4D6', fontSize: '0.9rem', lineHeight: '1.6', maxWidth: '280px' }}>
              Premium electronics at the best prices. TVs, Laptops, Phones, and Accessories — all genuine, all quality.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ background: 'var(--teal-primary)' }}
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <MessageCircle size={16} color="white" />
              </a>
              <a
                href={`mailto:${email}`}
                style={{ background: 'var(--navy-card)', border: '1px solid #1E3A5C' }}
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <Mail size={16} color="#B8C4D6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'Space Grotesk', fontWeight: 600, color: 'white', marginBottom: '1rem', fontSize: '0.9rem' }}>
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/products', label: 'Products' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map(link => (
                <Link key={link.href} href={link.href} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{ fontFamily: 'Space Grotesk', fontWeight: 600, color: 'white', marginBottom: '1rem', fontSize: '0.9rem' }}>
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MessageCircle size={14} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" style={{ color: '#B8C4D6', fontSize: '0.875rem' }}>
                  0140122685
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={14} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <a href={`mailto:${email}`} style={{ color: '#B8C4D6', fontSize: '0.875rem' }}>
                  {email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ color: '#B8C4D6', fontSize: '0.875rem' }}>Nairobi, Kenya</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock size={14} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ color: '#B8C4D6', fontSize: '0.875rem' }}>Mon–Sat, 8am–8pm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid #1E3A5C', marginTop: '3rem', paddingTop: '1.5rem' }} className="flex flex-col md:flex-row justify-between items-center gap-2">
          <p style={{ color: '#5B6B82', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} Azardstores. All rights reserved.
          </p>
          <p style={{ color: '#5B6B82', fontSize: '0.8rem' }}>
            Premium Electronics Store
          </p>
        </div>
      </div>

      {/* Brands strip near footer */}
      <BrandsMarquee variant="dark" />
    </footer>
  )
}

