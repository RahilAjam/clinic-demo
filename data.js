/*
 * DEMO DATA — fictional sample content for a polished clinic website demo.
 * Replace all sample details with verified business information before launch.
 */
window.SITE_DATA = {
  meta: {
    isFictionalSample: true,
    imageNote: "Illustrative stock image — replace with a verified clinic photograph."
  },

  business: {
    name: "Lumen Dental",
    tagline: "A calmer way to care for your smile.",
    phone: "+91 96411 00957",
    whatsapp: "919641100957",
    whatsappMessage: "Hi Lumen Dental, I would like to request an appointment. Please let me know what is available.",
    address: "12 Demo Street, Indiranagar, Bengaluru 560038",
    locality: "Indiranagar, Bengaluru",
    email: "",
    timezone: "Asia/Kolkata",
    rating: "4.8",
    reviewCount: "250+",
    yearsOfPractice: "10+ years",
    patientsServed: "5,000+",
    schemaType: "Dentist",
    mapQuery: "Indiranagar, Bengaluru, India",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Indiranagar%2C%20Bengaluru%2C%20India",
    social: []
  },

  doctor: {
    name: "Dr. Ananya Rao",
    qualification: "BDS, MDS — Prosthodontics",
    initials: "AR",
    bio: "A sample clinician profile for this demo. Dr. Rao takes time to explain options and plan care around each patient.",
    focus: "Restorative and cosmetic dentistry",
    photo: "assets/clinician.jpg"
  },

  hours: [
    { day: "Monday", slots: [{ start: "09:00", end: "13:00" }, { start: "14:00", end: "18:00" }] },
    { day: "Tuesday", slots: [{ start: "09:00", end: "13:00" }, { start: "14:00", end: "18:00" }] },
    { day: "Wednesday", slots: [{ start: "09:00", end: "13:00" }, { start: "14:00", end: "18:00" }] },
    { day: "Thursday", slots: [{ start: "09:00", end: "13:00" }, { start: "14:00", end: "18:00" }] },
    { day: "Friday", slots: [{ start: "09:00", end: "13:00" }, { start: "14:00", end: "18:00" }] },
    { day: "Saturday", slots: [{ start: "09:00", end: "14:00" }] },
    { day: "Sunday", slots: [] }
  ],

  treatments: [
    { icon: "tooth", title: "Routine check-ups", description: "Thorough examinations with clear next steps and no rush." },
    { icon: "sparkle", title: "Teeth cleaning", description: "Gentle cleaning to keep your smile fresh and comfortable." },
    { icon: "align", title: "Clear aligners", description: "A discreet way to straighten teeth with guided progress." },
    { icon: "crown", title: "Crowns & bridges", description: "Thoughtful restorative options for damaged or missing teeth." },
    { icon: "child", title: "Paediatric dentistry", description: "A patient, reassuring approach for younger visitors." },
    { icon: "shield", title: "Preventive care", description: "Practical guidance to help prevent problems before they start." }
  ],

  bookingSteps: [
    { title: "Share a few details", description: "Tell us what you need and when you prefer." },
    { title: "We prepare your request", description: "Review the summary before sending it." },
    { title: "Hear from the clinic", description: "Nothing is booked until a person confirms." }
  ],

  reviews: [
    { author: "Sample patient A", text: "The dentist explained the options clearly and I never felt rushed.", sample: true },
    { author: "Sample patient B", text: "Easy to understand, comfortable and well organised. I would come back.", sample: true },
    { author: "Sample patient C", text: "Helpful team, clear timings and a calm place to ask questions.", sample: true }
  ],

  faq: [
    { q: "How do I request an appointment?", a: "Use the form above to share your name, phone number, preferred service and a suitable time. You will see a request summary before anything is sent." },
    { q: "Is submitting the form a confirmed booking?", a: "No. The form prepares a request only. An appointment is confirmed only after the clinic replies." },
    { q: "Can I change my preferred time?", a: "Yes. Add alternative times in the message box so the clinic can offer the closest available slot." },
    { q: "What should I bring to my first visit?", a: "Bring a list of any medicines you take and any previous dental records you have. You can also bring a short list of questions." }
  ],

  languages: {
    default: "en",
    /* Enable a translation only after a fluent reviewer has checked every line. */
    available: [
      { code: "kn", name: "ಕನ್ನಡ", verified: false }
    ]
  },

  media: {
    hero: "assets/clinic-hero.jpg",
    heroAlt: "Illustrative photograph of a clean, modern treatment room",
    care: "assets/care-team.jpg",
    careAlt: "Illustrative photograph of a healthcare team with a patient",
    portrait: "assets/clinician.jpg",
    portraitAlt: "Illustrative clinician portrait"
  },

  approach: [
    { title: "Clear conversations", description: "Understand your options before you decide." },
    { title: "Patient-first pacing", description: "Questions are welcome, at every step." },
    { title: "A calm setting", description: "Designed to make visits feel less hurried." }
  ],

  about: {
    eyebrow: "About the clinic",
    title: "Care shaped around people",
    paragraphs: [
      "A good visit starts with being heard. We explain what is happening, what the options are and what each one means for your oral health.",
      "Our approach is practical and unhurried: clear guidance, thoughtful dentistry and space to ask questions whenever you need it."
    ],
    points: ["Clear explanations", "Comfortable surroundings", "Respect for your time"]
  },

  labels: {
    demoName: "Lumen Dental",
    detailsPending: "Details to be confirmed",
    skipToContent: "Skip to content",

    navServices: "Services",
    navAbout: "About",
    navTeam: "Care team",
    navBooking: "Appointment",
    navReviews: "Reviews",
    navContact: "Contact",
    navBook: "Book appointment",
    navPrimary: "Primary navigation",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",

    heroEyebrow: "Modern dental care",
    heroHeadline: "Dental care that feels calm, clear and close to home.",
    heroDescription: "A considered approach to everyday oral health, with time to ask questions and understand your options.",
    heroCta: "Request an appointment",
    heroSecondary: "Call the clinic",
    heroSecondaryAlt: "Find the clinic",
    today: "Today's timings",
    closedToday: "Closed today",
    openNow: "Open now",
    closedNow: "Closed now",
    openDay: "Open",
    closedDay: "Closed",
    ratingLabel: "Sample rating",
    yearsLabel: "Years of practice",
    patientsLabel: "Patients served",
    reviewsSuffix: "reviews",
    sampleFigures: "Sample figures",
    slotSeparator: " · ",

    approachEyebrow: "Our approach",
    quoteMark: "“",
    treatmentsEyebrow: "What we do",
    treatmentsTitle: "Treatments",
    treatmentsSubtitle: "Common concerns we help with.",
    treatmentsEmptyTitle: "Services to be confirmed",
    treatmentsEmpty: "Service details will appear here once supplied by the clinic.",
    enquire: "Enquire",
    dayColumn: "Day",
    timingsColumn: "Timings",
    statusColumn: "Status",

    doctorTitle: "Meet your care team",
    doctorBadge: "Care team",
    teamPending: "Clinician details will appear here once verified.",

    bookingEyebrow: "Appointment",
    bookingTitle: "Request a visit",
    bookingSubtitle: "Share a few details and we will prepare your request.",
    bookingAsideTitle: "How it works",
    bookingAsideNote: "This demo has no live booking service. A request is never treated as a confirmed appointment.",
    bookingStepsFallback: [
      { title: "Share your details", description: "Tell us what you need and when you prefer." },
      { title: "Review the request", description: "Check the prepared message before sending." },
      { title: "Wait for a reply", description: "Nothing is booked until the clinic responds." }
    ],

    fieldName: "Your name",
    fieldPhone: "Phone number",
    fieldService: "Service",
    fieldDate: "Preferred date",
    fieldTime: "Preferred time",
    fieldMessage: "Anything else? (optional)",
    chooseService: "Choose a service",
    chooseTime: "Choose a time",
    generalEnquiry: "General enquiry",
    timeMorning: "Morning",
    timeAfternoon: "Afternoon",
    timeEvening: "Evening",
    formSubmit: "Prepare appointment request",
    formNote: "No appointment is confirmed until the clinic responds.",
    formWhatsAppNote: "On your clinic's site, this request goes straight to your clinic's WhatsApp.",
    formError: "Please check the highlighted fields.",
    formNameError: "Enter your name.",
    formPhoneError: "Enter a valid phone number with at least 7 digits.",
    formServiceError: "Choose a service.",
    formDateError: "Choose a date that is not in the past.",
    formTimeError: "Choose a preferred time.",
    formReadyTitle: "Request ready to send",
    formReadyText: "Review the request, then send it on WhatsApp. Nothing is booked until the clinic replies.",
    formDemoTitle: "No live booking connected",
    formDemoText: "Copy this request and send it through your preferred contact method. Nothing has been booked yet.",
    formCopy: "Copy request",
    formCopied: "Copied",
    formCopyError: "Select the text and copy it manually.",
    formOpenWhatsApp: "Send on WhatsApp",

    timingsEyebrow: "Plan your visit",
    timingsTitle: "Clinic timings",
    timingsSubtitle: "Sample hours for this demo.",

    reviewsEyebrow: "Reviews",
    reviewsTitle: "Sample reviews",
    reviewsSubtitle: "Sample reviews for this demo. Your clinic's real reviews will appear here.",
    reviewsSampleBadge: "Sample review",
    reviewsEmpty: "No reviews have been supplied for this demo.",

    faqEyebrow: "FAQ",
    faqTitle: "Frequently asked questions",
    faqSubtitle: "Common questions from patients.",
    faqEmpty: "Questions and answers will appear here once supplied by the clinic.",
    faqEmptyQuestion: "When will FAQs be available?",
    languageLabel: "Language",

    emergencyEyebrow: "Quick contact",
    emergencyTitle: "Need urgent help?",
    emergencyText: "If something is painful or unexpected, get in touch and we will tell you the earliest available slot.",
    emergencyCta: "Call now",
    emergencyAltCta: "Request a call",

    visitEyebrow: "Location",
    visitTitle: "Find us",
    mapTitle: "Illustrative map of the demo area",
    mapEmpty: "A map will appear once a verified location is added.",
    visitSubtitle: "Sample location details for this demo.",
    addressTitle: "Address",
    phoneTitle: "Phone",
    emailTitle: "Email",
    directions: "Get directions",
    call: "Call",
    whatsapp: "WhatsApp",

    footerExplore: "Explore",
    footerServices: "Services",
    footerContact: "Contact",
    footerCopyright: "Fictional sample clinic for demonstration."
  },

  developer: {
    name: "Molla Rahil Ajam",
    number: "9641100957",
    displayNumber: "96411 00957",
    whatsapp: "919641100957",
    message: "Hi Rahil, I saw your sample clinic website and I'm interested in one for my clinic.",
    labels: {
      bannerPrefix: "Sample website by Rahil",
      bannerPrompt: "Want one for your clinic?",
      bannerAction: "WhatsApp 96411 00957",
      bannerAria: "WhatsApp Rahil about a website for your clinic",
      ctaEyebrow: "Work together",
      ctaTitle: "Want a website like this for your clinic?",
      ctaButton: "WhatsApp Rahil",
      footerCredit: "Demo website by Molla Rahil Ajam | 96411 00957"
    }
  }
};
