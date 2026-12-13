import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, DEFAULT_WA_MESSAGE } from '@/lib/sidveksa-constants';

/**
 * Floating WhatsApp enquiry button, mounted site-wide from RootLayout.
 * Opens WhatsApp with a pre-filled enquiry message to the studio's number.
 */
export default function FloatingWhatsApp() {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_WA_MESSAGE)}`;

  return (
    <motion.a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sidveksa on WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.8, ease: 'easeOut' }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-20 pointer-events-none bg-[hsl(var(--wa-green))]"
        aria-hidden="true"
      />

      {/* Button */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[hsl(var(--wa-green))] shadow-lg border border-[hsl(var(--wa-green))]/50 transition-colors">
        <MessageCircle size={24} className="text-white" />
      </span>

      {/* Tooltip (desktop) */}
      <span className="hidden md:flex absolute right-full mr-3 top-1/2 -translate-y-1/2 items-center whitespace-nowrap px-3.5 py-2 rounded-lg text-xs font-semibold text-foreground border border-border bg-card opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none shadow-lg">
        <span>Chat with us on WhatsApp</span>
      </span>
    </motion.a>
  );
}

;window.__airoRenderReceipts?.evaluated("/src/components/FloatingWhatsApp.tsx","232dc5bb86b38d2f07978ef280574b72f68f5394c4b64cbc639e72734094c1c0");