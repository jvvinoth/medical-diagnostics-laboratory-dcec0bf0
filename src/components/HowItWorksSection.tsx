import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../lib/siteContent';

export const HowItWorksSection: React.FC = () => {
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
      id="how-it-works"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2
            className={`font-playfair text-4xl md:text-5xl font-bold text-primary mb-6 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {siteContent.howItWorks.headline}
          </h2>
          <p
            className={`text-xl text-text-muted transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {siteContent.howItWorks.subtext}
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-border z-0" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {siteContent.howItWorks.steps.map((step, index) => (
              <div
                key={index}
                className={`flex flex-col items-center text-center transition-all duration-600 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                {/* Number Circle */}
                <div className="relative z-10 w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white text-3xl font-bold mb-6 shadow-lg">
                  {step.number}
                </div>

                {/* Step Title */}
                <h3 className="text-2xl font-playfair font-semibold text-primary mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted leading-relaxed max-w-xs mb-4">
                  {step.description}
                </p>

                {/* Metadata */}
                <p className="text-sm text-accent font-medium">
                  {step.metadata}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
