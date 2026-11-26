/*
 * FICTIONAL SAMPLE DATA FOR A DENTAL CLINIC DEMO.
 * Every detail below is made up for demonstration only. Replace it with the
 * real clinic's verified name, phone, hours, doctor, reviews and address before
 * presenting it as their website.
 */
window.SITE_DATA = {
  meta: {
    isFictionalSample: true,
    sampleNote: "Fictional sample clinic — replace every detail with the real clinic's verified information."
  },

  business: {
    name: "Smile Line Dental Studio",
    tagline: "Gentle dental care, close to home in Soladevanahalli.",
    phone: "+91 91234 56780",
    whatsapp: "919123456780",
    whatsappMessage: "Hi Smile Line Dental Studio, I would like to book an appointment. Are you available this week?",
    address: "12, Acharya College Road, Soladevanahalli, Bengaluru, Karnataka 560107",
    locality: "Soladevanahalli, Bengaluru",
    rating: "4.8",
    reviewCount: "312",
    yearsOfPractice: "12+ years",
    patientsServed: "8,000+ patients",
    schemaType: "Dentist",
    mapQuery: "Acharya College Road, Soladevanahalli, Bengaluru",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Smile+Line+Dental+Studio+Soladevanahalli+Bengaluru"
  },

  doctor: {
    name: "Dr. Ananya Rao",
    qualification: "BDS, MDS (Conservative Dentistry)",
    initials: "AR",
    bio: "Dr. Ananya has spent 12 years treating families around Soladevanahalli. She is known for taking time to explain each step, especially with children and first-time patients.",
    focus: "Root canals, fillings and preventive care"
  },

  hours: [
    { day: "Monday", slots: [{ start: "09:30", end: "13:00" }, { start: "16:00", end: "20:00" }] },
    { day: "Tuesday", slots: [{ start: "09:30", end: "13:00" }, { start: "16:00", end: "20:00" }] },
    { day: "Wednesday", slots: [{ start: "09:30", end: "13:00" }, { start: "16:00", end: "20:00" }] },
    { day: "Thursday", slots: [{ start: "09:30", end: "13:00" }, { start: "16:00", end: "20:00" }] },
    { day: "Friday", slots: [{ start: "09:30", end: "13:00" }, { start: "16:00", end: "20:00" }] },
    { day: "Saturday", slots: [{ start: "09:30", end: "14:00" }] },
    { day: "Sunday", slots: [] }
  ],

  treatments: [
    { icon: "check", title: "Dental check-up & cleaning", description: "A calm review of your teeth and gums, with a clean-up if you need one." },
    { icon: "tooth", title: "Root canal treatment", description: "Relief from tooth pain while keeping your natural tooth." },
    { icon: "sparkle", title: "Teeth whitening", description: "A simple way to lift stains before a big day." },
    { icon: "align", title: "Braces & aligners", description: "Straightening options for teens and adults." },
    { icon: "crown", title: "Fillings & crowns", description: "Strong, natural-looking fixes for damaged teeth." },
    { icon: "child", title: "Kids' dentistry", description: "Gentle care for little ones, with plenty of reassurance." }
  ],

  bookingSteps: [
    { title: "Message us on WhatsApp", description: "Tell us what is bothering you. A photo helps us understand before you visit." },
    { title: "Pick a time that suits you", description: "We will suggest the earliest available slot and confirm it on WhatsApp." },
    { title: "Walk in", description: "Find us on Acharya College Road. Bring any earlier X-rays if you have them." }
  ],

  reviews: [
    { text: "Very patient with my daughter. She usually fears dentists, but this visit was calm.", author: "Riya M." },
    { text: "They explained the root canal clearly before starting. No surprises, and the pain was gone in a day.", author: "Karthik S." },
    { text: "Easy to reach from the college area. Got a slot the same evening.", author: "Nandini P." }
  ],

  faq: [
    { q: "Is the first visit free?", a: "The first consultation is chargeable. Please call the clinic for the current consultation fee." },
    { q: "Do you treat kids?", a: "Yes. We have gentle care for children and first-time patients." },
    { q: "Do you take insurance?", a: "We accept major insurance and TPA cards. Please bring your policy card and ID." },
    { q: "Can I book online?", a: "Yes — message us on WhatsApp and we will confirm your slot." }
  ],

  languages: {
    default: "en",
    /* Offer Kannada only as a verified Standard/Pro extra. Do not enable until
       someone who reads Kannada has checked every translated line. */
    available: [
      { code: "kn", name: "ಕನ್ನಡ", verified: false }
    ]
  },

  labels: {
    pageTitle: "Smile Line Dental Studio — Demo website",
    skipToContent: "Skip to content",
    heroEyebrow: "Dental studio · Soladevanahalli",
    heroCta: "Book appointment on WhatsApp",
    heroSecondary: "Call the clinic",
    today: "Today's timings",
    closedToday: "Closed today",
    openNow: "Open now",
    closedNow: "Closed now",
    openDay: "Open",
    closedDay: "Closed",
    ratingLabel: "Google rating",
    yearsLabel: "Years of practice",
    patientsLabel: "Patients served",
    reviewsSuffix: "reviews",
    slotSeparator: " · ",
    quoteMark: "“",
    treatmentsEyebrow: "What we do",
    treatmentsTitle: "Treatments",
    treatmentsSubtitle: "Common concerns we help with.",
    enquire: "Enquire →",
    dayColumn: "Day",
    timingsColumn: "Timings",
    statusColumn: "Status",
    doctorTitle: "Meet your dentist",
    doctorBadge: "Your dentist",
    bookingEyebrow: "Booking",
    bookingTitle: "How to book",
    bookingSubtitle: "Three simple steps.",
    timingsEyebrow: "Plan your visit",
    timingsTitle: "Clinic timings",
    timingsSubtitle: "We are open on these days.",
    reviewsEyebrow: "Reviews",
    reviewsTitle: "What patients say",
    reviewsSubtitle: "Fictional sample reviews — replace with real ones.",
    faqEyebrow: "FAQ",
    faqTitle: "Frequently asked questions",
    faqSubtitle: "Common questions from patients.",
    languageLabel: "Language",
    emergencyTitle: "Dental emergency?",
    emergencyText: "Tooth pain or a broken tooth? Call us and we will tell you the earliest slot.",
    emergencyCta: "Call now",
    visitEyebrow: "Location",
    visitTitle: "Find us",
    mapTitle: "Map showing the clinic location",
    demoNote: "Demo website. Details to be confirmed with the clinic before launch.",
    visitSubtitle: "We are on Acharya College Road, close to the Acharya Institute gate.",
    addressTitle: "Address",
    directions: "Get directions",
    call: "Call",
    whatsapp: "WhatsApp",
    footerNote: "Demo website by Molla Rahil Ajam | 9641100957",
    sampleNote: "Fictional sample clinic — replace every detail with the real clinic's verified information."
  },

  developer: {
    name: "Molla Rahil Ajam",
    number: "9641100957"
  }
};
