export const DEMO_MODE = true;

export type ServiceIconName =
  | "air-vent"
  | "wrench"
  | "sparkles"
  | "refrigerator"
  | "gauge"
  | "siren";


export type WebsiteCopy = {
  hero: {
    titlePrefix: string;
    titleSuffix: string;
    servingPrefix: string;
    imageKicker: string;
    ratingLabel: string;
    availabilityTitle: string;
    availabilitySubtitle: string;
    jobsLabel: string;
  };
  services: { eyebrow: string; title: string; description: string };
  whyChoose: {
    eyebrow: string;
    title: string;
    description: string;
    trustCardTitle: string;
    trustCardDescription: string;
    cta: string;
  };
  process: { eyebrow: string; title: string; description: string };
  gallery: {
    eyebrow: string;
    title: string;
    description: string;
    modalLabel: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    disclaimer: string;
  };
  serviceArea: {
    eyebrow: string;
    titlePrefix: string;
    description: string;
    mapTitle: string;
    mapSubtitle: string;
    mapLocationLabel: string;
  };
  faq: { eyebrow: string; title: string; description: string };
  finalCta: { eyebrow: string; title: string; description: string; whatsapp: string };
  contact: {
    infoEyebrow: string;
    infoTitle: string;
    infoDescription: string;
    formEyebrow: string;
    formTitle: string;
    formDescription: string;
    labels: {
      phone: string;
      whatsapp: string;
      email: string;
      address: string;
      workingHours: string;
      emergency: string;
      fullName: string;
      phoneNumber: string;
      requiredService: string;
      customerMessage: string;
    };
    placeholders: {
      fullName: string;
      phoneNumber: string;
      service: string;
      message: string;
    };
    errors: {
      fullName: string;
      phoneRequired: string;
      phoneInvalid: string;
      service: string;
      message: string;
    };
  };
  footer: {
    quickLinks: string;
    services: string;
    contact: string;
    copyrightSuffix: string;
    demoLine: string;
  };
};

export type BusinessData = {
  name: string;
  initials: string;
  category: string;
  heroServiceType: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  address: string;
  workingHours: string;
  emergencyAvailability: string;
  accentColor: string;
  trustBadge: string;
  heroImage: string;
  whyChooseImage: string;
  seo: {
    title: string;
    description: string;
    openGraphTitle: string;
    openGraphDescription: string;
    openGraphImage: string;
    websiteUrl: string;
  };
  trustPoints: string[];
  trustBar: { title: string; description: string; icon: string }[];
  services: {
    title: string;
    description: string;
    icon: ServiceIconName;
  }[];
  reasons: string[];
  statistics: { value: string; label: string }[];
  process: { title: string; description: string }[];
  gallery: {
    title: string;
    category: string;
    image: string;
    alt: string;
    objectPosition?: string;
  }[];
  reviews: {
    name: string;
    location: string;
    rating: number;
    text: string;
  }[];
  serviceAreas: string[];
  faqs: { question: string; answer: string }[];
  socialLinks: { label: string; href: string }[];
  copy: WebsiteCopy;
  labels: {
    navigation: string[];
    bookWhatsApp: string;
    callNow: string;
    getQuote: string;
    checkAvailability: string;
    submitEnquiry: string;
  };
  language: {
    defaultLocale: "en";
    supportedLocales: string[];
    note: string;
  };
};

