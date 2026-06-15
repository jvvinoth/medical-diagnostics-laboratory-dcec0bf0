import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Clock, Mail, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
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
      id="contact"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`font-playfair text-4xl md:text-5xl font-bold text-primary mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {siteContent.contact.headline}
          </h2>
          <p
            className={`text-xl text-text-muted max-w-2xl mx-auto transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {siteContent.contact.subtext}
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {siteContent.contact.locations.map((location, index) => (
            <div
              key={index}
              className={`bg-white border border-border rounded-2xl p-8 hover:border-primary/30 hover:shadow-xl transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Location Name */}
              <h3 className="text-xl font-playfair font-semibold text-primary mb-4">
                {location.name}
              </h3>

              {/* Address */}
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-text-muted text-sm">
                  <p>{location.address}</p>
                  <p>{location.city}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 mb-4">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href={`tel:${location.phone}`}
                  className="text-text-muted text-sm hover:text-accent transition-colors"
                >
                  {location.phone}
                </a>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-text-muted text-sm">
                  {location.hours.map((hour, hourIndex) => (
                    <p key={hourIndex}>{hour}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map Placeholder */}
        <div
          className={`bg-surface border border-border rounded-2xl overflow-hidden mb-16 transition-all duration-600 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="aspect-[21/9] bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-accent mx-auto mb-3 opacity-50" />
              <p className="text-text-muted">Interactive map integration</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div
          className={`bg-white border border-border rounded-2xl p-8 md:p-12 text-center transition-all duration-600 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="font-playfair text-3xl font-bold text-primary mb-6">
            {siteContent.contact.cta.headline}
          </h3>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
            {/* WhatsApp Button */}
            <a
              href={`https://wa.me/${siteContent.contact.cta.whatsapp.number.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
            >
              <MessageCircle size={20} />
              {siteContent.contact.cta.whatsapp.text}
            </a>

            {/* Email Button */}
            <a
              href={`mailto:${siteContent.contact.cta.email}`}
              className="inline-flex items-center gap-2 bg-primary hover:bg-secondary text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
            >
              <Mail size={20} />
              Email Us
            </a>
          </div>

          <p className="text-text-muted">
            {siteContent.contact.cta.bookingText}
          </p>
        </div>
      </div>
    </section>
  );
};
