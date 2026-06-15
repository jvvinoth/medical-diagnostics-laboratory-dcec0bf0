import React, { useEffect, useRef, useState } from 'react';
import { Droplet, TestTube, HeartPulse, Microscope, Building2, Clock4, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Droplet,
  TestTube,
  HeartPulse,
  Microscope,
  Building2,
  Clock4
};

export const ServicesSection: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(
    new Array(siteContent.services.cards.length).fill(false)
  );
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger the card animations
            siteContent.services.cards.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => {
                  const newVisible = [...prev];
                  newVisible[index] = true;
                  return newVisible;
                });
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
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

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-wider text-sm font-semibold mb-3">
            {siteContent.services.overline}
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.services.headline}
          </h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            {siteContent.services.subtext}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.services.cards.map((card, index) => {
            const IconComponent = iconMap[card.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className={`bg-surface border border-border rounded-2xl p-8 hover:border-primary/30 hover:shadow-xl transition-all duration-500 group cursor-pointer ${
                  visibleCards[index]
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Icon Container */}
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <IconComponent className="text-primary group-hover:text-accent transition-colors" size={28} />
                </div>

                {/* Card Title */}
                <h3 className="text-2xl font-playfair font-semibold text-primary mb-3">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted leading-relaxed mb-4">
                  {card.description}
                </p>

                {/* Link */}
                <a
                  href="#hero"
                  className="text-accent font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  {card.link}
                  <ArrowRight size={16} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
