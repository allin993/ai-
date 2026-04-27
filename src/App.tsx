import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  BarChart3, 
  Brain, 
  Target, 
  Globe, 
  Cpu, 
  Rocket, 
  Menu, 
  X,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F5F5] font-sans selection:bg-[#FF3E00] selection:text-white flex border-soft">
      {/* Sidebar - Asymmetric Element */}
      <aside className="hidden lg:flex w-20 flex-col justify-between items-center py-12 border-r border-soft bg-[#121212] flex-shrink-0">
        <div className="text-[10px] font-black tracking-[0.5em] vertical-text opacity-30">EDITION 2024</div>
        <div className="flex flex-col gap-8">
          <div className="w-2 h-2 rounded-full bg-[#FF3E00]"></div>
          <div className="w-2 h-2 rounded-full border border-white opacity-20"></div>
          <div className="w-2 h-2 rounded-full border border-white opacity-20"></div>
        </div>
        <div className="text-xl font-bold font-space tracking-tighter">A.S</div>
      </aside>

      <div className="flex-grow flex flex-col min-w-0">
        {/* TopAppBar */}
        <header 
          className={`fixed top-0 right-0 left-0 lg:left-20 z-50 transition-all duration-500 border-b ${
            isScrolled 
            ? 'bg-black/90 backdrop-blur-md border-soft py-4' 
            : 'bg-transparent border-transparent py-8'
          }`}
        >
          <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-lg font-black tracking-[0.3em] font-space flex items-center gap-4"
            >
              <span className="hidden sm:inline opacity-30 text-[10px] uppercase tracking-[0.4em]">Aether AI</span>
              <span className="sm:hidden">A.AI</span>
            </motion.div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-12 text-[10px] tracking-[0.3em] uppercase font-bold">
              {['Services', 'Technology', 'Portfolio', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-[#FF3E00] transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-6">
              <button 
                className="md:hidden text-white p-2 hover:bg-white/5 border-soft rounded-sm transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="hidden md:block btn-accent"
              >
                Get Started
              </motion.button>
            </div>
          </div>
        </header>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="fixed inset-0 z-40 md:hidden bg-[#0D0D0D] pt-32 px-12 border-l border-soft ml-12"
            >
              <nav className="flex flex-col gap-8 text-sm tracking-[0.5em] uppercase font-black">
                {['Services', 'Technology', 'Portfolio', 'Contact'].map((item) => (
                  <a 
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-[#FF3E00]"
                  >
                    {item}
                  </a>
                ))}
                <div className="pt-12">
                  <button className="w-full btn-accent">
                    Get Started
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="flex-grow pt-32">
          {/* Hero Section */}
          <section className="relative min-h-[85vh] flex items-center px-8 lg:px-24 border-b border-soft overflow-hidden">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative z-10">
                <motion.div 
                  {...fadeIn}
                  className="inline-flex items-center gap-4 mb-8"
                >
                  <span className="w-8 h-px bg-[#FF3E00]"></span>
                  <span className="text-[10px] md:text-xs font-black tracking-[0.4em] uppercase opacity-60">Marketing Intelligence</span>
                </motion.div>

                <div className="relative mb-12">
                  <motion.h1 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-7xl md:text-8xl lg:text-[140px] font-black leading-[0.85] tracking-tighter uppercase mb-[-10px]"
                  >
                    RAW
                  </motion.h1>
                  <motion.h1 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-7xl md:text-8xl lg:text-[140px] font-black leading-[0.85] tracking-tighter uppercase outline-text opacity-30"
                  >
                    POWER
                  </motion.h1>
                  <motion.h2 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-2xl italic serif mt-6 opacity-80"
                  >
                    The Geometry of Precision
                  </motion.h2>
                </div>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-sm md:text-base opacity-50 max-w-md leading-relaxed mb-12"
                >
                  An exploration of data-driven minimalism. Transform raw complexity into exponential growth through our architectural AI skeletal structures.
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="flex gap-8 items-center"
                >
                  <button className="btn-accent">Book a Demo</button>
                  <span className="text-[10px] font-mono opacity-20 uppercase tracking-[0.2em]">Batch: 88-012/C</span>
                </motion.div>
              </div>

              <div className="hidden lg:block relative h-[600px] border-soft overflow-hidden group">
                <img 
                  alt="Industrial Architecture"
                  className="w-full h-full object-cover filter grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-12 left-12 bg-black/80 backdrop-blur-md p-8 border-l-2 border-[#FF3E00]">
                  <p className="text-[10px] font-black tracking-[0.3em] uppercase mb-1">Steel & Logic</p>
                  <p className="text-[9px] opacity-40 uppercase tracking-widest font-mono">Infrastructure V.03</p>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="py-24 border-b border-soft">
            <div className="px-8 lg:px-24 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <span className="text-[10px] tracking-[0.4em] uppercase opacity-40 block mb-2">Core Ecosystem</span>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter serif italic">Engineered Superiority</h2>
              </div>
              <p className="max-w-xs text-[11px] uppercase tracking-widest leading-loose opacity-40 font-bold">
                The three pillars of our industrial marketing intelligence foundation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-soft">
              {[
                {
                  title: 'Predictive Growth',
                  desc: 'Anticipate shifts before they materialize. Historical analysis with 94% forensic accuracy.',
                  code: 'GROWTH-V1'
                },
                {
                  title: 'Content Engine',
                  desc: 'Brand-aligned creative assets at industrial scale. Optimized through logic-gates.',
                  code: 'CREATIVE-X'
                },
                {
                  title: 'Ad Optimization',
                  desc: 'Autonomous bid management across all skeletal structures. Maximizing ROI/Output.',
                  code: 'ROI-FORENSIC'
                }
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="p-12 border-soft border-l-0 first:border-l-0 flex flex-col gap-12 group hover:bg-[#121212] transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono opacity-20 uppercase tracking-widest">{service.code}</span>
                    <span className="text-[#FF3E00] opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={16} /></span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{service.title}</h3>
                    <p className="text-xs opacity-50 leading-relaxed font-medium">{service.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Stats & Logo Slider Mix */}
          <section className="grid grid-cols-1 lg:grid-cols-4 border-b border-soft">
            <div className="lg:col-span-2 p-12 lg:p-24 border-soft lg:border-r flex flex-col justify-center">
              <div className="text-[120px] font-black leading-none tracking-tighter text-[#FF3E00] mb-4">500%</div>
              <span className="text-[10px] tracking-[0.5em] uppercase font-black opacity-30">ROI Delta Recorded</span>
            </div>
            
            <div className="lg:col-span-2 grid grid-rows-2">
              <div className="p-12 border-b border-soft flex items-center gap-12 overflow-hidden relative">
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10"></div>
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10"></div>
                <div className="flex logo-slider gap-24 items-center opacity-30 hover:opacity-100 transition-opacity">
                  {[
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCrO0rgvBf_WDoyexBBIa1YOkaWtTqYn8SuD1ECr-2g_ZQhHXXWG1kDl4awSiQZFv_e_LHMQ3lbip5esrq341gaKPQuRmKJ1S2LTPPGFmBrhq6zdvHt75gUw7kJDfy9lNOudDTWrbiYaJVa6195HjnXwLFl43_Pho7hMtWhCWs5K3DKSLBB7QA64gJ9Mqt-L7er2Ddw97uCxHh64-i6z8EMWQYynSthqFMkBKKZABx2DIvUBpCwaVPAx2vf9VWm42FNCR_2Na7C3BWO",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDDp-dmN_UJrHtBelCnxJJbr7Ry9jyTDgtYc0C-E2XLE5cKco2Pd6SxfR4n9eaUcy1pSQbVjF2MgV_HOm3AuUCB1X7be5f2uHLyhLo5YzqFYqBKF0UvC1ebmOinTodBnmyEmo0aq_FLlCuXSVKNYw9aW9wF9fDL-9yNTFjLmdAUJgnNcdeqJm4WQPmUsvrlKbtjjv1BTE1iSGIm6MkUIURo5S77kF2x5oUeb5KbSYtvRxEJYSy9bx5ZOxtK1Y5eA36j1OGNe9EqBQQH",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuBYYZMrhqVC7URpHTDGwy2lsfs1f-Y74R5YvdW6np8rcEAK8GqPOpMoeDh5C_lOQ_4A0jbUdZ3nH2-ipprssJFcxMRn0uG66TBGSjhcDDzxNP1JkfY7ugBTPpCo44e3IzJTQ6VKHXXiasn2XFp6i76Okc1yXxeohzEGRDTH99cnPbcMSa5u0UEqpFJdcp1FO0w-FMnw63XbsENps_nIS49mwX1vEJlHHpS8Kd9lA3KfB_5ujq7L_uE9KNHWX5meYw9sod4dCQ51W8LN",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDIaSZVJjw0v7vF4bqQZrlsKl_yPfPxsf6RrPBz-X25bJ3rp9tHUJ9sUuLYAHuQGC_SRu5o47MEoH7ECjbUcmi42sQExXP0MN-IwjORUmNJwtn2Jq9YilJjcFF8dwd3nRBSwzRVtkZBW1sraRr2OJ4dNkwGtYCAh0baiP8pra4BhR39LMmL404Cp3eM_9CiOYpV58FKuNevKvAU9pcDHu-XPIfk_ly_KGrU9ilTjjhGFL8NXZWcvkdbQqDmD9MJQUUAWdeVWMAYatXZ",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCF2ylk7vmkz564VMF6JBn-NKWoVHBexqDzvog940iGWChyxGvTkiQfUIaL2yKnDPbdrKVEKY5RqD49ghnHMCi1-Blu3fwg8zNDq6M_icO2Y-H8eCc_8nQ5vHQbF7Jpg_7x7hMNZHEBA2Jg0z7X_UczJOIbWV5G7tR8K2yP8lIbBrISNec0y1gtcVxEkDCwQq89Sn_kPPrzJDt0VYLE5zd52nPZyPKoYMJrOZevz9fEWzcJvvXVM7RrtawCz42aps16rjH5Mp3-XOos"
                  ].map((url, n) => (
                    <img 
                      key={n}
                      alt="Partner logo" 
                      className="h-5 md:h-6 w-auto brightness-0 invert flex-shrink-0"
                      src={url} 
                      referrerPolicy="no-referrer"
                    />
                  ))}
                  {/* Clone */}
                  {[
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCrO0rgvBf_WDoyexBBIa1YOkaWtTqYn8SuD1ECr-2g_ZQhHXXWG1kDl4awSiQZFv_e_LHMQ3lbip5esrq341gaKPQuRmKJ1S2LTPPGFmBrhq6zdvHt75gUw7kJDfy9lNOudDTWrbiYaJVa6195HjnXwLFl43_Pho7hMtWhCWs5K3DKSLBB7QA64gJ9Mqt-L7er2Ddw97uCxHh64-i6z8EMWQYynSthqFMkBKKZABx2DIvUBpCwaVPAx2vf9VWm42FNCR_2Na7C3BWO",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDDp-dmN_UJrHtBelCnxJJbr7Ry9jyTDgtYc0C-E2XLE5cKco2Pd6SxfR4n9eaUcy1pSQbVjF2MgV_HOm3AuUCB1X7be5f2uHLyhLo5YzqFYqBKF0UvC1ebmOinTodBnmyEmo0aq_FLlCuXSVKNYw9aW9wF9fDL-9yNTFjLmdAUJgnNcdeqJm4WQPmUsvrlKbtjjv1BTE1iSGIm6MkUIURo5S77kF2x5oUeb5KbSYtvRxEJYSy9bx5ZOxtK1Y5eA36j1OGNe9EqBQQH",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuBYYZMrhqVC7URpHTDGwy2lsfs1f-Y74R5YvdW6np8rcEAK8GqPOpMoeDh5C_lOQ_4A0jbUdZ3nH2-ipprssJFcxMRn0uG66TBGSjhcDDzxNP1JkfY7ugBTPpCo44e3IzJTQ6VKHXXiasn2XFp6i76Okc1yXxeohzEGRDTH99cnPbcMSa5u0UEqpFJdcp1FO0w-FMnw63XbsENps_nIS49mwX1vEJlHHpS8Kd9lA3KfB_5ujq7L_uE9KNHWX5meYw9sod4dCQ51W8LN",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDIaSZVJjw0v7vF4bqQZrlsKl_yPfPxsf6RrPBz-X25bJ3rp9tHUJ9sUuLYAHuQGC_SRu5o47MEoH7ECjbUcmi42sQExXP0MN-IwjORUmNJwtn2Jq9YilJjcFF8dwd3nRBSwzRVtkZBW1sraRr2OJ4dNkwGtYCAh0baiP8pra4BhR39LMmL404Cp3eM_9CiOYpV58FKuNevKvAU9pcDHu-XPIfk_ly_KGrU9ilTjjhGFL8NXZWcvkdbQqDmD9MJQUUAWdeVWMAYatXZ",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCF2ylk7vmkz564VMF6JBn-NKWoVHBexqDzvog940iGWChyxGvTkiQfUIaL2yKnDPbdrKVEKY5RqD49ghnHMCi1-Blu3fwg8zNDq6M_icO2Y-H8eCc_8nQ5vHQbF7Jpg_7x7hMNZHEBA2Jg0z7X_UczJOIbWV5G7tR8K2yP8lIbBrISNec0y1gtcVxEkDCwQq89Sn_kPPrzJDt0VYLE5zd52nPZyPKoYMJrOZevz9fEWzcJvvXVM7RrtawCz42aps16rjH5Mp3-XOos"
                  ].map((url, n) => (
                    <img 
                      key={`c-${n}`}
                      alt="Partner logo" 
                      className="h-5 md:h-6 w-auto brightness-0 invert flex-shrink-0"
                      src={url} 
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
              </div>
              <div className="p-12 flex flex-col justify-center gap-2">
                <span className="text-[10px] opacity-40 uppercase tracking-widest serif italic">Analysis Threshold</span>
                <span className="text-4xl font-black tracking-tighter uppercase">10M+ Data Points</span>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-24 md:py-48 px-8 lg:px-24 text-center border-b border-soft flex flex-col items-center">
            <div className="w-12 h-px bg-[#FF3E00] mb-12"></div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 serif italic">Initiate Partnership</h2>
            <p className="max-w-md text-sm opacity-40 leading-relaxed mb-16 uppercase tracking-widest text-center mx-auto">
              Cease speculation. Access architectural certainty. Join the foundation of next-gen intelligence.
            </p>
            <button className="bg-[#FF3E00] text-white px-16 py-6 text-[12px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all shadow-[0_15px_40px_rgba(255,62,0,0.2)]">
              PURCHASE ACCESS
            </button>
          </section>
        </main>

        {/* Footer */}
        <footer className="w-full grid grid-cols-1 md:grid-cols-4 border-t border-soft bg-[#121212]">
          <div className="p-8 border-soft md:border-r flex flex-col justify-between h-48">
            <span className="text-lg font-black tracking-tighter">A.S</span>
            <span className="text-[9px] opacity-20 uppercase tracking-widest serif italic">Copyright 2024</span>
          </div>
          <div className="p-8 border-soft md:border-r">
            <span className="text-[10px] opacity-30 uppercase tracking-widest block mb-6">Archive</span>
            <div className="flex flex-col gap-2 text-[11px] font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-[#FF3E00]">Privacy</a>
              <a href="#" className="hover:text-[#FF3E00]">Terms</a>
            </div>
          </div>
          <div className="p-8 border-soft md:border-r">
            <span className="text-[10px] opacity-30 uppercase tracking-widest block mb-6">Skeletal</span>
            <div className="flex flex-col gap-2 text-[11px] font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-[#FF3E00]">Technology</a>
              <a href="#" className="hover:text-[#FF3E00]">Archive</a>
            </div>
          </div>
          <div className="p-8 bg-accent text-white flex flex-col justify-center items-center gap-6">
            <div className="flex gap-8 text-[11px] font-black uppercase tracking-widest">
              <a href="#">IG</a>
              <a href="#">TW</a>
              <a href="#">FB</a>
            </div>
            <div className="vertical-text text-[9px] font-mono opacity-40 tracking-[0.2em]">ISO 400 | f/2.8 | 1/500s</div>
          </div>
        </footer>
      </div>
    </div>
  );
}

