import React, { useEffect, useRef, useState } from 'react';
import { Check, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const PackagesSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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
      id="packages"
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className={`text-accent uppercase tracking-wider text-sm font-semibold mb-3 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {siteContent.packages.overline}
          </p>
          <h2
            className={`font-playfair text-4xl md:text-5xl font-bold text-primary mb-4 transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {siteContent.packages.headline}
          </h2>
          <p
            className={`text-xl text-text-muted max-w-2xl mx-auto transition-all duration-600 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {siteContent.packages.subtext}
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {siteContent.packages.featured.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-surface border rounded-2xl p-8 transition-all duration-600 hover:-translate-y-2 hover:shadow-2xl ${
                pkg.popular
                  ? 'border-accent shadow-xl scale-105 md:scale-110'
                  : 'border-border hover:border-primary/30'
              } ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5 shadow-lg">
                  <Star size={14} fill="currentColor" />
                  Most Popular
                </div>
              )}

              {/* Package Header */}
              <div className="mb-6 pb-6 border-b border-border">
                <h3 className="text-2xl font-playfair font-semibold text-primary mb-2">
                  {pkg.name}
                </h3>
                <p className="text-text-muted text-sm mb-4">
                  {pkg.tagline}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">
                    {pkg.price}
                  </span>
                  <span className="text-text-muted text-sm">
                    {pkg.period}
                  </span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-text-muted text-sm leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#hero"
                className={`block w-full text-center font-semibold py-3.5 rounded-full transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-accent hover:bg-accent/90 text-white shadow-md hover:shadow-lg'
                    : 'bg-primary/10 hover:bg-primary hover:text-white text-primary border border-primary/20'
                }`}
              >
                {pkg.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
