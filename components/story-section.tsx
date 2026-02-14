'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface StorySectionProps {
  image: string;
  title: string;
  description: string;
  imagePosition: 'left' | 'right';
  delay?: number;
}

export default function StorySection({
  image,
  title,
  description,
  imagePosition,
  delay = 0,
}: StorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const animationClass = imagePosition === 'left' ? 'animate-slide-in-left' : 'animate-slide-in-right';
  const shouldAnimate = isVisible ? animationClass : 'opacity-0';

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center py-20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 right-5 w-24 h-24 bg-primary opacity-5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-5 w-32 h-32 bg-muted opacity-5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
            imagePosition === 'right' ? 'md:flex-row-reverse' : ''
          }`}
        >
          {/* Image */}
          <div
            className={`${shouldAnimate} transition-all duration-1000 ${
              imagePosition === 'right' ? 'md:order-2' : 'md:order-1'
            }`}
            style={{
              transitionDelay: isVisible ? `${delay}ms` : '0ms',
            }}
          >
            <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Decorative frame */}
              <div className="absolute inset-0 border-4 border-primary/20 rounded-2xl pointer-events-none" />
            </div>
          </div>

          {/* Text Content */}
          <div
            className={`animate-float-in ${imagePosition === 'right' ? 'md:order-1' : 'md:order-2'}`}
            style={{
              animationDelay: isVisible ? `${delay + 200}ms` : '0ms',
            }}
          >
            {/* Decorative element */}
            <div className="flex gap-1 mb-6">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <div className="w-2 h-2 bg-muted rounded-full" />
              <div className="w-2 h-2 bg-primary rounded-full" />
            </div>

            <h2 className="heading-serif text-4xl md:text-5xl text-primary mb-6 text-balance leading-tight">
              {title}
            </h2>

            <div className="prose prose-lg text-foreground/80 space-y-4">
              {description.split('\n').map((paragraph, index) => (
                <p key={index} className="text-serif text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Decorative divider */}
            <div className="mt-8 flex items-center gap-4">
              <div className="h-1 w-12 bg-gradient-to-r from-primary to-muted rounded-full" />
              <div className="w-3 h-3 bg-primary rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
