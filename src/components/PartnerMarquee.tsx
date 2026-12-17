import type { PartnerItem } from '@/lib/siteContent';
import { Image } from '@/components/ui/image';

const coloredLogos = [
  { name: 'Helsana', url: '/partners/marquee/helsana.png' },
  { name: 'Generali', url: '/partners/marquee/generali.webp' },
  { name: 'La Mobiliare', url: '/partners/marquee/la-mobiliare.png' },
  { name: 'Groupe Mutuel', url: '/partners/marquee/groupe-mutuel.png' },
  { name: 'CSS', url: '/partners/marquee/css.png' },
  { name: 'Atradius', url: '/partners/marquee/atradius.webp' },
  { name: 'Zurich', url: '/partners/marquee/zurich.png' },
  { name: 'Concordia', url: '/partners/marquee/concordia.png' },
  { name: 'PAX', url: '/partners/marquee/pax.png' },
  { name: 'BancaStato', url: '/partners/marquee/bancastato.png' },
  { name: 'Liechtenstein Life', url: '/partners/marquee/liechtenstein-life.png' },
  { name: 'Visana', url: '/partners/marquee/visana.webp' },
  { name: 'Unipol', url: '/partners/marquee/unipol.png' },
  { name: 'Euler Hermes', url: '/partners/marquee/euler-hermes.png' },
  { name: 'Helvetia', url: '/partners/marquee/helvetia.png' },
  { name: 'SUVA', url: '/partners/marquee/suva.png' },
  { name: 'Allianz', url: '/partners/marquee/allianz.png' },
  { name: 'OKK', url: '/partners/marquee/okk.png' },
  { name: 'Vaudoise', url: '/partners/marquee/vaudoise.png' },
  { name: 'AXA', url: '/partners/marquee/axa.png' },
  { name: 'Swiss Life', url: '/partners/marquee/swiss-life.png' },
  { name: 'HDI', url: '/partners/marquee/hdi.png' },
  { name: 'Coface', url: '/partners/marquee/coface.png' },
];

function PartnerLogo({ logo, duplicate = false }: { logo: { name: string; url: string }; duplicate?: boolean }) {
  return (
    <div className="flex items-center justify-center flex-shrink-0" aria-hidden={duplicate ? 'true' : undefined}>
      <Image
        src={logo.url}
        alt={duplicate ? '' : logo.name}
        loading="eager"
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
