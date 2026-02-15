import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Floating Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 glass px-8 py-4 rounded-full shadow-float">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary-500 group-hover:ring-secondary-500 transition-all">
              <Image 
                src="/image.png" 
                alt="OurFarm" 
                fill
                className="object-cover"
              />
            </div>
            <span className="font-display text-xl font-bold gradient-text">OurFarm</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link href="/products" className="font-semibold text-gray-700 hover:text-primary-600 transition">
              Shop
            </Link>
            <Link href="/categories" className="font-semibold text-gray-700 hover:text-primary-600 transition">
              Categories
            </Link>
            <Link href="/about" className="font-semibold text-gray-700 hover:text-primary-600 transition">
              About
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              href="/cart" 
              className="relative p-3 hover:bg-primary-50 rounded-full transition"
            >
              <span className="text-2xl">🛒</span>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <Link 
              href="/login" 
              className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-6 py-2 rounded-full font-bold hover:shadow-glow transition-all"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Asymmetric Bold Design */}
      <section className="relative min-h-screen flex items-center section-padding">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Bold Text */}
            <div className="space-y-8">
              <div className="inline-block">
                <div className="glass px-6 py-3 rounded-full">
                  <span className="text-sm font-bold text-primary-600">🌾 Nigeria's #1 Agri-Marketplace</span>
                </div>
              </div>
              
              <h1 className="text-display-1 md:text-display-1 font-display leading-none">
                <span className="block text-gray-900">Farm</span>
                <span className="block gradient-text">Smarter</span>
                <span className="block text-gray-900">Grow</span>
                <span className="block gradient-text">Bigger</span>
              </h1>
              
              <p className="text-2xl text-gray-600 leading-relaxed max-w-xl">
                Premium agricultural products, machinery & inputs delivered to your farm. 
                <span className="font-bold text-primary-600"> Verified sellers. Secure payments. Guaranteed quality.</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products" className="btn-primary text-center">
                  Explore Products →
                </Link>
                <Link href="/sell" className="btn-secondary text-center">
                  Start Selling 🚀
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold gradient-text">5K+</div>
                  <div className="text-sm text-gray-600 mt-1">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold gradient-text">2K+</div>
                  <div className="text-sm text-gray-600 mt-1">Farmers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold gradient-text">500+</div>
                  <div className="text-sm text-gray-600 mt-1">Sellers</div>
                </div>
              </div>
            </div>

            {/* Right: 3D Card Stack */}
            <div className="relative h-[600px] hidden lg:block">
              <div className="absolute top-0 right-0 w-80 h-96 glass rounded-3xl p-8 rotate-6 hover:rotate-0 transition-all duration-500 card-hover">
                <div className="w-full h-full bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4 animate-float">🌱</div>
                    <div className="text-2xl font-bold">Premium Seeds</div>
                    <div className="text-sm opacity-80 mt-2">High-yield varieties</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute top-32 right-32 w-80 h-96 glass rounded-3xl p-8 -rotate-6 hover:rotate-0 transition-all duration-500 card-hover" style={{ animationDelay: '0.2s' }}>
                <div className="w-full h-full bg-gradient-to-br from-secondary-500 to-accent-500 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-gray-900">
                    <div className="text-6xl mb-4 animate-float">🚜</div>
                    <div className="text-2xl font-bold">Farm Equipment</div>
                    <div className="text-sm opacity-80 mt-2">Modern machinery</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute top-64 right-16 w-80 h-96 glass rounded-3xl p-8 rotate-3 hover:rotate-0 transition-all duration-500 card-hover" style={{ animationDelay: '0.4s' }}>
                <div className="w-full h-full bg-gradient-to-br from-sky-500 to-sky-600 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4 animate-float">🧪</div>
                    <div className="text-2xl font-bold">Fertilizers</div>
                    <div className="text-sm opacity-80 mt-2">Boost your yield</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Bento Grid Style */}
      <section className="section-padding bg-gradient-to-b from-transparent to-primary-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-display-3 font-display mb-4">
              <span className="gradient-text">Shop by Category</span>
            </h2>
            <p className="text-xl text-gray-600">Everything your farm needs, in one place</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Seeds & Seedlings', icon: '🌱', color: 'from-primary-500 to-primary-600', items: '1,200+' },
              { name: 'Farm Equipment', icon: '🚜', color: 'from-secondary-500 to-accent-500', items: '450+' },
              { name: 'Fertilizers', icon: '🧪', color: 'from-sky-500 to-sky-600', items: '800+' },
              { name: 'Livestock', icon: '🐄', color: 'from-earth-500 to-earth-600', items: '300+' },
              { name: 'Pesticides', icon: '🦟', color: 'from-accent-500 to-accent-600', items: '600+' },
              { name: 'Irrigation', icon: '💧', color: 'from-primary-600 to-sky-500', items: '350+' },
            ].map((category, index) => (
              <Link
                key={category.name}
                href={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="group relative overflow-hidden rounded-3xl p-8 glass card-hover"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                <div className="relative z-10">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{category.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-600 font-semibold">{category.items} products</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-primary-600 font-bold">
                    Browse <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features - Split Design */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-display-3 font-display">
                Why <span className="gradient-text">OurFarm</span> is Different
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    icon: '🔒',
                    title: '96-Hour Escrow Protection',
                    desc: 'Your money stays safe until you confirm delivery. Full refund guarantee.',
                  },
                  {
                    icon: '✓',
                    title: 'Verified Sellers Only',
                    desc: 'Every seller is vetted and rated by real farmers like you.',
                  },
                  {
                    icon: '🚚',
                    title: 'Track Every Order',
                    desc: 'Real-time updates via SMS, email, and push notifications.',
                  },
                  {
                    icon: '💰',
                    title: 'Best Prices Guaranteed',
                    desc: 'Compare prices from multiple sellers. Save up to 40%.',
                  },
                ].map((feature) => (
                  <div key={feature.title} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-gray-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass rounded-4xl p-12 shadow-float-lg">
                <div className="text-center space-y-6">
                  <div className="text-7xl animate-float">🎯</div>
                  <h3 className="text-3xl font-bold">Join 2,000+ Farmers</h3>
                  <p className="text-gray-600 text-lg">Growing their business with OurFarm</p>
                  <Link href="/register" className="btn-primary inline-block">
                    Get Started Free →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Minimal & Bold */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <Image src="/image.png" alt="OurFarm" width={40} height={40} />
                </div>
                <span className="font-display text-2xl font-bold">OurFarm</span>
              </div>
              <p className="text-gray-400">Nigeria's most trusted agricultural marketplace</p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Shop</h4>
              <div className="space-y-2">
                <Link href="/products" className="block text-gray-400 hover:text-white transition">All Products</Link>
                <Link href="/categories" className="block text-gray-400 hover:text-white transition">Categories</Link>
                <Link href="/deals" className="block text-gray-400 hover:text-white transition">Hot Deals</Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Sell</h4>
              <div className="space-y-2">
                <Link href="/sell" className="block text-gray-400 hover:text-white transition">Start Selling</Link>
                <Link href="/seller-guide" className="block text-gray-400 hover:text-white transition">Seller Guide</Link>
                <Link href="/pricing" className="block text-gray-400 hover:text-white transition">Pricing</Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Support</h4>
              <div className="space-y-2">
                <Link href="/help" className="block text-gray-400 hover:text-white transition">Help Center</Link>
                <Link href="/contact" className="block text-gray-400 hover:text-white transition">Contact Us</Link>
                <Link href="/faq" className="block text-gray-400 hover:text-white transition">FAQ</Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">&copy; 2026 OurFarm. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition">Privacy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition">Terms</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav - Floating */}
      <nav className="md:hidden fixed bottom-6 left-4 right-4 z-50 glass rounded-full shadow-float-lg">
        <div className="grid grid-cols-5 py-3">
          {[
            { icon: '🏠', label: 'Home', href: '/' },
            { icon: '🔍', label: 'Search', href: '/search' },
            { icon: '🛒', label: 'Cart', href: '/cart' },
            { icon: '❤️', label: 'Saved', href: '/wishlist' },
            { icon: '👤', label: 'Account', href: '/account' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-primary-600 transition"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-semibold">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
