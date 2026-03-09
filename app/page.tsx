'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [lang, setLang] = useState('en');
  const [bannerIndex, setBannerIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(86400);
  const [spotsLeft, setSpotsLeft] = useState(7);

  const [counters, setCounters] = useState({
    activeUsers: 300,
    hoursSaved: 1200,
    messagesDaily: 900,
  });

  const banners = [
    { title: "🎉 LIMITED TIME: 50% OFF - Only 24 Hours!", desc: "First 10 customers only!" },
    { title: "⚡ 10x Faster Response Time", desc: "Powered by GPT-4 Technology" },
    { title: "💰 Join 300+ Businesses Already Saving", desc: "45% Revenue Increase Average!" },
    { title: "🏆 Unlimited Bots - One Price", desc: "Scale without limits!" },
    { title: "🚀 Launch Your Bot in 5 Minutes", desc: "No technical skills needed" },
  ];

  useEffect(() => {
    setIsMounted(true);

    const bannerTimer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 7000);

    const countdownTimer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 0 ? 86400 : prev - 1));
    }, 1000);

    const counterTimer = setInterval(() => {
      setCounters(prev => ({
        activeUsers: Math.floor(prev.activeUsers * 1.003),
        hoursSaved: Math.floor(prev.hoursSaved * 1.003),
        messagesDaily: Math.floor(prev.messagesDaily * 1.003),
      }));
    }, 259200000);

    return () => {
      clearInterval(bannerTimer);
      clearInterval(countdownTimer);
      clearInterval(counterTimer);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const t = {
    en: {
      hero_title: "Turn Conversations into Revenue",
      hero_subtitle: "The #1 AI Chatbot Platform. Deploy intelligent bots in minutes. Join 300+ businesses making $50K+ monthly.",
      cta_button: "Get 50% Off Now - Limited Time",
      limited_spots: `Only ${spotsLeft} Spots Left at This Price!`,
      urgency: "⚠️ Offer Expires In:",
      features: "Features",
      pricing: "Pricing",
      faq: "FAQ",

      stat1: "Active Users",
      stat2: "Hours Saved",
      stat3: "Messages Daily",
      stat4: "Success Rate",

      feature1: "AI That Learns Your Business",
      feature1_desc: "GPT-4 learns your tone, responds like you, converts better",
      feature2: "No Code - Drag & Drop",
      feature2_desc: "Build complex workflows without a single line of code",
      feature3: "24/7 Instant Support",
      feature3_desc: "No delays. Your bot never sleeps, never gets tired",
      feature4: "Real Income Tracking",
      feature4_desc: "See exactly how much revenue your bot generates daily",
      feature5: "Omnichannel Deployment",
      feature5_desc: "One bot. Website, Facebook, WhatsApp, Telegram, SMS",
      feature6: "Military-Grade Security",
      feature6_desc: "GDPR, PCI-DSS, SOC 2 certified. Bank-level encryption",

      pricing_title: "Pricing That Pays For Itself",
      pricing_starter: "Starter",
      pricing_pro: "Pro",
      pricing_business: "Enterprise",

      starter_price: "$14.99",
      pro_price: "$29.99",
      business_price: "$99.99",

      faq_title: "Common Questions - Answered",
      faq_q1: "Will my customers actually use this?",
      faq_a1: "92% of our users report higher engagement. Your customers chat with your bot instead of bouncing.",
      faq_q2: "Can I really get ROI in 30 days?",
      faq_a2: "Yes! Average user sees 3-5x ROI in first month. We have the data to prove it.",
      faq_q3: "What if I need help?",
      faq_a3: "Our AI success team helps you optimize for maximum conversions. Free setup included.",

      testimonial1_text: '"My bot generated $15K in the first month. Best investment ever." - Sarah Chen, SaaS founder',
      testimonial2_text: '"45% of our sales now come from the chatbot. Game changer." - Mike Johnson, E-commerce CEO',
      testimonial3_text: '"Set up in 10 minutes, ROI in 2 weeks. That\'s how easy it is." - Emma Rodriguez, Agency Owner',

      footer_text: "© 2026 BotRix. Transform Your Business with AI.",
    },
    ar: {
      hero_title: "حوّل المحادثات إلى إيرادات",
      hero_subtitle: "منصة بوتات ذكية #1. انطلق في دقائق. 300+ شركة تربح +50 ألف شهرياً",
      cta_button: "احصل على خصم 50% الآن - عرض محدود",
      limited_spots: `${spotsLeft} أماكن فقط بهذا السعر!`,
      urgency: "⚠️ ينتهي العرض خلال:",
      features: "المميزات",
      pricing: "الأسعار",
      faq: "الأسئلة",

      stat1: "مستخدمين نشطين",
      stat2: "ساعات موفرة",
      stat3: "رسائل يومياً",
      stat4: "معدل النجاح",

      feature1: "ذكاء اصطناعي يتعلم عملك",
      feature1_desc: "يتعلم أسلوبك، يرد مثلك، يبيع أكثر",
      feature2: "بدون كود - سحب وإفلات",
      feature2_desc: "بناء سير عمل معقدة بدون كود واحد",
      feature3: "دعم 24/7 فوري",
      feature3_desc: "لا انتظار. بوتك لا ينام أبداً",
      feature4: "تتبع الإيرادات الحقيقية",
      feature4_desc: "انظر كم إيراد يدر بوتك يومياً",
      feature5: "نشر على كل القنوات",
      feature5_desc: "بوت واحد. الموقع، فيسبوك، واتس، تليجرام، SMS",
      feature6: "أمان عسكري",
      feature6_desc: "GDPR, PCI-DSS معتمد. تشفير بنكي",

      pricing_title: "أسعار تسدد نفسها",
      pricing_starter: "البداية",
      pricing_pro: "احترافي",
      pricing_business: "مؤسسي",

      starter_price: "14.99$",
      pro_price: "29.99$",
      business_price: "99.99$",

      faq_title: "أسئلة شائعة - مجابة",
      faq_q1: "هل العملاء يستخدمونه فعلاً؟",
      faq_a1: "92% يقولون تحسن الاستجابة. العملاء يتفاعلون بدل يرحلون.",
      faq_q2: "هل أستعيد استثماري في شهر؟",
      faq_a2: "نعم! معدل 3-5x ROI في الشهر الأول. عندنا البيانات",
      faq_q3: "ماذا لو احتجت مساعدة؟",
      faq_a3: "فريق نجاحك يساعدك. الإعداد مجاني ومشمول",

      testimonial1_text: 'البوت أدر 15 ألف في الشهر الأول. أفضل استثمار. - سارة',
      testimonial2_text: '45% من مبيعاتنا من البوت الآن. منقلب الأمور. - محمد',
      testimonial3_text: 'إعداد في 10 دقائق، عائد في أسبوعين. بهالسهولة! - فاطمة',

      footer_text: "© 2026 BotRix. حوّل عملك بالذكاء الاصطناعي",
    }
  };

  const content = t[lang as keyof typeof t] || t.en;
  const isRTL = lang === 'ar';

  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  if (!isMounted) return null;

  return (
    <div className={`min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center font-bold text-lg shadow-lg">B</div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-500 bg-clip-text text-transparent">BotRix</span>
          </div>

          <div className="hidden md:flex gap-8">
            <a href="#features" className="hover:text-cyan-400 transition">{content.features}</a>
            <a href="#pricing" className="hover:text-cyan-400 transition">{content.pricing}</a>
            <a href="#faq" className="hover:text-cyan-400 transition">{content.faq}</a>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setLang('en')} className={`px-3 py-1.5 rounded font-semibold ${lang === 'en' ? 'bg-cyan-500 text-black' : 'bg-slate-800'}`}>EN</button>
            <button onClick={() => setLang('ar')} className={`px-3 py-1.5 rounded font-semibold ${lang === 'ar' ? 'bg-cyan-500 text-black' : 'bg-slate-800'}`}>AR</button>
            <a href="/auth/login" className="px-4 py-1.5 rounded bg-cyan-600 hover:bg-cyan-700 font-semibold">{lang === 'en' ? 'Login' : 'دخول'}</a>
          </div>
        </div>
      </nav>

      {/* Critical Banner */}
      <div className="bg-gradient-to-r from-red-600/80 via-orange-600/80 to-red-600/80 border-b border-red-400/50 py-4 animate-pulse">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-4 flex-col md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-lg font-bold">{banners[bannerIndex].title}</p>
              <p className="text-sm">{banners[bannerIndex].desc}</p>
            </div>
            <div className="flex gap-4">
              <div className="text-center bg-black/30 px-4 py-2 rounded-lg">
                <p className="text-xs text-gray-300">{content.urgency}</p>
                <p className="text-2xl font-bold text-red-300 font-mono">{formatTime(timeLeft)}</p>
              </div>
              <div className="text-center bg-black/30 px-4 py-2 rounded-lg">
                <p className="text-xs text-gray-300">{lang === 'en' ? 'Spots Left' : 'أماكن متبقية'}</p>
                <p className="text-2xl font-bold text-yellow-300">🔥 {spotsLeft}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="pt-20 pb-32 text-center">
        <div className="max-w-5xl mx-auto px-4">
          <div className="inline-block mb-6 px-4 py-2 bg-green-500/20 border border-green-500 rounded-full text-sm font-bold text-green-300">
            ✅ {lang === 'en' ? 'No Setup Fee - Start Free Today' : 'بدون رسوم إعداد - ابدأ مجاناً'}
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-500 bg-clip-text text-transparent">
              {content.hero_title}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12">
            {content.hero_subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a href="/auth/signup" className="group px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-lg font-bold text-lg transition-all transform hover:scale-110 shadow-2xl shadow-green-500/50 text-black flex items-center justify-center gap-2 animate-bounce">
              {content.cta_button}
              <span>🚀</span>
            </a>
            <a href="#pricing" className="px-8 py-4 border-2 border-cyan-500 hover:bg-cyan-500/10 rounded-lg font-bold text-lg transition">
              {lang === 'en' ? 'See Pricing' : 'الأسعار'}
            </a>
          </div>

          <div className="text-red-400 font-bold text-lg mb-4 animate-pulse">
            {content.limited_spots}
          </div>

          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {[
              { icon: '⚡', text: lang === 'en' ? '5 Min Setup' : 'إعداد 5 دقائق' },
              { icon: '💬', text: lang === 'en' ? '24/7 Support' : 'دعم 24/7' },
              { icon: '📊', text: lang === 'en' ? 'ROI Proof' : 'إثبات عائد' },
            ].map((item, i) => (
              <div key={i} className="p-4 bg-slate-800/50 border border-purple-500/20 rounded-lg">
                <p className="text-3xl mb-2">{item.icon}</p>
                <p className="font-semibold text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <section className="py-16 border-y border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { value: counters.activeUsers, label: content.stat1, icon: '👥' },
              { value: `${(counters.hoursSaved / 1000).toFixed(1)}K`, label: content.stat2, icon: '⏱️' },
              { value: `${(counters.messagesDaily / 1000).toFixed(1)}K`, label: content.stat3, icon: '💬' },
              { value: '99.9%', label: content.stat4, icon: '🎯' },
            ].map((stat, i) => (
              <div key={i} className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-xl">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-cyan-400 mb-1">
                  {typeof stat.value === 'number' ? formatNumber(stat.value) : stat.value}+
                </div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">{content.features}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: content.feature1, desc: content.feature1_desc, icon: '🧠' },
              { title: content.feature2, desc: content.feature2_desc, icon: '🎨' },
              { title: content.feature3, desc: content.feature3_desc, icon: '⏰' },
              { title: content.feature4, desc: content.feature4_desc, icon: '💰' },
              { title: content.feature5, desc: content.feature5_desc, icon: '🌍' },
              { title: content.feature6, desc: content.feature6_desc, icon: '🔐' },
            ].map((f, i) => (
              <div key={i} className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-xl hover:border-purple-500/60 transition">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-purple-950/30 to-slate-950 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">{lang === 'en' ? 'What Our Users Say' : 'ماذا يقول مستخدمونا'}</h2>
          <div className="space-y-6">
            {[
              content.testimonial1_text,
              content.testimonial2_text,
              content.testimonial3_text,
            ].map((text, i) => (
              <div key={i} className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-xl">
                <div className="flex gap-1 mb-3">{[...Array(5)].map((_, j) => <span key={j} className="text-yellow-400">★</span>)}</div>
                <p className="text-lg text-gray-200 italic">"{text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-12">{content.pricing_title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: content.pricing_starter, price: content.starter_price, features: ['100 msgs/month', '1 Bot', 'Email support'], link: 'https://xbotrix.gumroad.com/l/botrixstarter' },
              { name: content.pricing_pro, price: content.pro_price, features: ['Unlimited msgs', '3 Bots', 'Priority support', 'API Access'], link: 'https://xbotrix.gumroad.com/l/BotRixProPlan', highlight: true },
              { name: content.pricing_business, price: content.business_price, features: ['Unlimited everything', 'Unlimited bots', '24/7 support', 'Dedicated manager'], link: 'https://xbotrix.gumroad.com/l/BotRixBusinessPlan' },
            ].map((plan, i) => (
              <div key={i} className={`p-8 rounded-xl ${plan.highlight ? 'bg-gradient-to-b from-cyan-500 to-purple-600 ring-2 ring-yellow-400 shadow-2xl shadow-purple-500/50 transform scale-105' : 'bg-slate-800/50 border border-purple-500/20'}`}>
                {plan.highlight && <p className="text-black font-bold mb-3 text-sm">⭐ MOST POPULAR - SAVE 50%</p>}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold mb-6">{plan.price}</div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <span>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href={plan.link} target="_blank" rel="noopener noreferrer" className={`w-full block py-3 text-center rounded-lg font-bold transition ${plan.highlight ? 'bg-black hover:bg-gray-900 text-white' : 'bg-cyan-600 hover:bg-cyan-700 text-white'}`}>
                  {lang === 'en' ? 'Get Started' : 'ابدأ الآن'}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gradient-to-b from-purple-950/30 to-slate-950 border-t border-purple-500/20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-12">{content.faq_title}</h2>
          <div className="space-y-4">
            {[
              { q: content.faq_q1, a: content.faq_a1 },
              { q: content.faq_q2, a: content.faq_a2 },
              { q: content.faq_q3, a: content.faq_a3 },
            ].map((item, i) => (
              <details key={i} className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-xl cursor-pointer">
                <summary className="font-bold text-lg flex items-center gap-2">
                  <span>▶</span> {item.q}
                </summary>
                <p className="mt-4 text-gray-400 ml-6">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 text-center">
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
          {lang === 'en' ? 'Ready to 10x Your Business?' : 'هل أنت جاهز لتنمية عملك 10x؟'}
        </h2>
        <a href="/auth/signup" className="inline-block px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-lg font-bold text-lg transition transform hover:scale-105 shadow-2xl shadow-green-500/50 animate-bounce text-black">
          {content.cta_button} 🚀
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-purple-500/20 py-8 text-center text-gray-500">
        <p>{content.footer_text}</p>
      </footer>
    </div>
  );
}
