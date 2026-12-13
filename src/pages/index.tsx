import { useState, type FormEvent } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import {
  ArrowRight, ArrowUpRight, Check, MessageCircle, Mail, Phone, Instagram,
  Code2, ShoppingBag, Bot, Plug, PenTool, ServerCog,
  Cpu, Smartphone, Zap, TrendingUp, Headphones, Wallet,
  Quote, Star, StarHalf,
  type LucideIcon,
} from 'lucide-react';
import { home } from 'virtual:content';
import { WHATSAPP_NUMBER, CONTACT_EMAIL, DEFAULT_WA_MESSAGE } from '@/lib/sidveksa-constants';

const SERVICE_ICONS: Record<string, LucideIcon> = {
  code: Code2,
  cart: ShoppingBag,
  bot: Bot,
  plug: Plug,
  pen: PenTool,
  server: ServerCog,
};

const WHY_ICONS: LucideIcon[] = [Cpu, Smartphone, Zap, TrendingUp, Headphones, Wallet];

const PROJECT_IMAGES = [
  '/airo-assets/images/pages/home/work-fashion.jpg',
  '/airo-assets/images/pages/home/work-marketplace.jpg',
  '/airo-assets/images/pages/home/work-ai.jpg',
  '/airo-assets/images/pages/home/work-d2c.jpg',
];

const SERVICE_OPTIONS = ['Custom Website Development', 'E-Commerce Website Development', 'AI Integration & Automation', 'API Integration', 'UI/UX Design', 'Website Hosting & Deployment', 'Other'];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

function scrollTo(selector: string) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://sidveksa.netlify.app/#website',
      name: 'Sidveksa — Webcraft Studio',
      url: 'https://sidveksa.netlify.app/',
    },
    {
      '@type': 'Organization',
      '@id': 'https://sidveksa.netlify.app/#organization',
      name: 'Sidveksa Webcraft Studio',
      url: 'https://sidveksa.netlify.app/',
      description: 'Technology-driven digital studio for websites, e-commerce, AI integrations and business automation.',
      email: 'sidveksa@gmail.com',
      telephone: '+917675869037',
      sameAs: ['https://instagram.com/sidveksa'],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://sidveksa.netlify.app/#webpage',
      url: 'https://sidveksa.netlify.app/',
      name: 'Sidveksa — Webcraft Studio | E-Commerce & AI Web Development',
      isPartOf: { '@id': 'https://sidveksa.netlify.app/#website' },
      about: { '@id': 'https://sidveksa.netlify.app/#organization' },
      datePublished: '2026-11-07',
      dateModified: '2026-11-07',
    },
  ],
};

