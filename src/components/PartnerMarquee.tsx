import type { PartnerItem } from '@/lib/siteContent';
import { Image } from '@/components/ui/image';

const coloredLogos = [
  { name: 'Helsana', url: '/partners/marquee/helsana.webp' },
  { name: 'Generali', url: '/partners/marquee/generali.webp' },
  { name: 'La Mobiliare', url: '/partners/marquee/la-mobiliare.webp' },
  { name: 'Groupe Mutuel', url: '/partners/marquee/groupe-mutuel.webp' },
  { name: 'CSS', url: '/partners/marquee/css.webp' },
  { name: 'Atradius', url: '/partners/marquee/atradius.webp' },
  { name: 'Zurich', url: '/partners/marquee/zurich.webp' },
  { name: 'Concordia', url: '/partners/marquee/concordia.webp' },
  { name: 'PAX', url: '/partners/marquee/pax.webp' },
  { name: 'BancaStato', url: '/partners/marquee/bancastato.webp' },
  { name: 'Liechtenstein Life', url: '/partners/marquee/liechtenstein-life.webp' },
  { name: 'Visana', url: '/partners/marquee/visana.webp' },
  { name: 'Unipol', url: '/partners/marquee/unipol.webp' },
  { name: 'Euler Hermes', url: '/partners/marquee/euler-hermes.webp' },
  { name: 'Helvetia', url: '/partners/marquee/helvetia.webp' },
  { name: 'SUVA', url: '/partners/marquee/suva.webp' },
  { name: 'Allianz', url: '/partners/marquee/allianz.webp' },
  { name: 'OKK', url: '/partners/marquee/okk.webp' },
  { name: 'Vaudoise', url: '/partners/marquee/vaudoise.webp' },
  { name: 'AXA', url: '/partners/marquee/axa.webp' },
  { name: 'Swiss Life', url: '/partners/marquee/swiss-life.webp' },
  { name: 'HDI', url: '/partners/marquee/hdi.webp' },
  { name: 'Coface', url: '/partners/marquee/coface.webp' },
];

function PartnerLogo({ logo, duplicate = false }: { logo: { name: string; url: string }; duplicate?: boolean }) {
  return (
    <div className="flex items-center justify-center flex-shrink-0" aria-hidden={duplicate ? 'true' : undefined}>
      <Image
        src={logo.url}
        alt={duplicate ? '' : logo.name}
        width={120}
        height={60}
        className="h-16 w-auto object-contain"
      />
    </div>
  );
}

export default function PartnerMarquee() {
  return (
    <div className="w-full overflow-hidden bg-white" aria-label="Partner MV Consulenze">
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          animation: scroll-left 25s linear infinite;
          gap: 3rem;
          padding: 2rem 0;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="marquee-track">
        {coloredLogos.map((logo) => (
          <PartnerLogo logo={logo} key={`a-${logo.name}`} />
        ))}
        {coloredLogos.map((logo) => (
          <PartnerLogo logo={logo} duplicate key={`b-${logo.name}`} />
        ))}
      </div>
    </div>
  );
}
