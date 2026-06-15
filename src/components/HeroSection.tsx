import React, { useState, useEffect } from 'react';
import { Clock, Shield, Award, ChevronDown } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const [selectedTest, setSelectedTest] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Booking submitted');
  };

  const iconMap = {
    Clock: Clock,
    Shield: Shield,
    Award: Award
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 md:pt-32 pb-20 bg-background overflow-hidden"
    >
      {/* Background gradient overlay */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          background: 'radial-gradient(circle at top right, rgba(212, 175, 55, 0.08), transparent 60%)'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content (60%) */}
          <div className="lg:col-span-3">
            {/* Overline Badge */}
            <div
              className={`inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Clock className="w-4 h-4" />
              {siteContent.hero.badge.text}
            </div>

            {/* Headline */}
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-primary leading-none tracking-tight mb-6">
              <span
                className={`block transition-all duration-500 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                {siteContent.hero.headline.line1}
              </span>
              <span
                className={`block transition-all duration-500 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                {siteContent.hero.headline.line2}
                <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  {siteContent.hero.headline.highlight}
                </span>
                {siteContent.hero.headline.suffix}
              </span>
            </h1>

            {/* Subtext */}
            <p
              className={`text-xl text-text-muted leading-relaxed mb-8 max-w-xl transition-all duration-500 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {siteContent.hero.subtext}
            </p>

            {/* Trust Row */}
            <div
              className={`flex flex-wrap gap-6 transition-all duration-500 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {siteContent.hero.trustBadges.map((badge, index) => {
                const IconComponent = iconMap[badge.icon as keyof typeof iconMap];
                return (
                  <div key={index} className="flex items-center gap-2 text-sm text-text-muted">
                    <IconComponent className="w-5 h-5 text-accent" />
                    <span className="font-medium">{badge.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Booking Form (40%) */}
          <div
            className={`lg:col-span-2 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-border">
              <h2 className="text-2xl font-playfair font-bold text-primary mb-6">
                {siteContent.hero.bookingForm.title}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Test Type Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    {siteContent.hero.bookingForm.fields.testType.label}
                  </label>
                  <div className="relative">
                    <select
                      value={selectedTest}
                      onChange={(e) => setSelectedTest(e.target.value)}
                      className="w-full px-4 py-3 border border-border rounded-xl appearance-none bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all cursor-pointer"
                      required
                    >
                      <option value="">Choose a test...</option>
                      {siteContent.hero.bookingForm.fields.testType.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
                  </div>
                </div>

                {/* Date Picker */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    {siteContent.hero.bookingForm.fields.date.label}
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-border rounded-xl text-text focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    required
                  />
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-sm font-medium text-text mb-3">
                    {siteContent.hero.bookingForm.fields.timeSlot.label}
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {siteContent.hero.bookingForm.fields.timeSlot.options.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                          selectedTime === time
                            ? 'bg-accent text-white shadow-md'
                            : 'bg-background text-text border border-border hover:border-accent'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name Input */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    {siteContent.hero.bookingForm.fields.name.label}
                  </label>
                  <input
                    type="text"
                    placeholder={siteContent.hero.bookingForm.fields.name.placeholder}
                    className="w-full px-4 py-3 border border-border rounded-xl text-text placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    required
                  />
                </div>

                {/* Phone Input */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    {siteContent.hero.bookingForm.fields.phone.label}
                  </label>
                  <input
                    type="tel"
                    placeholder={siteContent.hero.bookingForm.fields.phone.placeholder}
                    className="w-full px-4 py-3 border border-border rounded-xl text-text placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                >
                  {siteContent.hero.bookingForm.submitButton}
                </button>

                {/* Helper Text */}
                <p className="text-sm text-text-muted text-center mt-4 cursor-pointer hover:text-accent transition-colors">
                  {siteContent.hero.bookingForm.helpText}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <ChevronDown className="w-6 h-6 text-text-muted" />
      </div>
    </section>
  );
};
