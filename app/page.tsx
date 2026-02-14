'use client';

import { useEffect, useState } from 'react';
import StorySection from '@/components/story-section';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative overflow-hidden">
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary via-muted to-primary z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      <Header />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-secondary to-background pt-20">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary opacity-10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-muted opacity-20 rounded-full blur-3xl animate-pulse" />

        <div className="relative z-10 text-center px-4 md:px-8 animate-float-in">
          <h1 className="heading-serif text-5xl md:text-7xl text-primary mb-4 text-balance">
            A Story of Love
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 font-serif mb-8 text-balance">
            Our journey together, written in moments
          </p>
          <div className="inline-block">
            <svg
              className="w-6 h-6 text-primary animate-bounce"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5.951-1.429 5.951 1.429a1 1 0 001.169-1.409l-7-14z" />
            </svg>
          </div>
        </div>
      </section>

      {/* Story Chapter 1 */}
      <StorySection
        image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-vsCkUUiMZoujq82t8BenWSLYD5f5zs.jpeg"
        title="The Beauty I Found"
        description={`From the moment I saw you, Anushka, something in my world quietly changed. It’s not just that you’re beautiful—there’s a warmth in your smile and a grace in the way you carry yourself that stays with me. Before you, I didn’t even realize what I was missing; now it feels like life has more color, more meaning. You’re the kind of person I once only imagined, and I’m grateful every day that you’re real and in my life.`}
        imagePosition="left"
        delay={200}
      />

      {/* Story Chapter 2 */}
      <StorySection
        image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Xi1XMl0NFdh95P7gp0dtIbTRjeRyMm.png"
        title="May 26th - The Day Everything Changed"
        description={`May 26th is a date I’ll never forget—the day you found the courage to share what was in your heart. I still remember the sincerity in your voice and how real that moment felt. It wasn’t just a confession; it was the start of something meaningful for both of us. Since then, it feels like we’ve been walking the same path, finding comfort, strength, and a sense of home in each other.`}
        imagePosition="right"
        delay={300}
      />

      {/* Story Chapter 3 */}
      <StorySection
        image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-eu3M1ltOVYqS2qiUOSUla2BTfmuEZT.png"
        title="Silly Hearts, Perfect Match"
        description={`We’re wonderfully silly together, and I love that about us. You make me laugh at the most unexpected moments, and the little jokes and nonsense we share mean more to me than anyone else could understand.

But what we have isn’t just fun—it’s something deeper. Being with you feels easy and natural, like we simply fit. You bring out the best in me, and even the quiet moments we share feel warm and comforting.

I’ve treasured every laugh and every memory we’ve made so far, and I can’t help looking forward to all the moments still waiting for us.`}
        imagePosition="left"
        delay={400}
      />

      {/* Story Chapter 4 */}
      <StorySection
        image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-PyMxUb9uTjygF6tyq8Mr6JQxm3nKLU.png"
        title="A Promise Forever"
        description={`I promise to stand by you through every season of life—through joy and through struggle. I’ll listen to your dreams and fears, support you as you grow, and keep growing alongside you.

I will choose kindness, honesty, and love every day, even when it isn’t easy. I’ll hold your hand when life feels heavy, celebrate your victories, and be there when you need strength.

Most of all, I promise to keep choosing you, again and again, for all the days to come. You are my greatest yes, Anushka, and I choose you—always.`}
        imagePosition="right"
        delay={500}
      />

      <Footer />
    </main>
  );
}
