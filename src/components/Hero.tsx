import { forwardRef } from 'react';

/**
 * Fullscreen looping video background - pure video, no text overlay, so
 * the video is fully visible on both mobile and desktop. Only the Nav
 * (rendered in App.tsx, positioned above this section) sits on top of it.
 *
 * Sizing matches the trieusalon reference project: a contained
 * `aspect-video` banner on mobile, full `h-screen` on desktop.
 */
const HERO_VIDEO_SRC =
  'https://res.cloudinary.com/gdcc1lu9/video/upload/v1787653176/Background_Video.mp4';
const HERO_VIDEO_POSTER =
  'https://res.cloudinary.com/gdcc1lu9/video/upload/so_0,f_jpg,q_auto,w_1600/v1787653176/Background_Video.jpg';

const Hero = forwardRef<HTMLElement>((_props, ref) => {
  return (
    <section
      ref={ref}
      className="relative aspect-video w-full overflow-hidden bg-[#1c1612] md:aspect-auto md:h-screen"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={HERO_VIDEO_POSTER}
        src={HERO_VIDEO_SRC}
        aria-label="Không gian 2Eight Hair Studio"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
