'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Trophy, Users, ArrowLeftRight, Crown, Star, Shield,
  ChevronDown, Download, Zap, Globe, TrendingUp,
  Gamepad2, MessageCircle, Target, Flame, Heart,
  ShoppingCart, BarChart3, Clock, Award, Swords,
  Sparkles, CircleDot, Play, Smartphone, Monitor,
  Wifi, Settings, Coins
} from 'lucide-react'

/* ─── Reusable Components ─── */

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">{title}</h2>
      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4a843] to-transparent mx-auto mt-6" />
    </motion.div>
  )
}

function FeatureCard({ icon, title, desc, delay }: { icon: React.ReactNode; title: string; desc: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
           className="feature-card group relative bg-gradient-to-br from-[#0d2e15]/80 to-[#071a0a]/80 backdrop-blur-xl border border-[#d4a843]/20 rounded-2xl p-6 md:p-8 hover:border-[#d4a843]/60"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#d4a843]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#d4a843] to-[#b8860b] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  )
}

function StatCounter({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [inView, value])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold gold-shimmer">
        {count.toLocaleString()}{suffix}
      </div>
      <p className="text-gray-400 mt-2 text-sm md:text-base">{label}</p>
    </div>
  )
}

function SuggestionCard({ icon, title, desc, tag }: { icon: React.ReactNode; title: string; desc: string; tag: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex gap-4 md:gap-6 items-start bg-gradient-to-r from-[#0d2e15]/60 to-transparent border-r-2 border-[#d4a843]/40 pr-6 py-5 rounded-l-xl hover:bg-[#0d2e15]/80 transition-colors duration-300"
    >
      <div className="w-12 h-12 min-w-[48px] rounded-lg bg-gradient-to-br from-[#d4a843] to-[#b8860b] flex items-center justify-center text-black">
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <h4 className="text-lg font-bold text-white">{title}</h4>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#d4a843]/20 text-[#d4a843] border border-[#d4a843]/30">{tag}</span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  )
}

/* ─── Main Page ─── */

export default function Home() {
  const [scrollY, setScrollY] = useState(0)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div dir="rtl" className="min-h-screen bg-[#050e05] text-white overflow-x-hidden font-sans">
      {/* ─── Navbar ─── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-[#050e05]/95 backdrop-blur-xl shadow-lg shadow-black/30' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#d4a843]/50">
              <img src="/game-logo.png" alt="أساطير الملاعب" className="w-full h-full object-cover" />
            </div>
            <span className="text-xl font-bold gradient-text">أساطير الملاعب</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-[#d4a843] transition-colors text-sm">المميزات</a>
            <a href="#club" className="text-gray-300 hover:text-[#d4a843] transition-colors text-sm">إدارة النادي</a>
            <a href="#trading" className="text-gray-300 hover:text-[#d4a843] transition-colors text-sm">التجارة</a>
            <a href="#tournaments" className="text-gray-300 hover:text-[#d4a843] transition-colors text-sm">البطولات</a>
            <a href="#suggestions" className="text-gray-300 hover:text-[#d4a843] transition-colors text-sm">اقتراحاتنا</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="btn-glow bg-gradient-to-r from-[#d4a843] to-[#b8860b] text-black font-bold px-6 py-2.5 rounded-xl hover:from-[#f5e6a3] hover:to-[#d4a843] transition-all duration-300 flex items-center gap-2">
              <Download className="w-4 h-4" />
              حمّل الآن
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenu ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#050e05]/98 backdrop-blur-xl border-t border-[#d4a843]/20 px-4 py-4"
            >
              <div className="flex flex-col gap-4">
                <a href="#features" onClick={() => setMobileMenu(false)} className="text-gray-300 hover:text-[#d4a843] transition-colors">المميزات</a>
                <a href="#club" onClick={() => setMobileMenu(false)} className="text-gray-300 hover:text-[#d4a843] transition-colors">إدارة النادي</a>
                <a href="#trading" onClick={() => setMobileMenu(false)} className="text-gray-300 hover:text-[#d4a843] transition-colors">التجارة</a>
                <a href="#tournaments" onClick={() => setMobileMenu(false)} className="text-gray-300 hover:text-[#d4a843] transition-colors">البطولات</a>
                <a href="#suggestions" onClick={() => setMobileMenu(false)} className="text-gray-300 hover:text-[#d4a843] transition-colors">اقتراحاتنا</a>
                <button className="bg-gradient-to-r from-[#d4a843] to-[#b8860b] text-black font-bold px-6 py-2.5 rounded-xl w-full flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  حمّل الآن
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ─── Hero Section ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src="/hero-image.png" alt="أساطير الملاعب" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050e05]/70 via-[#050e05]/50 to-[#050e05]" />
          <div className="absolute inset-0 field-pattern" />
        </div>

        {/* Stadium lights effect */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#d4a843]/10 rounded-full blur-3xl stadium-light" />
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-[#d4a843]/10 rounded-full blur-3xl stadium-light" style={{ animationDelay: '2s' }} />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-8"
          >
            <div className="w-28 h-28 mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-[#d4a843]/60 glow-gold float-animation">
              <img src="/game-logo.png" alt="أساطير الملاعب" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6"
          >
            <span className="gold-shimmer">أساطير الملاعب</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed"
          >
            أنشئ ناديك. وقّع أفضل اللاعبين. تنافس في البطولات. اصنع أسطورتك.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-base md:text-lg text-[#d4a843]/80 mb-10"
          >
            لعبة كرة قدم أونلاين للهواتف المحمولة - تجربة كروبية لا مثيل لها
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="btn-glow bg-gradient-to-r from-[#d4a843] to-[#b8860b] text-black font-bold px-8 py-4 rounded-xl text-lg hover:from-[#f5e6a3] hover:to-[#d4a843] transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center">
              <Download className="w-5 h-5" />
              حمّل اللعبة مجاناً
            </button>
            <button className="border-2 border-[#d4a843]/50 text-[#d4a843] font-bold px-8 py-4 rounded-xl text-lg hover:bg-[#d4a843]/10 transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center">
              <Play className="w-5 h-5" />
              شاهد العرض
            </button>
          </motion.div>

          {/* Platform badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex items-center justify-center gap-6 mt-8 text-gray-500 text-sm"
          >
            <div className="flex items-center gap-2"><Smartphone className="w-4 h-4" /> iOS</div>
            <div className="flex items-center gap-2"><Smartphone className="w-4 h-4" /> Android</div>
            <div className="flex items-center gap-2"><Wifi className="w-4 h-4" /> أونلاين</div>
            <div className="flex items-center gap-2"><Star className="w-4 h-4" /> 4.8</div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-[#d4a843]/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Stats Section ─── */}
      <section className="py-16 bg-gradient-to-b from-[#050e05] to-[#071a0a] border-y border-[#d4a843]/10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={5} label="مليون لاعب نشط" suffix="M+" />
          <StatCounter value={150} label="دوري وبطولة" suffix="+" />
          <StatCounter value={10000} label="لاعب متاح" suffix="+" />
          <StatCounter value={50} label="دولة مشاركة" suffix="+" />
        </div>
      </section>

      {/* ─── Features Section ─── */}
      <section id="features" className="py-20 md:py-28 bg-[#071a0a] field-pattern">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="مميزات اللعبة" subtitle="اكتشف عالماً كروبياً مليئاً بالإثارة والتحديات" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Crown className="w-7 h-7 text-black" />}
              title="إنشاء وإدارة النادي"
              desc="أنشئ ناديك من الصفر، اختر الشعار والألوان والاسم، وبنِ إمبراطورية كروبية تتنافس مع أندية العالم. درّب فريقك وارتقِ به من المبتدئين إلى النخبة."
              delay={0}
            />
            <FeatureCard
              icon={<Trophy className="w-7 h-7 text-black" />}
              title="البطولات والكؤوس"
              desc="شارك في بطولات محلية ودولية متنوعة، من كأس الدوري إلى دوري أبطال العالم. كل بطولة تقدم مكافآت حصرية وشرف رفع الكأس الغالية."
              delay={0.1}
            />
            <FeatureCard
              icon={<ArrowLeftRight className="w-7 h-7 text-black" />}
              title="سوق الانتقالات"
              desc="تداول اللاعبين في سوق حي يتحرك بأسعاره في الوقت الفعلي. اشترِ في الوقت المناسب وبِع عندما ترتفع الأسعار، وابنِ ثروة ناديك بحكمة."
              delay={0.2}
            />
            <FeatureCard
              icon={<Users className="w-7 h-7 text-black" />}
              title="اللعب الجماعي أونلاين"
              desc="تنافس مع لاعبين حقيقيين من حول العالم في مباريات مباشرة. نظام matchmaking ذكي يضمن مواجهات متكافئة ومثيرة في كل مرة."
              delay={0.3}
            />
            <FeatureCard
              icon={<BarChart3 className="w-7 h-7 text-black" />}
              title="تطوير اللاعبين"
              desc="درب لاعبيك وحسّن مهاراتهم عبر برامج تدريب مخصصة. من الشباب الواعد إلى النجوم العالميين، كل لاعب يمكن أن يصبح أسطورة."
              delay={0.4}
            />
            <FeatureCard
              icon={<Shield className="w-7 h-7 text-black" />}
              title="التكتيك والاستراتيجية"
              desc="صمم تشكيلاتك وخططك التكتيكية بدقة. اختر بين 4-3-3 أو 3-5-2 أو أي تشكيلة تناسب أسلوبك. التكتيك الذكي يفوز بالمباريات."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* ─── Club Management Section ─── */}
      <section id="club" className="py-20 md:py-28 bg-[#050e05] relative overflow-hidden">
        <div className="absolute left-0 top-0 w-96 h-96 bg-[#d4a843]/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#d4a843]/20 glow-gold">
                <img src="/club-management.png" alt="إدارة النادي" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050e05]/60 to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#d4a843] to-[#b8860b] flex items-center justify-center">
                  <Crown className="w-5 h-5 text-black" />
                </div>
                <span className="text-[#d4a843] font-semibold text-sm tracking-wider">إدارة النادي</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                ابنِ إمبراطوريتك الكروبية <br />
                <span className="gradient-text">من الألف إلى الياء</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                ابدأ رحلتك مع ناديك الخاص، صمم كل تفصيلة من شعار النادي إلى تشكيلة الفريق. درّب لاعبيك، طوّر مرافق النادي من ملعب التدريب إلى الأكاديمية، واجذب الجماهير بأداءك المبهر على أرض الملعب.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Settings className="w-4 h-4" />, text: 'تخصيص كامل للشعار والألوان والطقم' },
                  { icon: <TrendingUp className="w-4 h-4" />, text: 'تطوير المرافق: الملعب، الأكاديمية، المركز الطبي' },
                  { icon: <Users className="w-4 h-4" />, text: 'إدارة طاقم تدريب وفني متكامل' },
                  { icon: <Coins className="w-4 h-4" />, text: 'نظام مالي واقعي: إيرادات، رواتب، رعايات' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-8 h-8 rounded-full bg-[#d4a843]/20 flex items-center justify-center text-[#d4a843]">
                      {item.icon}
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Trading Market Section ─── */}
      <section id="trading" className="py-20 md:py-28 bg-[#071a0a] relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#d4a843]/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#d4a843] to-[#b8860b] flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-black" />
                </div>
                <span className="text-[#d4a843] font-semibold text-sm tracking-wider">سوق الانتقالات</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                تداول بذكاء <br />
                <span className="gradient-text">واربح الكثير</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                سوق انتقالات حي يتفاعل مع أحداث العالم الحقيقي. أسعار اللاعبين تتغير بناءً على الأداء والإصابات والعرض والطلب. اشترِ في低谷 وبِع في القمة، وابنِ فريق أحلامك بميزانية ذكية.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Clock className="w-4 h-4" />, text: 'أسعار تتغير لحظياً حسب العرض والطلب' },
                  { icon: <ArrowLeftRight className="w-4 h-4" />, text: 'نظام مبادلات وتفاوض مع لاعبين آخرين' },
                  { icon: <Star className="w-4 h-4" />, text: 'بطاقات لاعبين نادرة ومحدودة الإصدار' },
                  { icon: <Coins className="w-4 h-4" />, text: 'مكافآت يومية وأسبوعية لتعزيز ميزانيتك' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-8 h-8 rounded-full bg-[#d4a843]/20 flex items-center justify-center text-[#d4a843]">
                      {item.icon}
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#d4a843]/20 glow-gold">
                <img src="/trading-market.png" alt="سوق الانتقالات" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a0a]/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Tournaments Section ─── */}
      <section id="tournaments" className="py-20 md:py-28 bg-[#050e05] relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/tournament.png" alt="البطولات" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050e05] via-[#050e05]/80 to-[#050e05]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <SectionTitle title="البطولات والكؤوس" subtitle="ارفع الكأس واكتب اسمك في تاريخ كرة القدم" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: 'الدوري المحلي',
                desc: 'تنافس في دوري بلدك ضد أفضل الأندية. صعد الترتيب من القسم الثالث إلى الدرجة الأولى واثبت أن ناديك الأفضل.',
                color: 'from-green-500 to-emerald-700'
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: 'دوري أبطال العالم',
                desc: 'أقوى بطولة على الإطلاق. واجه أبطال القارات في مواجهات ملحمية. الفائز يحصل على لقب بطل العالم ومكافآت أسطورية.',
                color: 'from-[#d4a843] to-[#b8860b]'
              },
              {
                icon: <Swords className="w-8 h-8" />,
                title: 'بطولات الكأس',
                desc: 'بطولات خروج المغلوب بأجواء حماسية. كل مباراة نهائية، لا مجال للخطأ. كأس الملك، كأس الاتحاد، والمزيد.',
                color: 'from-red-600 to-red-900'
              },
            ].map((tournament, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="feature-card group bg-gradient-to-br from-[#0d2e15]/80 to-[#071a0a]/80 backdrop-blur-xl border border-[#d4a843]/20 rounded-2xl p-6 md:p-8 hover:border-[#d4a843]/60 text-center"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tournament.color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 text-white`}>
                  {tournament.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{tournament.title}</h3>
                <p className="text-gray-400 leading-relaxed">{tournament.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Season info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#0d2e15] to-[#071a0a] border border-[#d4a843]/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#d4a843] to-[#b8860b] flex items-center justify-center">
                <Flame className="w-7 h-7 text-black" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">الموسم الجديد بدأ!</h4>
                <p className="text-gray-400">تحديات جديدة، مكافآت حصرية، وبطولات محدودة الوقت</p>
              </div>
            </div>
            <button className="bg-gradient-to-r from-[#d4a843] to-[#b8860b] text-black font-bold px-6 py-3 rounded-xl hover:from-[#f5e6a3] hover:to-[#d4a843] transition-all duration-300 whitespace-nowrap flex items-center gap-2">
              <Zap className="w-4 h-4" />
              انضم للموسم الآن
            </button>
          </motion.div>
        </div>
      </section>

      {/* ─── Suggestions Section ─── */}
      <section id="suggestions" className="py-20 md:py-28 bg-[#071a0a] field-pattern relative">
        <div className="max-w-5xl mx-auto px-4">
          <SectionTitle title="اقتراحات تميّز اللعبة" subtitle="أفكار مبتكرة تجعل أساطير الملاعب التجربة الأفضل لمحبي كرة القدم" />

          <div className="space-y-4">
            <SuggestionCard
              icon={<CircleDot className="w-5 h-5" />}
              title="وضع كأس العالم التفاعلي"
              desc="بطولة كأس العالم كل 4 أسابيع مع نظام تصفيات حقيقي. كل دولة تمثلها أندية حقيقية من لاعبين حقيقيين. الشعور الوطني والمنافسة تجعل كل مباراة ملحمية."
              tag="حصري"
            />
            <SuggestionCard
              icon={<MessageCircle className="w-5 h-5" />}
              title="الدردشة المباشرة أثناء المباراة"
              desc="تواصل مع خصمك في الوقت الحقيقي عبر رسائل سريعة وإيموجي كروبية. أضف أجواء التنافس الودي والحماس أثناء اللعب مع تعليقات تفاعلية على الأهداف والأخطاء."
              tag="اجتماعي"
            />
            <SuggestionCard
              icon={<Gamepad2 className="w-5 h-5" />}
              title="وضع الإدارة الواقعي (Career Mode)"
              desc="خذ دور المدير الفني مع مؤتمرات صحفية، مفاوضات عقود، إدارة غرفة الملابس، وعلاقات مع الإعلام والجماهير. قراراتك تؤثر على معنويات الفريق وأداء اللاعبين."
              tag="عميق"
            />
            <SuggestionCard
              icon={<Target className="w-5 h-5" />}
              title="نظام إنجازات ومكافآت يومية"
              desc="مهام يومية وأسبوعية متنوعة تمنحك عملات وخبرة وبطاقات حصرية. من تسجيل 5 أهداف إلى الفوز بثلاث مباريات متتالية، دائماً هناك ما تفعله وتربحه."
              tag="تحفيز"
            />
            <SuggestionCard
              icon={<Heart className="w-5 h-5" />}
              title="نظام ولاء الجماهير"
              desc="ارتباط عاطفي مع الجماهير يتأثر بأدائك. الفوز المتتالي يملأ المدرجات، والخسارة تقلل الحضور. الجماهير المخلصة تمنح مكافآت مالية ومعنوية لناديك."
              tag="تفاعلي"
            />
            <SuggestionCard
              icon={<Sparkles className="w-5 h-5" />}
              title="أحداث مباشرة واقعية (Live Events)"
              desc="أحداث خاصة تتزامن مع مباريات الدوريات الحقيقية. سجّل هدفاً في اللعبة عندما يسجّل فريقك المفضل هدفاً واقعياً واحصل على مكافآت مضاعفة."
              tag="مبتكر"
            />
            <SuggestionCard
              icon={<Monitor className="w-5 h-5" />}
              title="البث المباشر والمشاهدة"
              desc="شاهد مباريات الأندية الأخرى مباشرة، تعلم تكتيكاتهم، واكتشف نقاط ضعفهم. نظام تصنيف أفضل المباريات يتيح لك مشاهدة مواجهات النخبة عالمياً."
              tag="ريادي"
            />
            <SuggestionCard
              icon={<Zap className="w-5 h-5" />}
              title="نظام الأندية والتحالفات"
              desc="أنشئ أو انضم لتحالف أندية. تعاون مع أصدقائك لتحقيق أهداف مشتركة، تبادلوا اللاعبين، وتنافسوا ضد تحالفات أخرى في بطولات كبرى."
              tag="تعاوني"
            />
          </div>
        </div>
      </section>

      {/* ─── Game Modes Section ─── */}
      <section className="py-20 md:py-28 bg-[#050e05]">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="أوضاع اللعب" subtitle="تنوع يضمن لك المتاعة بلا حدود" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { icon: <Swords className="w-8 h-8" />, name: 'مباراة سريعة', desc: 'ادخل مباراة فورية ضد خصم عشوائي' },
              { icon: <Trophy className="w-8 h-8" />, name: 'وضع البطولة', desc: 'تنافس في بطولات متدرجة الصعوبة' },
              { icon: <Users className="w-8 h-8" />, name: 'أصدقاء', desc: 'العب مع أصدقائك في مباريات ودية' },
              { icon: <Crown className="w-8 h-8" />, name: 'وضع المهنة', desc: 'عش قصة مدير فني كاملة' },
            ].map((mode, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-gradient-to-br from-[#0d2e15]/60 to-[#071a0a]/60 border border-[#d4a843]/15 rounded-2xl p-5 md:p-6 text-center hover:border-[#d4a843]/50 transition-all duration-300 cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-xl bg-[#d4a843]/10 flex items-center justify-center mx-auto mb-3 text-[#d4a843] group-hover:bg-[#d4a843]/20 group-hover:scale-110 transition-all duration-300">
                  {mode.icon}
                </div>
                <h4 className="text-white font-bold mb-1 text-sm md:text-base">{mode.name}</h4>
                <p className="text-gray-500 text-xs md:text-sm">{mode.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Download CTA Section ─── */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a2a12] via-[#071a0a] to-[#050e05]" />
        <div className="absolute inset-0 field-pattern" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-40 h-40 bg-[#d4a843]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-56 h-56 bg-[#d4a843]/5 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-24 h-24 mx-auto mb-8 rounded-2xl overflow-hidden border-2 border-[#d4a843]/60 glow-gold float-animation">
              <img src="/game-logo.png" alt="أساطير الملاعب" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gold-shimmer">الملعب ينتظرك</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              انضم لملايين اللاعبين حول العالم. أنشئ ناديك، وقّع أفضل اللاعبين، وارفع الكأس. مستقبلك الكروبي يبدأ من هنا.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              {/* App Store Button */}
              <button className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-8 py-4 flex items-center gap-4 hover:bg-white/20 transition-all duration-300 w-full sm:w-auto justify-center">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs text-gray-400">حمّل من</div>
                  <div className="text-lg font-semibold text-white">App Store</div>
                </div>
              </button>

              {/* Google Play Button */}
              <button className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-8 py-4 flex items-center gap-4 hover:bg-white/20 transition-all duration-300 w-full sm:w-auto justify-center">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
                  <path d="M3 20.5V3.5c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35m13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27m3.35-4.31c.34.27.56.69.56 1.19s-.22.92-.56 1.19l-2.29 1.32-2.5-2.5 2.5-2.5 2.29 1.3M6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs text-gray-400">متوفر على</div>
                  <div className="text-lg font-semibold text-white">Google Play</div>
                </div>
              </button>
            </div>

            <p className="text-gray-500 text-sm">مجاني للتحميل • مشتريات داخلية اختيارية • يتطلب اتصال بالإنترنت</p>
          </motion.div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-[#030803] border-t border-[#d4a843]/10 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#d4a843]/50">
                  <img src="/game-logo.png" alt="أساطير الملاعب" className="w-full h-full object-cover" />
                </div>
                <span className="text-lg font-bold gradient-text">أساطير الملاعب</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">لعبة كرة قدم أونلاين للهواتف المحمولة تقدم تجربة كروبية شاملة ومثيرة لكل محبي الكرة حول العالم.</p>
            </div>
            <div>
              <h4 className="text-[#d4a843] font-bold mb-4">اللعبة</h4>
              <div className="space-y-2 text-gray-500 text-sm">
                <p className="hover:text-[#d4a843] cursor-pointer transition-colors">إدارة النادي</p>
                <p className="hover:text-[#d4a843] cursor-pointer transition-colors">سوق الانتقالات</p>
                <p className="hover:text-[#d4a843] cursor-pointer transition-colors">البطولات</p>
                <p className="hover:text-[#d4a843] cursor-pointer transition-colors">أوضاع اللعب</p>
              </div>
            </div>
            <div>
              <h4 className="text-[#d4a843] font-bold mb-4">المجتمع</h4>
              <div className="space-y-2 text-gray-500 text-sm">
                <p className="hover:text-[#d4a843] cursor-pointer transition-colors">المنتدى</p>
                <p className="hover:text-[#d4a843] cursor-pointer transition-colors">Discord</p>
                <p className="hover:text-[#d4a843] cursor-pointer transition-colors">الدعم الفني</p>
                <p className="hover:text-[#d4a843] cursor-pointer transition-colors">الشروط والأحكام</p>
              </div>
            </div>
            <div>
              <h4 className="text-[#d4a843] font-bold mb-4">تابعنا</h4>
              <div className="flex gap-3">
                {['X', 'IG', 'YT', 'TT'].map((social) => (
                  <div key={social} className="w-10 h-10 rounded-lg bg-[#d4a843]/10 border border-[#d4a843]/20 flex items-center justify-center text-[#d4a843] text-xs font-bold hover:bg-[#d4a843]/20 cursor-pointer transition-colors">
                    {social}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-[#d4a843]/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">© 2026 أساطير الملاعب. جميع الحقوق محفوظة.</p>
            <p className="text-gray-600 text-sm">صُنع بحب لمحبي كرة القدم ❤️⚽</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
