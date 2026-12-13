import { home } from 'virtual:content';
import { Mail, Phone, Instagram, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, DEFAULT_WA_MESSAGE } from '@/lib/sidveksa-constants';

const SERVICE_NAMES = [
  'Custom Website Development',
  'E-Commerce Development',
  'AI Integration & Automation',
  'API Integration',
  'UI/UX Design',
  'Hosting & Deployment',
];

export default function Footer() {
  const handleNav = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_WA_MESSAGE)}`;

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1: Brand */}
          <div className="flex flex-col gap-4">
            <img
              src="/airo-assets/images/logo/horizontal.jpg"
              alt="Sidveksa"
              className="block h-auto max-h-10 w-auto max-w-[140px] object-contain self-start"
              loading="lazy"
            />
            <p className="text-sm text-muted-foreground leading-relaxed">
              <span>Sidveksa Webcraft Studio — a technology-driven digital agency for websites, e-commerce, AI integrations and business automation.</span>
            </p>
            <div className="flex gap-3 mt-2">
              <a
                href={home.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sidveksa on Instagram"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Sidveksa on WhatsApp"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href={`mailto:${home.contact.email}`}
                aria-label="Email Sidveksa"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Navigation</h3>
            <nav aria-label="Footer links" className="flex flex-col gap-3">
              {['#top', '#services', '#about', '#projects', '#contact'].map((href, i) => (
                <button
                  key={href}
                  onClick={() => handleNav(href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left bg-transparent border-none cursor-pointer w-fit"
                >
                  {['Home', 'Services', 'About Us', 'Projects', 'Contact'][i]}
                </button>
              ))}
            </nav>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Services</h3>
            <nav aria-label="Footer services" className="flex flex-col gap-3">
              {SERVICE_NAMES.map((name) => (
                <button
                  key={name}
                  onClick={() => handleNav('#services')}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left bg-transparent border-none cursor-pointer w-fit"
                >
                  <span>{name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Contact</h3>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${home.contact.email}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail size={14} />
                <span>{home.contact.email}</span>
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <MessageCircle size={14} />
                <span>{home.contact.whatsappDisplay}</span>
              </a>
              {home.contact.phones.map((ph) => (
                <a
                  key={ph.id}
                  href={`tel:${ph.number}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone size={14} />
                  <span>{ph.display}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            <span>© 2026 Sidveksa Webcraft Studio. All rights reserved.</span>
          </p>
          <button
            onClick={() => handleNav('#contact')}
            className="text-xs font-semibold bg-transparent border-none cursor-pointer transition-opacity hover:opacity-80"
            style={{ color: 'hsl(var(--secondary))' }}
          >
            <span>Let's build something amazing together →</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

;window.__airoRenderReceipts?.evaluated("/src/layouts/parts/Footer.tsx","6b7fbb9207a0e80156a885d92193c82714713b94186731da6e655a49467c5495");