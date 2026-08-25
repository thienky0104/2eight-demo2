import { useRef, useEffect, lazy, Suspense } from 'react';
import gsap from 'gsap';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import BeforeAfter from '@/components/BeforeAfter';
import VideoShowcase from '@/components/VideoShowcase';
import FloatingContact from '@/components/FloatingContact';

const HairGallery = lazy(() => import('@/components/HairGallery'));
const AboutSalon = lazy(() => import('@/components/AboutSalon'));
const ServicesPricing = lazy(() => import('@/components/ServicesPricing'));
const Stylists = lazy(() => import('@/components/Stylists'));
const BookingCTA = lazy(() => import('@/components/BookingCTA'));
const Testimonials = lazy(() => import('@/components/Testimonials'));
const MapSection = lazy(() => import('@/components/MapSection'));
const Faq = lazy(() => import('@/components/Faq'));
const Footer = lazy(() => import('@/components/Footer'));

/**
 * No intro reveal animation in this demo - the page lands straight on the
 * Hero video, no title/portal timeline, no overlay mask.
 */
function App() {
  const heroRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);

  // Reveal the floating contact widget after the user's first interaction
  // (scroll, mouse move, click, or touch). Fades in once, then stays visible.
  useEffect(() => {
    if (!floatingRef.current) return;

    const el = floatingRef.current;
    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      gsap.to(el, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.4,
        ease: 'power2.out',
      });
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener('scroll', reveal);
      window.removeEventListener('mousemove', reveal);
      window.removeEventListener('click', reveal);
      window.removeEventListener('touchstart', reveal);
      window.removeEventListener('touchmove', reveal);
      window.removeEventListener('wheel', reveal);
      window.removeEventListener('keydown', reveal);
    };

    const opts: AddEventListenerOptions = { passive: true };

    window.addEventListener('scroll', reveal, opts);
    window.addEventListener('mousemove', reveal, opts);
    window.addEventListener('click', reveal, opts);
    window.addEventListener('touchstart', reveal, opts);
    window.addEventListener('touchmove', reveal, opts);
    window.addEventListener('wheel', reveal, opts);
    window.addEventListener('keydown', reveal, opts);

    return cleanup;
  }, []);

  return (
    <div className="min-h-screen bg-[#131313] text-[#e2e2e2]">
      <Nav ref={navRef} heroRef={heroRef} />

      <main>
        <Hero ref={heroRef} />
        <BeforeAfter />
        <VideoShowcase />
        <Suspense fallback={<div className="min-h-[50vh] bg-[#FAF8F5]" />}>
          <HairGallery />
          <AboutSalon />
          <ServicesPricing />
          <Stylists />
          <BookingCTA />
          <Testimonials />
          <MapSection />
          <Faq />
          <Footer />
        </Suspense>
      </main>

      <FloatingContact ref={floatingRef} />
    </div>
  );
}

export default App;
