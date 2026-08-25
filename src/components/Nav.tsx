import { forwardRef, useEffect, useState, type RefObject } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'THAY ĐỔI', href: '#thay-doi' },
  { label: 'VIDEO', href: '#video' },
  { label: 'LOOKBOOK', href: '#lookbook' },
  { label: 'VỀ 2E', href: '#ve-2e' },
  { label: 'DỊCH VỤ', href: '#services-pricing' },
  { label: 'STYLIST', href: '#stylist' },
  { label: 'LIÊN HỆ', href: '#lien-he' },
  { label: 'CÂU HỎI', href: '#faq' }
];

const LOGO_SRC =
  'https://res.cloudinary.com/gdcc1lu9/image/upload/f_auto,q_auto,w_120/v1787628623/456410587_122099543564485810_8253999569345410244_n.jpg';

/**
 * Scrolls to a section by id without ever touching the URL (no `#hash`
 * appended, no history entry) - unlike a plain anchor `<a href="#id">`,
 * which the browser updates the address bar for automatically. Used by
 * every nav link (desktop, mobile) and the logo so the address bar always
 * stays on the bare domain, whatever the user clicks.
 */
function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

interface NavProps {
  heroRef: RefObject<HTMLElement | null>;
}

/**
 * On mobile the nav sits in normal flow (`sticky top-0`) with its solid
 * dark container always visible - navbar first, hero video banner right
 * below it.
 *
 * On desktop the nav is `fixed` and has no visible container at all while
 * the Hero is in view (`insideHero`): only the logo/links/phone/CTA float
 * over the video, so the video reads edge-to-edge. Once the user scrolls
 * past the Hero, the dark container fades back in behind the nav content.
 */
const Nav = forwardRef<HTMLElement, NavProps>(({ heroRef }, ref) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [insideHero, setInsideHero] = useState(true);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInsideHero(entry.isIntersecting),
      { threshold: 0.05 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroRef]);

  return (
    <>
      <nav
        ref={ref}
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
        className="sticky top-0 z-[100] flex w-full items-center justify-between px-5 py-6 md:fixed md:left-0 md:px-16"
      >
        <div
          className={`absolute inset-0 -z-10 border-b border-white/10 bg-[#1c1612] backdrop-blur-xl transition-opacity duration-500 md:bg-[#1c1612]/80 ${insideHero ? 'md:opacity-0' : 'md:opacity-100'}`}
          aria-hidden="true"
        />

        <div className="relative">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center hover:opacity-80 transition-opacity"
            aria-label="2Eight Hair Studio - Về đầu trang"
          >
            <img
              src={LOGO_SRC}
              alt="2Eight Hair Studio"
              className="h-9 w-9 rounded-full object-cover ring-1 ring-white/15 md:h-10 md:w-10"
            />
          </a>
        </div>

        <div className="relative hidden md:flex items-center gap-0.5 lg:gap-1.5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href.slice(1));
              }}
              className="text-[#e2e2e2]/70 hover:text-[#e2e2e2] hover:bg-white/5 transition-all duration-300 py-2 px-2 lg:px-3 rounded text-[11px] lg:text-[12px] tracking-[0.05em] font-medium uppercase whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="relative hidden md:flex md:items-center md:gap-5">
          <a
            href="tel:0961074024"
            aria-label="Gọi 2Eight Hair Studio: 0961 074 024"
            className="text-[#e2e2e2]/70 hover:text-[#e2e2e2] transition-colors duration-300 text-[12px] tracking-[0.05em] font-medium whitespace-nowrap"
          >
            0961 074 024
          </a>
          <a href="https://zalo.me/0961074024" target="_blank" rel="noopener noreferrer" className="text-[#1c1612] bg-white px-6 py-3 hover:bg-white/90 transition-colors duration-300 uppercase tracking-[0.15em] text-[12px] font-medium active:scale-95 whitespace-nowrap">
            ĐẶT LỊCH
          </a>
        </div>

        <button
          className="relative md:hidden text-white"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Mở menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[99] bg-[#1c1612] flex flex-col items-center justify-center gap-8 pt-24">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                scrollToSection(link.href.slice(1));
              }}
              className="text-white/80 hover:text-white transition-colors text-[12px] uppercase tracking-[0.2em]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
});

Nav.displayName = 'Nav';

export default Nav;
