'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-muted rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
              </svg>
            </div>
            <h1 className="heading-serif text-2xl text-primary">
              Our Love Story
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-foreground/70 hover:text-primary transition-colors text-serif"
            >
              Our Journey
            </a>
            <a
              href="#"
              className="text-foreground/70 hover:text-primary transition-colors text-serif"
            >
              Forever
            </a>
          </nav>

          <div className="text-sm text-foreground/60 text-serif">
            <span className="hidden sm:inline">February 14 • ❤️</span>
          </div>
        </div>
      </div>
    </header>
  );
}
