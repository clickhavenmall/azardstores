import Link from 'next/link'
import { MessageCircle, Tv, Laptop, Smartphone, Shield, Truck, Star, ChevronRight, Headphones } from 'lucide-react'
import { getFeaturedProducts } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

export const revalidate = 60

async function getHomeData() {
  try {
    const featured = await getFeaturedProducts()
    return { featured }
  } catch {
    return { featured: [] }
  }
}

export default async function HomePage() {
  const { featured } = await getHomeData()
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '254140122685'

  const categories = [
    { icon: <Smartphone size={26} />, label: 'Phones', href: '/products?category=Phones' },
    { icon: <Laptop size={26} />, label: 'Laptops', href: '/products?category=Laptops' },
    { icon: <Tv size={26} />, label: 'TVs', href: '/products?category=TVs' },
    { icon: <Headphones size={26} />, label: 'Accessories', href: '/products?category=Accessories' },
  ]

  const features = [
    { icon: <Shield size={20} />, title: 'Genuine Products', desc: '100% authentic electronics, no counterfeits.' },
    { icon: <Truck size={20} />, title: 'Fast Delivery', desc: 'Quick delivery within Nairobi and beyond.' },
    { icon: <Star size={20} />, title: 'Best Prices', desc: "Competitive prices you won't find elsewhere." },
    { icon: <MessageCircle size={20} />, title: 'Easy Ordering', desc: 'Order instantly via WhatsApp or Email.' },
  ]

  return (
    <>
      {/* Hero — Navy */}
      <section style={{
        position: 'relative',
        background: 'linear-gradient(135deg, var(--navy) 0%, #0F2D4A 50%, #0A1A2F 100%)',
        minHeight: '78vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}>
        {/* Decorative glow */}
        <div style={{
          position: 'absolute', top: '-10%', right: '-5%', width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(13,180,185,0.25) 0%, transparent 70%)',
          borderRadius: '50%', filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-15%', left: '-10%', width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(13,180,185,0.15) 0%, transparent 70%)',
          borderRadius: '50%', filter: 'blur(40px)',
        }} />

        <div style={{ position: 'relative', zIndex: 2 }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl">
            <div style={{ background: 'rgba(13,180,185,0.12)', border: '1px solid rgba(13,180,185,0.3)', color: 'var(--teal-light)', fontSize: '0.8rem', fontWeight: 600 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 uppercase tracking-widest">
              <span style={{ width: 6, height: 6, background: 'var(--teal-primary)', borderRadius: '50%', display: 'inline-block' }} />
              Premium Electronics Store
            </div>
            <h1 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.1, color: 'white' }}>
              The Best Tech,<br />
              <span style={{ color: 'var(--teal-primary)' }}>At the Best Price.</span>
            </h1>
            <p style={{ color: '#B8C4D6', fontSize: '1.1rem', lineHeight: '1.7', marginTop: '1.5rem', maxWidth: '520px' }}>
              Shop TVs, Laptops, Phones and Accessories at Azardstores. Genuine products, fast delivery, and ordering made simple via WhatsApp.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href="/products" className="btn-primary px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
                Browse Products <ChevronRight size={16} />
              </Link>
              <a
                href={`https://wa.me/${whatsapp}?text=Hi! I'd like to know more about your products.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
              >
                <MessageCircle size={16} /> Chat with Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories — Light */}
      <section style={{ background: 'var(--bg-light)' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.75rem', color: 'var(--text-dark)', marginBottom: '2rem' }}>
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(cat => (
              <Link key={cat.label} href={cat.href} className="category-card flex flex-col items-center gap-3 p-6 rounded-xl">
                <div style={{ color: 'var(--teal-primary)' }}>{cat.icon}</div>
                <span style={{ fontFamily: 'Space Grotesk', fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.95rem' }}>
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products — White */}
      {featured.length > 0 && (
        <section className="py-16" style={{ background: '#fff' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.75rem', color: 'var(--text-dark)' }}>
                Featured Products
              </h2>
              <Link href="/products" style={{ color: 'var(--teal-primary)', fontSize: '0.9rem', fontWeight: 500 }} className="flex items-center gap-1 hover:underline">
                View all <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Us — Light */}
      <section style={{ background: 'var(--bg-light)' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.75rem', color: 'var(--text-dark)', marginBottom: '2.5rem', textAlign: 'center' }}>
            Why Choose Azardstores?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(f => (
              <div key={f.title} className="contact-card p-6 rounded-xl">
                <div style={{ color: 'var(--teal-primary)', marginBottom: '0.75rem' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '0.5rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: '1.5' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner — Teal */}
      <section style={{ background: 'var(--teal-primary)' }} className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '2rem', color: 'white', marginBottom: '0.75rem' }}>
            Ready to Order?
          </h2>
          <p style={{ color: '#ffffffcc', fontSize: '1rem', marginBottom: '1.5rem' }}>
            Reach us on WhatsApp — we respond fast.
          </p>
          <a
            href={`https://wa.me/${whatsapp}?text=Hi! I'd like to place an order.`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: 'white', color: 'var(--teal-dark)', fontWeight: 700 }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-base hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={18} /> Order via WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}