export default function HomePage() {
  const [service, setService] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_WA_MESSAGE)}`;

  const goToService = (title: string) => {
    setService(title);
    scrollTo('#contact');
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('_gotcha')) return;

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const selectedService = String(data.get('service') ?? '').trim();
    const description = String(data.get('description') ?? '').trim();

    setStatus('sending');
    try {
      // Submit to the server-side WhatsApp Cloud API endpoint.
      const response = await fetch('/api/contact/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: description || 'New project enquiry from the website' }],
            data: {
              __gd_contact_form_title: 'Project Enquiry',
              'Service Required': selectedService,
              'Phone Number': phone,
            },
          },
          user: { email, name },
        }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || 'WhatsApp API request failed');
      }
      setStatus('success');
      form.reset();
      setService('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <Helmet>
        <title>Sidveksa — Webcraft Studio | E-Commerce & AI Web Development</title>
        <meta name="description" content="Sidveksa Webcraft Studio crafts digital experiences that drive growth — custom websites, e-commerce platforms, AI integrations and automation. Start your project today." />
        <link rel="canonical" href="https://sidveksa.netlify.app/" />
        <link rel="icon" href="https://sidveksa.netlify.app/favicon.ico" />
        <meta property="og:title" content="Sidveksa — Webcraft Studio" />
        <meta property="og:description" content="We craft digital experiences that drive growth — e-commerce, AI integrations and scalable web experiences." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sidveksa.netlify.app/" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\u003c')}</script>
      </Helmet>

      <main id="top">
        {/* ── HERO ── */}
        <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
          <div className="absolute inset-0 z-0">
            <img
              src="/airo-assets/images/pages/home/hero.jpg"
              alt=""
              width={1920}
              height={1080}
              className="w-full h-full object-cover opacity-25"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background md:bg-gradient-to-r md:from-background md:via-background/85 md:to-background/40" />
          </div>

          {/* Gradient glow accents */}
          <div className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-20 pointer-events-none" style={{ background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: 'radial-gradient(circle, hsl(var(--secondary)) 0%, transparent 70%)' }} />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-3xl flex flex-col gap-6">
              <motion.span
                variants={fadeUp}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest w-fit px-4 py-1.5 rounded-full border border-border"
                style={{ color: 'hsl(var(--secondary))', background: 'hsl(var(--muted))' }}
              >
                <span>{home.hero.badge}</span>
              </motion.span>

              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight">
                <span className="bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--secondary))] to-[hsl(var(--secondary))] bg-clip-text text-transparent">
                  <span>{home.hero.headline}</span>
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                <span>{home.hero.subheadline}</span>
              </motion.p>

              <motion.p variants={fadeUp} className="text-base text-muted-foreground leading-relaxed max-w-2xl">
                <span>{home.hero.body}</span>
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4">
                <button
                  onClick={() => scrollTo('#services')}
                  className="w-full sm:w-fit inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm text-white shadow-lg transition-all hover:opacity-90 hover:-translate-y-0.5 cursor-pointer border-none"
                  style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))' }}
                >
                  <span>{home.hero.ctaPrimary}</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => scrollTo('#contact')}
                  className="w-full sm:w-fit inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm border border-border text-foreground hover:border-primary transition-colors bg-transparent cursor-pointer"
                >
                  <span>{home.hero.ctaSecondary}</span>
                  <ArrowUpRight size={16} />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-xxl bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            >
              <motion.div variants={fadeUp} className="flex flex-col gap-6">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                  <span className="bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] bg-clip-text text-transparent">
                    <span>{home.about.heading}</span>
                  </span>
                </h2>
                {home.about.paragraphs.map((p) => (
                  <p key={p.id} className="text-muted-foreground leading-relaxed">
                    <span>{p.text}</span>
                  </p>
                ))}
                <button
                  onClick={() => scrollTo('#services')}
                  className="w-fit inline-flex items-center gap-2 text-sm font-semibold bg-transparent border-none cursor-pointer transition-opacity hover:opacity-80"
                  style={{ color: 'hsl(var(--secondary))' }}
                >
                  <span>Explore what we build</span>
                  <ArrowRight size={15} />
                </button>
              </motion.div>

              <motion.div variants={fadeUp} className="relative rounded-2xl overflow-hidden border border-border">
                <img
                  src="/airo-assets/images/pages/home/about.jpg"
                  alt="Sidveksa studio at work — engineering digital products"
                  width={800}
                  height={600}
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="py-xxl" style={{ background: 'hsl(var(--muted))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-12"
            >
              <motion.div variants={fadeUp} className="flex flex-col gap-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  <span>{home.services.heading}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  <span>{home.services.subtext}</span>
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {home.services.items.map((item, i) => {
                  const Icon = SERVICE_ICONS[item.icon] ?? Code2;
                  return (
                    <motion.article
                      key={item.id}
                      variants={fadeUp}
                      className="relative flex flex-col gap-4 p-6 sm:p-8 rounded-2xl border border-border group hover:border-primary transition-colors overflow-hidden"
                      style={{ background: 'hsl(var(--card))' }}
                    >
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'hsl(var(--primary) / 0.12)' }}>
                        <Icon size={22} style={{ color: 'hsl(var(--primary))' }} />
                      </div>
                      <h3 className="text-lg font-bold text-foreground leading-snug">
                        <span>{item.title}</span>
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        <span>{item.description}</span>
                      </p>

                      <div className="flex flex-col pt-3 mt-auto border-t border-border">
                        <ul className="flex flex-col gap-1.5 pt-3" aria-label="Included in this service">
                          {item.includes.map((inc) => (
                            <li key={inc.id} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                              <Check size={13} className="mt-0.5 shrink-0" style={{ color: 'hsl(var(--secondary))' }} />
                              <span>{inc.text}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => goToService(item.title)}
                        className="inline-flex items-center gap-1.5 py-3 -my-2.5 text-sm font-semibold w-fit bg-transparent border-none cursor-pointer transition-all hover:gap-2.5"
                        style={{ color: 'hsl(var(--secondary))' }}
                      >
                        <span>Learn More</span>
                        <ArrowRight size={14} />
                      </button>
                      <span className="absolute top-6 right-6 text-4xl font-black opacity-[0.07] select-none" aria-hidden="true">
                        <span>{String(i + 1).padStart(2, '0')}</span>
                      </span>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="py-xxl bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-12"
            >
              <motion.div variants={fadeUp} className="flex flex-col gap-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  <span>{home.projects.heading}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  <span>{home.projects.subtext}</span>
                </p>
                <p className="text-xs font-medium px-3 py-1.5 rounded-full border border-border w-fit" style={{ color: 'hsl(var(--secondary))' }}>
                  <span>{home.projects.note}</span>
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {home.projects.items.map((item, i) => (
                  <motion.article
                    key={item.id}
                    variants={fadeUp}
                    className="relative rounded-2xl overflow-hidden border border-border group"
                    style={{ background: 'hsl(var(--card))' }}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src={PROJECT_IMAGES[i]}
                        alt={item.title}
                        width={800}
                        height={450}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-[1.03] transition-all duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm border border-border" style={{ background: 'hsl(var(--background) / 0.6)', color: 'hsl(var(--secondary))' }}>
                          <span>{item.category}</span>
                        </span>
                        <span className="text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm border" style={{ background: 'hsl(var(--background) / 0.6)', color: 'hsl(var(--accent))', borderColor: 'hsl(var(--accent) / 0.4)' }}>
                          <span>Demo Project</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 p-7">
                      <h3 className="text-xl font-bold text-foreground">
                        <span>{item.title}</span>
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        <span>{item.description}</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.tech.map((t) => (
                          <span key={t.id} className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-border text-muted-foreground">
                            <span>{t.text}</span>
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => goToService(item.category === 'E-Commerce' ? 'E-Commerce Website Development' : 'Custom Website Development')}
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold w-fit bg-transparent border-none cursor-pointer transition-all hover:gap-2.5"
                        style={{ color: 'hsl(var(--secondary))' }}
                      >
                        <span>View Project</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── WHY CHOOSE US ── */}
        <section className="py-xxl" style={{ background: 'hsl(var(--muted))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-12"
            >
              <motion.div variants={fadeUp} className="flex flex-col gap-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  <span>{home.whyChooseUs.heading}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  <span>{home.whyChooseUs.subtext}</span>
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {home.whyChooseUs.items.map((item, i) => {
                  const Icon = WHY_ICONS[i] ?? Cpu;
                  return (
                    <motion.div
                      key={item.id}
                      variants={fadeUp}
                      className="flex flex-col gap-3 p-7 rounded-2xl border border-border hover:border-primary transition-colors"
                      style={{ background: 'hsl(var(--card))' }}
                    >
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--secondary) / 0.12)' }}>
                        <Icon size={19} style={{ color: 'hsl(var(--secondary))' }} />
                      </div>
                      <h3 className="text-base font-bold text-foreground">
                        <span>{item.title}</span>
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        <span>{item.description}</span>
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section className="py-xxl bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-12"
            >
              <motion.div variants={fadeUp} className="flex flex-col gap-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  <span>{home.process.heading}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  <span>{home.process.subtext}</span>
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {home.process.steps.map((step, i) => (
                  <motion.div
                    key={step.id}
                    variants={fadeUp}
                    className="relative flex flex-col gap-3 p-6 rounded-2xl border border-border"
                    style={{ background: 'hsl(var(--card))' }}
                  >
                    <span className="text-3xl font-black bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] bg-clip-text text-transparent">
                      <span>{step.number}</span>
                    </span>
                    <h3 className="text-sm font-bold text-foreground leading-snug">
                      <span>{step.title}</span>
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <span>{step.description}</span>
                    </p>
                    {i < home.process.steps.length - 1 && (
                      <div className="hidden lg:block absolute top-10 -right-3.5 w-3 h-px" style={{ background: 'hsl(var(--border))' }} aria-hidden="true" />
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section id="testimonials" className="py-xxl" style={{ background: 'hsl(var(--muted))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-12"
            >
              <motion.div variants={fadeUp} className="flex flex-col gap-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  <span>{home.testimonials.heading}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  <span>{home.testimonials.subtext}</span>
                </p>
                <p className="text-xs font-medium px-3 py-1.5 rounded-full border border-border w-fit" style={{ color: 'hsl(var(--secondary))' }}>
                  <span>{home.testimonials.note}</span>
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {home.testimonials.items.map((item) => (
                  <motion.figure
                    key={item.id}
                    variants={fadeUp}
                    className="relative flex flex-col gap-4 sm:gap-5 p-6 sm:p-7 rounded-2xl border border-border"
                    style={{ background: 'hsl(var(--card))' }}
                  >
                    <Quote size={20} aria-hidden="true" style={{ color: 'hsl(var(--primary))' }} />
                    <div className="flex gap-1" role="img" aria-label={`Rated ${item.rating} out of 5`}>
                      {[1, 2, 3, 4, 5].map((n) => {
                        const full = item.rating >= n;
                        const half = !full && item.rating >= n - 0.5;
                        if (full) return <Star key={n} size={14} className="fill-current" style={{ color: 'hsl(var(--warning))' }} />;
                        if (half) return <StarHalf key={n} size={14} className="fill-current" style={{ color: 'hsl(var(--warning))' }} />;
                        return <Star key={n} size={14} style={{ color: 'hsl(var(--border))' }} />;
                      })}
                    </div>
                    <blockquote className="text-sm text-muted-foreground leading-relaxed flex-1">
                      <p>
                        <span>{item.quote}</span>
                      </p>
                    </blockquote>
                    <figcaption className="flex items-center gap-3 pt-4 border-t border-border">
                      <span
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                        style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))' }}
                        aria-hidden="true"
                      >
                        <span>{item.name.charAt(0)}</span>
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-bold text-foreground">
                          <span>{item.name}</span>
                        </span>
                        <span className="text-xs text-muted-foreground">
                          <span>{item.role}</span>
                        </span>
                      </span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-xxl relative overflow-hidden" style={{ background: 'hsl(var(--muted))' }}>
          <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)' }} />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-12"
            >
              <motion.div variants={fadeUp} className="flex flex-col gap-3 max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                  <span className="bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] bg-clip-text text-transparent">
                    <span>{home.contact.heading}</span>
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  <span>{home.contact.subtext}</span>
                </p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
                {/* Enquiry form */}
                <motion.div variants={fadeUp} className="lg:col-span-3">
                  <div className="flex flex-col gap-6 p-6 sm:p-8 rounded-2xl border border-border" style={{ background: 'hsl(var(--card))' }}>
                    <h3 className="text-lg font-bold text-foreground">
                      <span>{home.contact.formTitle}</span>
                    </h3>

                    {status === 'success' ? (
                      <div className="flex flex-col items-center gap-3 py-10 text-center" role="status">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'hsl(var(--primary) / 0.15)' }}>
                          <Check size={24} style={{ color: 'hsl(var(--primary))' }} />
                        </div>
                        <p className="text-sm text-foreground max-w-sm">
                          <span>{home.contact.successText}</span>
                        </p>
                        <button
                          onClick={() => setStatus('idle')}
                          className="text-sm font-semibold underline underline-offset-4 bg-transparent border-none cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span>Send another enquiry</span>
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="ct-name" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                              <span>{home.contact.nameLabel}</span>
                            </label>
                            <input
                              id="ct-name"
                              name="name"
                              type="text"
                              required
                              placeholder="Your full name"
                              className="w-full px-4 py-3.5 rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors bg-transparent"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="ct-email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                              <span>{home.contact.emailLabel}</span>
                            </label>
                            <input
                              id="ct-email"
                              name="email"
                              type="email"
                              required
                              placeholder="you@company.com"
                              className="w-full px-4 py-3.5 rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors bg-transparent"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="ct-phone" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                              <span>{home.contact.phoneLabel}</span>
                            </label>
                            <input
                              id="ct-phone"
                              name="phone"
                              type="tel"
                              required
                              placeholder="+91 ..."
                              className="w-full px-4 py-3.5 rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors bg-transparent"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="ct-service" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                              <span>{home.contact.serviceLabel}</span>
                            </label>
                            <select
                              id="ct-service"
                              name="service"
                              required
                              value={service}
                              onChange={(e) => setService(e.target.value)}
                              className="w-full px-4 py-3.5 rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-primary transition-colors bg-transparent"
                            >
                              <option value="" disabled style={{ background: 'hsl(var(--card))' }}>Select a service…</option>
                              {SERVICE_OPTIONS.map((opt) => (
                                <option key={opt} value={opt} style={{ background: 'hsl(var(--card))' }}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="ct-message" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            <span>{home.contact.messageLabel}</span>
                          </label>
                          <textarea
                            id="ct-message"
                            name="description"
                            rows={5}
                            required
                            placeholder="Tell us about your project — goals, timeline, anything that helps…"
                            className="w-full px-4 py-3.5 rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none bg-transparent"
                          />
                        </div>

                        {status === 'error' && (
                          <p role="alert" className="text-sm" style={{ color: 'hsl(var(--destructive))' }}>
                            <span>{home.contact.errorText}</span>
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="w-full sm:w-fit inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm text-white shadow-lg transition-all hover:opacity-90 disabled:opacity-60 cursor-pointer border-none"
                          style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))' }}
                        >
                          <span>{status === 'sending' ? 'Sending…' : home.contact.submitLabel}</span>
                          <ArrowRight size={16} />
                        </button>
                      </form>
                    )}
                  </div>
                </motion.div>

                {/* Direct contact panel */}
                <motion.div variants={fadeUp} className="lg:col-span-2 flex flex-col gap-5">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-6 rounded-2xl border transition-transform hover:-translate-y-0.5"
                    style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  >
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-[hsl(var(--wa-green))]">
                      <MessageCircle size={20} className="text-white" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-foreground">Chat on WhatsApp</span>
                      <span className="text-xs text-muted-foreground">
                        <span>{home.contact.whatsappDisplay}</span>
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Project Enquiry — Sidveksa')}`}
                    className="flex items-center gap-4 p-6 rounded-2xl border transition-transform hover:-translate-y-0.5"
                    style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  >
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'hsl(var(--primary) / 0.15)' }}>
                      <Mail size={20} style={{ color: 'hsl(var(--primary))' }} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-foreground">Email Us</span>
                      <span className="text-xs text-muted-foreground">
                        <span>{CONTACT_EMAIL}</span>
                      </span>
                    </div>
                  </a>

                  <div className="flex flex-col gap-4 p-6 rounded-2xl border border-border flex-1" style={{ background: 'hsl(var(--card))' }}>
                    <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Direct Lines</h3>
                    <div className="flex flex-col gap-3">
                      {home.contact.phones.map((ph) => (
                        <a key={ph.id} href={`tel:${ph.number}`} className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                          <Phone size={14} />
                          <span>{ph.display}</span>
                        </a>
                      ))}
                      <a href={home.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                        <Instagram size={14} />
                        <span>{home.contact.instagram}</span>
                      </a>
                    </div>
                    <p className="text-xs text-muted-foreground mt-auto pt-3 border-t border-border">
                      <span>We reply within 24 hours on business days.</span>
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

;window.__airoRenderReceipts?.evaluated("/src/pages/index.tsx","8c9bc722e61b737fa43e9b16beccde5a944af5bc04fdd34aa9fd233325779cc6");