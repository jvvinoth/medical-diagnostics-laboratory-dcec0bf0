/**
 * Medical Diagnostics Laboratory - Site Content
 * All copy, metadata, and structured data for the website
 */

export const siteContent = {
  meta: {
    title: "Medical Diagnostics Laboratory | Fast, Accurate Lab Results",
    description: "Comprehensive diagnostic testing with online booking convenience. CAP accredited laboratory offering blood work, urinalysis, health screenings, and pathology services. Results in 24-48 hours.",
    keywords: "medical laboratory, diagnostic testing, blood work, urinalysis, health screening, pathology services, lab results, online booking"
  },

  header: {
    logo: "MedLab",
    nav: [
      { label: "Services", href: "#services" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Packages", href: "#packages" },
      { label: "Accreditation", href: "#accreditation" },
      { label: "Contact", href: "#contact" }
    ],
    cta: {
      text: "Book Now",
      href: "#hero"
    }
  },

  hero: {
    badge: {
      icon: "Clock",
      text: "Results in 24-48 hours"
    },
    headline: {
      line1: "Fast, Accurate Lab Results.",
      line2: "Book Online in ",
      highlight: "60 Seconds",
      suffix: "."
    },
    subtext: "Comprehensive diagnostic testing with online booking convenience. Physician-referred or direct-access — get your results when you need them, without the wait.",
    trustBadges: [
      { icon: "Shield", text: "CAP Accredited Laboratory" },
      { icon: "Award", text: "ISO 15189 Certified" },
      { icon: "Clock", text: "Extended Walk-In Hours" }
    ],
    bookingForm: {
      title: "Book Your Test",
      fields: {
        testType: {
          label: "Select Test Type",
          options: [
            "Blood Work",
            "Urinalysis",
            "Health Screening",
            "Corporate Package"
          ]
        },
        date: {
          label: "Preferred Date",
          placeholder: "Select date"
        },
        timeSlot: {
          label: "Preferred Time",
          options: ["Morning", "Afternoon", "Evening"]
        },
        name: {
          label: "Full Name",
          placeholder: "Enter your full name"
        },
        phone: {
          label: "Phone Number",
          placeholder: "Enter your phone number"
        }
      },
      submitButton: "Book Appointment →",
      helpText: "Need help? WhatsApp us now →"
    }
  },

  services: {
    overline: "Our Testing Services",
    headline: "Comprehensive Diagnostic Testing",
    subtext: "From routine blood work to specialized panels — all backed by accredited laboratory standards.",
    cards: [
      {
        icon: "Droplet",
        title: "Routine Blood Work",
        description: "Complete blood count, metabolic panels, lipid profiles, and glucose testing. Physician requisition required.",
        link: "Book this test →"
      },
      {
        icon: "TestTube",
        title: "Urinalysis & Culture",
        description: "Comprehensive urine testing including microscopy and bacterial culture for infection diagnosis.",
        link: "Book this test →"
      },
      {
        icon: "HeartPulse",
        title: "Health Screening Packages",
        description: "Executive health checks, pre-employment medicals, and annual wellness panels. No referral needed.",
        link: "Book this test →"
      },
      {
        icon: "Microscope",
        title: "Pathology Services",
        description: "Tissue analysis, biopsy evaluation, and specialized pathology for diagnostic confirmation.",
        link: "Book this test →"
      },
      {
        icon: "Building2",
        title: "Corporate Wellness",
        description: "Bulk screening contracts for workplace health programs. Custom panel design available.",
        link: "Book this test →"
      },
      {
        icon: "Clock4",
        title: "Walk-In Collection",
        description: "No-appointment blood collection during extended hours. Bring your requisition form.",
        link: "Book this test →"
      }
    ]
  },

  howItWorks: {
    headline: "Get Your Results in 3 Simple Steps",
    subtext: "From online booking to digital results — we've streamlined every step.",
    steps: [
      {
        number: 1,
        title: "Book Online",
        description: "Select your test, choose a time slot, and complete registration in under 60 seconds. No phone calls required.",
        metadata: "Takes 1 minute"
      },
      {
        number: 2,
        title: "Visit Our Lab",
        description: "Walk in during your scheduled slot or visit us any time during extended hours. Fast, professional sample collection.",
        metadata: "5-10 minute visit"
      },
      {
        number: 3,
        title: "Get Digital Results",
        description: "Receive secure, physician-reviewed results via email and patient portal. Download or share with your healthcare provider.",
        metadata: "Within 24-48 hours"
      }
    ]
  },

  packages: {
    overline: "Health Packages",
    headline: "Comprehensive Screening Bundles",
    subtext: "Pre-designed test packages for preventive care, corporate wellness, and specialized health monitoring.",
    featured: [
      {
        name: "Essential Health",
        tagline: "Annual wellness baseline",
        price: "$149",
        period: "per screening",
        features: [
          "Complete Blood Count (CBC)",
          "Lipid Panel (Cholesterol)",
          "Fasting Glucose",
          "Liver Function Tests",
          "Kidney Function Tests",
          "Thyroid Panel (TSH)"
        ],
        cta: "Book Essential →",
        popular: false
      },
      {
        name: "Executive Plus",
        tagline: "Comprehensive annual check",
        price: "$349",
        period: "per screening",
        features: [
          "All Essential Health tests",
          "HbA1c (3-month glucose avg)",
          "Vitamin D & B12",
          "Inflammation markers (CRP)",
          "Uric Acid & Electrolytes",
          "Urinalysis with microscopy",
          "Full lipid breakdown (APO-A, APO-B)"
        ],
        cta: "Book Executive →",
        popular: true
      },
      {
        name: "Corporate Wellness",
        tagline: "For teams of 10+",
        price: "Custom",
        period: "per employee",
        features: [
          "Tailored panel design",
          "On-site collection available",
          "Bulk scheduling & reporting",
          "HIPAA-compliant data handling",
          "Annual wellness summaries",
          "Dedicated account manager"
        ],
        cta: "Get Quote →",
        popular: false
      }
    ]
  },

  accreditation: {
    headline: "Trusted, Certified, Accredited",
    subtext: "Our laboratory operates under the highest regulatory and quality standards in diagnostic medicine.",
    certifications: [
      {
        icon: "Shield",
        title: "CAP Accredited",
        description: "College of American Pathologists accreditation — the gold standard in laboratory quality assurance."
      },
      {
        icon: "Award",
        title: "ISO 15189 Certified",
        description: "International quality management and competence standard for medical laboratories."
      },
      {
        icon: "FileCheck",
        title: "CLIA Certified",
        description: "Clinical Laboratory Improvement Amendments certification for all testing categories."
      },
      {
        icon: "Lock",
        title: "HIPAA Compliant",
        description: "Full compliance with healthcare privacy regulations. Your data is encrypted and secure."
      }
    ],
    stats: [
      { value: "50,000+", label: "Tests Performed Annually" },
      { value: "24-48h", label: "Average Turnaround Time" },
      { value: "99.8%", label: "Accuracy Rate" },
      { value: "15+", label: "Years of Service" }
    ]
  },

  contact: {
    headline: "Visit Us or Book Online",
    subtext: "Three convenient locations with extended hours. Walk-ins welcome for most services.",
    locations: [
      {
        name: "Downtown Medical Center",
        address: "123 Medical Plaza, Suite 200",
        city: "Your City, ST 12345",
        phone: "(555) 123-4567",
        hours: [
          "Mon-Fri: 7:00 AM - 7:00 PM",
          "Saturday: 8:00 AM - 4:00 PM",
          "Sunday: 9:00 AM - 2:00 PM"
        ]
      },
      {
        name: "Westside Health Hub",
        address: "456 Wellness Drive, Building B",
        city: "Your City, ST 12346",
        phone: "(555) 123-4568",
        hours: [
          "Mon-Fri: 7:00 AM - 6:00 PM",
          "Saturday: 8:00 AM - 3:00 PM",
          "Sunday: Closed"
        ]
      },
      {
        name: "Northpoint Express Lab",
        address: "789 Healthcare Blvd",
        city: "Your City, ST 12347",
        phone: "(555) 123-4569",
        hours: [
          "Mon-Fri: 6:30 AM - 8:00 PM",
          "Saturday: 7:00 AM - 5:00 PM",
          "Sunday: 8:00 AM - 1:00 PM"
        ]
      }
    ],
    cta: {
      headline: "Questions? We're Here to Help",
      whatsapp: {
        text: "Message us on WhatsApp",
        number: "+1-555-123-4567"
      },
      email: "info@medlabdiagnostics.com",
      bookingText: "Or book your test online in 60 seconds"
    }
  },

  footer: {
    tagline: "Fast, accurate diagnostic testing when you need it most.",
    links: {
      services: [
        { label: "Blood Work", href: "#services" },
        { label: "Urinalysis", href: "#services" },
        { label: "Health Packages", href: "#packages" },
        { label: "Corporate Wellness", href: "#packages" }
      ],
      company: [
        { label: "About Us", href: "#accreditation" },
        { label: "Accreditation", href: "#accreditation" },
        { label: "Locations", href: "#contact" },
        { label: "Careers", href: "#contact" }
      ],
      resources: [
        { label: "Test Preparation Guide", href: "#" },
        { label: "Insurance & Billing", href: "#" },
        { label: "Patient Portal", href: "#" },
        { label: "FAQ", href: "#" }
      ]
    },
    legal: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      hipaa: "HIPAA Notice"
    },
    copyright: "© 2024 Medical Diagnostics Laboratory. All rights reserved."
  }
} as const;

export type SiteContent = typeof siteContent;