export const business: BusinessData = {
  name: "Business Name",
  initials: "BN",
  category: "AC and Fridge Repair Services",
  heroServiceType: "AC & Fridge Repair",
  tagline: "Fast, Reliable and Professional Service at Your Doorstep",
  description:
    "We provide trusted installation, repair, maintenance, and emergency services for homes and businesses. Our experienced technicians deliver fast service, honest pricing, and dependable results.",
  phone: "0300 1234567",
  whatsapp: "923001234567",
  email: "business@example.com",
  city: "City, Pakistan",
  address: "Main Service Area, City, Pakistan",
  workingHours: "Monday to Saturday, 8:00 AM to 10:00 PM",
  emergencyAvailability: "Emergency service available seven days a week",
  accentColor: "#0F766E",
  trustBadge: "Trusted Local Service Professionals",
  heroImage: "/images/hero.jpg",
  whyChooseImage: "/images/fridge-repair.jpg",
  seo: {
    title: "Business Name | AC and Fridge Repair Services in City",
    description:
      "Fast, reliable AC and fridge installation, repair, maintenance, gas refilling, and emergency service in City, Pakistan.",
    openGraphTitle: "Reliable AC & Fridge Repair at Your Doorstep",
    openGraphDescription:
      "Professional local technicians, clear pricing, same-day availability, and convenient WhatsApp booking.",
    openGraphImage: "/og-image.png",
    websiteUrl: "https://example.com",
  },
  trustPoints: [
    "Fast response",
    "Experienced technicians",
    "Transparent pricing",
  ],
  trustBar: [
    {
      title: "Same-Day Service",
      description: "Quick appointments when availability permits.",
      icon: "clock",
    },
    {
      title: "Skilled Technicians",
      description: "Practical experience across common faults.",
      icon: "badge-check",
    },
    {
      title: "Fair Pricing",
      description: "Clear estimates before approved work begins.",
      icon: "wallet",
    },
    {
      title: "Customer Satisfaction",
      description: "Careful work and support after completion.",
      icon: "heart-handshake",
    },
  ],
  services: [
    {
      title: "AC Installation",
      description:
        "Safe installation, positioning, testing, and setup for split and inverter AC units.",
      icon: "air-vent",
    },
    {
      title: "AC Repair",
      description:
        "Diagnosis and repair for poor cooling, leakage, noise, electrical faults, and more.",
      icon: "wrench",
    },
    {
      title: "AC Maintenance",
      description:
        "Deep cleaning, filter service, inspection, and tune-ups to improve performance.",
      icon: "sparkles",
    },
    {
      title: "Fridge Repair",
      description:
        "Reliable troubleshooting for cooling, thermostat, compressor, and leakage issues.",
      icon: "refrigerator",
    },
    {
      title: "Gas Refilling",
      description:
        "Pressure checks, leak inspection, and refrigerant refilling for suitable systems.",
      icon: "gauge",
    },
    {
      title: "Emergency Service",
      description:
        "Priority assistance for urgent breakdowns affecting homes and businesses.",
      icon: "siren",
    },
  ],
  reasons: [
    "Quick response times",
    "Experienced and verified technicians",
    "Clear pricing before work begins",
    "Quality parts and professional tools",
    "Service for homes and businesses",
    "Support after completing the work",
  ],
  statistics: [
    { value: "500+", label: "Jobs Completed" },
    { value: "350+", label: "Happy Customers" },
    { value: "8+", label: "Years of Experience" },
    { value: "4.9", label: "Average Rating" },
  ],
  process: [
    {
      title: "Contact Us",
      description: "Send your problem through WhatsApp or phone.",
    },
    {
      title: "Get a Quote",
      description: "Receive an estimated price and service time.",
    },
    {
      title: "Technician Visit",
      description:
        "A technician visits your location and completes the approved work.",
    },
  ],
  gallery: [
    {
      title: "Split AC Installation",
      category: "Installation",
      image: "/images/ac-installation.jpg",
      alt: "Technician working on an outdoor air conditioning unit",
      objectPosition: "center 48%",
    },
    {
      title: "Cooling System Inspection",
      category: "Maintenance",
      image: "/images/ac-cleaning.jpg",
      alt: "Technician inspecting an air conditioning cooling coil",
      objectPosition: "center 60%",
    },
    {
      title: "Outdoor Unit Repair",
      category: "AC Repair",
      image: "/images/ac-maintenance.jpg",
      alt: "Technician servicing a wall-mounted outdoor AC unit",
      objectPosition: "center 48%",
    },
    {
      title: "Refrigerant Pressure Check",
      category: "Gas Refilling",
      image: "/images/gas-refilling.jpg",
      alt: "Technician checking refrigerant pressure gauges",
      objectPosition: "center 55%",
    },
    {
      title: "Workshop Appliance Repair",
      category: "Fridge Repair",
      image: "/images/fridge-repair.jpg",
      alt: "Technician repairing cooling appliances in a workshop",
      objectPosition: "center 50%",
    },
    {
      title: "Compressor Diagnostics",
      category: "Compressor Repair",
      image: "/images/compressor-repair.jpg",
      alt: "Technician diagnosing an appliance compressor",
      objectPosition: "center 52%",
    },
  ],
  reviews: [
    {
      name: "Ahmed R.",
      location: "Central City",
      rating: 5,
      text: "The technician arrived on time and repaired our AC the same day. The service was professional and the price was reasonable.",
    },
    {
      name: "Sana M.",
      location: "North Area",
      rating: 5,
      text: "Our fridge stopped cooling, and they fixed it quickly. Very polite and reliable service.",
    },
    {
      name: "Bilal K.",
      location: "Model Town",
      rating: 5,
      text: "Easy booking through WhatsApp and excellent work. I would contact them again.",
    },
  ],
  serviceAreas: [
    "City Centre",
    "Model Town",
    "Garden Area",
    "North District",
    "Industrial Area",
    "Nearby Societies",
  ],
  faqs: [
    {
      question: "How quickly can you provide service?",
      answer:
        "Response time depends on your location, technician availability, and the type of fault. We aim to confirm an estimated arrival window as soon as you contact us.",
    },
    {
      question: "Do you offer same-day repair?",
      answer:
        "Yes, same-day appointments are available for many common repair jobs, subject to schedule and parts availability.",
    },
    {
      question: "How can I get a price estimate?",
      answer:
        "Send the appliance type, issue, location, and any helpful photos or videos through WhatsApp. We can provide an initial estimate before the visit and confirm pricing after inspection.",
    },
    {
      question: "Do you provide emergency service?",
      answer:
        "Emergency assistance is available seven days a week. Contact us to check the next available technician and any emergency call-out charges.",
    },
    {
      question: "Which areas do you serve?",
      answer:
        "We serve customers across City and nearby areas. Send your location on WhatsApp to confirm coverage and expected arrival time.",
    },
    {
      question: "Do you provide any service guarantee?",
      answer:
        "Guarantee terms depend on the service and parts used. Any applicable coverage should be confirmed in writing before work begins.",
    },
  ],
  socialLinks: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
  ],
  copy: {
    hero: {
      titlePrefix: "Reliable",
      titleSuffix: "When You Need It Most",
      servingPrefix: "Serving",
      imageKicker: "Local service you can reach",
      ratingLabel: "Customer Rating",
      availabilityTitle: "Same-Day Service",
      availabilitySubtitle: "Subject to availability",
      jobsLabel: "Jobs completed",
    },
    services: {
      eyebrow: "What we do",
      title: "Our Professional Services",
      description:
        "Practical, dependable service for common cooling and appliance problems at homes, shops, offices, and other local properties.",
    },
    whyChoose: {
      eyebrow: "Built around customer trust",
      title: "Why Customers Choose Us",
      description:
        "Fast, reliable and professional service at your doorstep. Our process keeps booking simple and the service experience clear from first contact to completion.",
      trustCardTitle: "Professional care, clear communication",
      trustCardDescription: "Know what is being done before approved work begins.",
      cta: "Ask on WhatsApp",
    },
    process: {
      eyebrow: "Simple booking process",
      title: "How It Works",
      description:
        "From the first message to the technician visit, every step is designed to be straightforward and easy to understand.",
    },
    gallery: {
      eyebrow: "Selected service examples",
      title: "Recent Work",
      description:
        "A reusable gallery for installations, repairs, maintenance visits, and completed local service jobs. Replace these demo images with the client’s own work before publishing.",
      modalLabel: "Demo project image",
    },
    testimonials: {
      eyebrow: "Customer feedback",
      title: "What Our Customers Say",
      description:
        "Natural review examples for the presentation. Replace every review with verified client feedback before the site is published.",
      disclaimer:
        "Demo reviews only. Use genuine, permission-based customer feedback on a live client website.",
    },
    serviceArea: {
      eyebrow: "Local coverage",
      titlePrefix: "Serving Customers Across",
      description:
        "We provide mobile service across the city and nearby localities. Share your live location or area name to confirm coverage, expected travel time, and appointment availability.",
      mapTitle: "Service area map",
      mapSubtitle: "Replace with an embed when ready",
      mapLocationLabel: "Mobile doorstep service",
    },
    faq: {
      eyebrow: "Helpful information",
      title: "Frequently Asked Questions",
      description:
        "Quick answers to common questions about booking, estimates, emergency service, coverage, and service terms.",
    },
    finalCta: {
      eyebrow: "Book a local technician",
      title: "Need Fast and Reliable Service?",
      description: "Contact our team today and get professional assistance at your doorstep.",
      whatsapp: "Chat on WhatsApp",
    },
    contact: {
      infoEyebrow: "Contact information",
      infoTitle: "Let’s arrange the right service for your problem.",
      infoDescription:
        "Call directly or send the details through WhatsApp. Adding the appliance type, issue, and location helps the team respond more efficiently.",
      formEyebrow: "Quick enquiry",
      formTitle: "Send your details on WhatsApp",
      formDescription:
        "Complete the form and it will prepare a WhatsApp message. No information is stored on this website.",
      labels: {
        phone: "Phone",
        whatsapp: "WhatsApp",
        email: "Email",
        address: "Address",
        workingHours: "Working hours",
        emergency: "Emergency availability",
        fullName: "Full name",
        phoneNumber: "Phone number",
        requiredService: "Required service",
        customerMessage: "Customer message",
      },
      placeholders: {
        fullName: "Your full name",
        phoneNumber: "03XX XXXXXXX",
        service: "Select a service",
        message: "Describe the issue, appliance, location, or preferred time.",
      },
      errors: {
        fullName: "Please enter your full name.",
        phoneRequired: "Please enter your phone number.",
        phoneInvalid: "Please enter a valid phone number.",
        service: "Please select the required service.",
        message: "Please describe the problem or request.",
      },
    },
    footer: {
      quickLinks: "Quick links",
      services: "Services",
      contact: "Contact",
      copyrightSuffix: "All rights reserved.",
      demoLine: "Demo website created for presentation purposes.",
    },
  },
  labels: {
    navigation: ["Home", "Services", "About", "Work", "Reviews", "FAQ", "Contact"],
    bookWhatsApp: "Book on WhatsApp",
    callNow: "Call Now",
    getQuote: "Get a Quote",
    checkAvailability: "Check Availability",
    submitEnquiry: "Send Enquiry on WhatsApp",
  },
  language: {
    defaultLocale: "en",
    supportedLocales: ["en"],
    note: "Add a complete Urdu content object before enabling an Urdu/RTL toggle.",
  },
};
