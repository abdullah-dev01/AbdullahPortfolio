"use strict";

/*
  Edit project text in PROJECTS.
  Screenshots: showcase/images/<slug>-1.png through <slug>-4.png
  Screen recording: showcase/videos/<slug>.mp4
*/

const PROJECTS = [
  {
    slug: "you2lize",
    number: "01",
    name: "You2Lize",
    group: "shop",
    category: "Workspace booking",
    summary: "Remote workers discover nearby cafes, offices and coworking spaces and reserve seats.",
    problem: "Remote workers discover nearby cafes, offices and coworking spaces and reserve seats.",
    features: [
      "Discover nearby cafes",
      "Discover nearby offices and coworking spaces",
      "Reserve seats"
    ],
    role: "I worked on the Flutter application for discovering and booking workspaces. My contribution focused on the user experience for finding nearby cafes, offices and coworking spaces, exploring available options and reserving seats. I also worked on the application screens and their integration with the booking workflow.",
    tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Location-based discovery", "Workspace booking"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.you2lize.app"
      },
      {
        platform: "iOS",
        label: "App Store",
        href: "https://apps.apple.com/ie/app/you2lize/id6754333975"
      }
    ]
  },
  {
    slug: "bondly",
    number: "02",
    name: "Bondly Pet Care",
    group: "shop",
    category: "Pet care booking",
    summary: "Owners find sitters, book services, track pets and chat in the app.",
    problem: "Sitters accept jobs and manage schedules. Owners find sitters, book services, track pets and chat in the app.",
    features: [
      "Owners find sitters",
      "Owners book services",
      "Owners track pets",
      "Owners chat in the app",
      "Sitters accept jobs",
      "Sitters manage schedules"
    ],
    role: "I worked on the Flutter pet-care application for both pet owners and sitters. My contributions included service discovery and booking, sitter job management, scheduling, in-app communication and live pet-location tracking. I also worked on payment-related functionality for one-time and recurring services.",
    tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Live GPS tracking", "In-app chat", "Payment integration"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.bondly.petcare"
      },
      {
        platform: "iOS",
        label: "App Store",
        href: "https://apps.apple.com/gb/app/bondly-pet-care/id6756836142"
      }
    ]
  },
  {
    slug: "circ",
    number: "03",
    name: "Circ Marketplace",
    group: "shop",
    category: "Fashion marketplace",
    summary: "Fashion marketplace to buy and sell new or pre-loved clothes, with secure payments, smart search filters, and product listing.",
    problem: "The marketplace includes secure payments, smart search filters, and easy product listing.",
    features: [
      "Buy and sell new or pre-loved clothing",
      "Secure payments",
      "Smart search filters",
      "Product listing"
    ],
    role: "I contributed to the development of the Flutter marketplace application, including product browsing, product listings, WebSocket-based chat, deep linking and payment integration. I worked with Provider for state management and followed Clean Architecture to organize application features and data flow. The mobile application communicated with a NestJS backend.",
    tech: ["Flutter", "Dart", "Provider", "Clean Architecture", "WebSockets", "Deep linking", "Payment integration", "NestJS"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=co.codeminer.circMarket"
      },
      {
        platform: "iOS",
        label: "App Store",
        href: "https://apps.apple.com/us/app/circ-marketplace/id6752390042"
      }
    ]
  },
  {
    slug: "pickspot",
    number: "04",
    name: "PickSpot",
    group: "shop",
    category: "Social-commerce delivery",
    summary: "Delivery address app for social commerce. Users get a reusable pickup point instead of sharing their location each time.",
    problem: "The buyer approves the order, pays in the app, tracks the rider in real time and confirms delivery with a private OTP. The seller is paid after delivery is confirmed.",
    features: [
      "Buyer approves the order",
      "Buyer pays in the app",
      "Buyer tracks the rider in real time",
      "Buyer confirms delivery with a private OTP",
      "Seller is paid after delivery is confirmed"
    ],
    role: "I contributed to the development and ongoing improvement of the production Flutter application. My work focused on improving the existing codebase and core delivery experience, including order approval, in-app payment flows, live rider tracking and OTP-based delivery confirmation. I also worked on application reliability and improving the overall user experience as the platform evolved.",
    tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Real-time location tracking", "OTP verification"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=io.pickspot.app.dev"
      }
    ]
  },
  {
    slug: "fpl",
    number: "05",
    name: "FPL Locksmith",
    group: "shop",
    category: "Service booking",
    summary: "Service booking app to hire locksmiths. Users see fixed pricing, track technicians live, and communicate inside the app.",
    problem: "The service includes fixed pricing, live Google Maps tracking, in-app chat, and payment options.",
    features: [
      "Fixed-price booking",
      "Live technician tracking",
      "Google Maps",
      "In-app chat",
      "Payment options"
    ],
    role: "I developed FPL Locksmith, including Google Maps, live technician tracking, secure payments, and in-app chat. I also modernized a legacy Flutter codebase so the application could be released commercially.",
    tech: ["Flutter", "Dart", "BLoC", "Google Maps", "REST APIs", "Real-time location tracking", "In-app chat", "Payment integration"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.codesteem.fplapp"
      },
      {
        platform: "",
        label: "Website",
        href: "https://www.fixedpricelocksmith.com/"
      },
      {
        platform: "",
        label: "Drive",
        href: "https://drive.google.com/drive/folders/1SBMrxKkcC6sFmvdT3G_z9EwpmewmTa8L"
      }
    ]
  },
  {
    slug: "gpp",
    number: "06",
    name: "GPP (Ghoomo Phiroo)",
    group: "shop",
    category: "Travel booking",
    summary: "Travel booking app for tours, mainly in northern Pakistan. Users explore destinations, view packages, and plan trips.",
    problem: "The app is for exploring destinations, viewing tour packages and planning trips.",
    features: [
      "Explore destinations",
      "View tour packages",
      "Plan trips"
    ],
    role: "I built the Flutter travel application focused on exploring destinations in northern Pakistan. I developed destination and tour-package screens and implemented the user journey from discovering a destination to exploring available packages and planning a trip.",
    tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Travel and tour booking"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=co.codeminer.gpp"
      }
    ]
  },
  {
    slug: "med360",
    number: "07",
    name: "MED360",
    group: "shop",
    category: "Healthcare",
    summary: "Healthcare app for clinics and hospitals. Patients find doctors, book appointments, and join telehealth calls. Admins get dashboards to track performance and manage operations.",
    problem: "Patients find doctors, book appointments and join telehealth consultations. Administrators get dashboards.",
    features: [
      "Patients find doctors",
      "Patients book appointments",
      "Patients join telehealth consultations",
      "Administrators get dashboards"
    ],
    role: "I contributed to the development of the Flutter healthcare application, working on Firebase integration and role-based application functionality. The platform supports doctor discovery, appointment booking and telehealth consultations, including video sessions through Jitsi. My work involved connecting healthcare workflows with the application's backend services.",
    tech: ["Flutter", "Dart", "BLoC", "Firebase", "Jitsi Meet", "REST APIs", "Role-based access"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=co.codeminer.med360"
      }
    ]
  },
  {
    slug: "luvita-ai",
    number: "08",
    name: "Luvita AI",
    group: "shop",
    category: "AI social and dating companion",
    summary: "Users discover nearby profiles, chat, and use AI to improve conversations and stay organized.",
    problem: "The app includes Meta Graph API integration, Instagram DM functionality and a context-aware AI chatbot. WhatsApp integration is in progress.",
    features: [
      "Discover nearby profiles and chat",
      "Use AI to improve conversations and stay organized",
      "Meta Graph API integration",
      "Instagram DM functionality",
      "Context-aware AI chatbot",
      "WhatsApp integration in progress"
    ],
    role: "My main contribution was integrating the Instagram Graph API to bring Instagram messages directly into the application. I also worked on integrating WhatsApp messaging so users could access conversations within the app instead of switching between platforms. Beyond messaging, I contributed to contact and pipeline management, the AI chatbot experience, API integrations and the overall Flutter application.",
    tech: ["Flutter", "Dart", "BLoC", "Meta Graph API", "Instagram Messaging API", "AI chatbot integration"],
    links: [
      {
        platform: "iOS",
        label: "App Store",
        href: "https://apps.apple.com/kz/app/luvita-ai/id6744300505"
      }
    ]
  },
  {
    slug: "helperlog",
    number: "09",
    name: "HelperLog",
    group: "shop",
    category: "Fleet tracking",
    summary: "Fleet tracking app for companies. Assign truck drivers manifests, track their location, and monitor delivery progress in real time.",
    problem: "Companies assign manifests to truck drivers. Locations and delivery progress are monitored in real time.",
    features: [
      "Companies assign manifests to truck drivers",
      "Track locations",
      "Monitor delivery progress in real time"
    ],
    role: "I worked on the Flutter fleet-management application used by companies and truck drivers. My contribution focused on mobile workflows for viewing assigned delivery manifests, sharing driver-location updates and monitoring delivery progress. The application helps drivers and companies manage fleet activities and track deliveries in real time.",
    tech: ["Flutter", "Dart", "BLoC", "REST APIs", "GPS location tracking"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=co.codeminer.helperlog"
      }
    ]
  },
  {
    slug: "taxi-finder",
    number: "10",
    name: "Taxi Finder",
    group: "shop",
    category: "Real-time ride-hailing",
    summary: "Ride-hailing app with real-time driver tracking, live updates over sockets, and Clean Architecture.",
    problem: "Real-time ride-hailing with socket communication, live driver tracking, BLoC, and Clean Architecture.",
    features: [
      "WebSocket communication",
      "Real-time driver tracking",
      "BLoC state management",
      "Clean Architecture"
    ],
    role: "I worked on developing the ride-hailing application's real-time features. My contribution included WebSocket communication, live driver tracking and managing ride-related updates within the Flutter application. I also worked with BLoC and Clean Architecture to keep the application structure organized and maintainable.",
    tech: ["Flutter", "Dart", "BLoC", "WebSockets", "Clean Architecture", "Real-time location tracking"],
    links: [],
    linkNote: "Private project"
  },
  {
    slug: "full-battery-alarm",
    number: "11",
    name: "Full Battery Alarm",
    group: "shop",
    category: "Utility",
    summary: "Utility app that alerts when the battery reaches selected levels, and shows battery health, charging stats, and customizable alarms. It reached more than 100,000 Google Play downloads.",
    problem: "Users need a clear battery status and an alert when charging reaches a level they choose.",
    features: [
      "Battery monitoring",
      "Customizable charging alerts"
    ],
    role: "I worked on the battery-monitoring and charging-alert features of this Flutter utility application. My contribution included battery status monitoring and customizable charging alerts that notify users when their devices reach selected charging levels. The client published the application on Google Play, where it reached more than 100,000 downloads.",
    tech: ["Flutter", "Dart", "BLoC", "Battery monitoring", "Local notifications"],
    links: [
      {
        platform: "Android",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.fullbatteryalarm"
      }
    ]
  },
  {
    slug: "claptofind",
    number: "12",
    name: "ClapToFind",
    group: "shop",
    category: "Phone finder",
    summary: "Phone finder that uses on-device sound detection. Users clap to locate a misplaced phone, with TensorFlow Lite and no cloud processing.",
    problem: "Clap detection uses TensorFlow Lite and does not send audio to the cloud.",
    features: [
      "TensorFlow Lite clap detection",
      "No cloud processing"
    ],
    role: "I implemented the on-device clap-detection feature that helps users find misplaced phones. I integrated TensorFlow Lite to detect claps directly on the device without sending audio to cloud services. I also connected the detection functionality with the application's phone-finding behavior.",
    tech: ["Flutter", "Dart", "BLoC", "TensorFlow Lite", "On-device audio detection"],
    links: [],
    linkNote: "Private project"
  },
  {
    slug: "taskai",
    number: "13",
    name: "TaskAI",
    group: "shop",
    category: "AI calendar and alarm",
    summary: "Smart calendar and alarm app with GPT voice features. Users schedule tasks, set reminders, and manage daily activities with AI support.",
    problem: "An AI-powered calendar and alarm app for scheduling tasks, setting reminders and managing daily activities with voice-based GPT features.",
    features: [
      "Schedule tasks",
      "Set reminders",
      "Manage daily activities",
      "Voice-based GPT features"
    ],
    role: "I developed the task management, calendar and reminder experience, including voice-based GPT functionality. My work involved implementing task scheduling, reminders and voice interactions that allow users to turn spoken requests into tasks or reminders. I also worked on connecting these features with the application's daily scheduling workflow.",
    tech: ["Flutter", "Dart", "BLoC", "OpenAI GPT API", "Voice interaction", "Google Calendar integration"],
    links: [
      {
        platform: "",
        label: "Demo",
        href: "https://drive.google.com/file/d/1kHsNgkvXzIhVoH9OEWSm6ZxxWG5zmsWe/view?usp=sharing"
      }
    ]
  }
];
// const PROJECTS = [
//   {
//     slug: "pickspot",
//     number: "01",
//     name: "PickSpot",
//     group: "shop",
//     category: "Social-commerce delivery",
//     summary: 'Buyers share a reusable pickup point (a "PickSpot") instead of their address.',
//     problem: "The buyer approves the order, pays in the app, tracks the rider in real time and confirms delivery with a private OTP. The seller is paid after delivery is confirmed.",
//     features: [
//       "Buyer approves the order",
//       "Buyer pays in the app",
//       "Buyer tracks the rider in real time",
//       "Buyer confirms delivery with a private OTP",
//       "Seller is paid after delivery is confirmed"
//     ],
//     role: "I contributed to the development and ongoing improvement of the production Flutter application. My work focused on improving the existing codebase and core delivery experience, including order approval, in-app payment flows, live rider tracking and OTP-based delivery confirmation. I also worked on application reliability and improving the overall user experience as the platform evolved.",
//     tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Real-time location tracking", "OTP verification"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=io.pickspot.app.dev"
//       }
//     ]
//   },
//   {
//     slug: "luvita-ai",
//     number: "02",
//     name: "Luvita AI",
//     group: "shop",
//     category: "AI social and dating companion",
//     summary: "Users discover nearby profiles, chat, and use AI to improve conversations and stay organized.",
//     problem: "The app includes Meta Graph API integration, Instagram DM functionality and a context-aware AI chatbot. WhatsApp integration is in progress.",
//     features: [
//       "Discover nearby profiles and chat",
//       "Use AI to improve conversations and stay organized",
//       "Meta Graph API integration",
//       "Instagram DM functionality",
//       "Context-aware AI chatbot",
//       "WhatsApp integration in progress"
//     ],
//     role: "My main contribution was integrating the Instagram Graph API to bring Instagram messages directly into the application. I also worked on integrating WhatsApp messaging so users could access conversations within the app instead of switching between platforms. Beyond messaging, I contributed to contact and pipeline management, the AI chatbot experience, API integrations and the overall Flutter application.",
//     tech: ["Flutter", "Dart", "BLoC", "Meta Graph API", "Instagram Messaging API", "AI chatbot integration"],
//     links: [
//       {
//         platform: "iOS",
//         label: "App Store",
//         href: "https://apps.apple.com/kz/app/luvita-ai/id6744300505"
//       }
//     ]
//   },
//   {
//     slug: "you2lize",
//     number: "03",
//     name: "You2Lize",
//     group: "shop",
//     category: "Workspace booking",
//     summary: "Remote workers discover nearby cafes, offices and coworking spaces and reserve seats.",
//     problem: "Remote workers discover nearby cafes, offices and coworking spaces and reserve seats.",
//     features: [
//       "Discover nearby cafes",
//       "Discover nearby offices and coworking spaces",
//       "Reserve seats"
//     ],
//     role: "I worked on the Flutter application for discovering and booking workspaces. My contribution focused on the user experience for finding nearby cafes, offices and coworking spaces, exploring available options and reserving seats. I also worked on the application screens and their integration with the booking workflow.",
//     tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Location-based discovery", "Workspace booking"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=com.you2lize.app"
//       },
//       {
//         platform: "iOS",
//         label: "App Store",
//         href: "https://apps.apple.com/ie/app/you2lize/id6754333975"
//       }
//     ]
//   },
//   {
//     slug: "taxi-finder",
//     number: "04",
//     name: "Taxi Finder",
//     group: "shop",
//     category: "Real-time ride-hailing",
//     summary: "Real-time ride-hailing.",
//     problem: "Real-time ride-hailing with WebSocket communication, real-time driver tracking, BLoC state management and Clean Architecture.",
//     features: [
//       "WebSocket communication",
//       "Real-time driver tracking",
//       "BLoC state management",
//       "Clean Architecture"
//     ],
//     role: "I worked on developing the ride-hailing application's real-time features. My contribution included WebSocket communication, live driver tracking and managing ride-related updates within the Flutter application. I also worked with BLoC and Clean Architecture to keep the application structure organized and maintainable.",
//     tech: ["Flutter", "Dart", "BLoC", "WebSockets", "Clean Architecture", "Real-time location tracking"],
//     links: [],
//     linkNote: "Private project"
//   },
//   {
//     slug: "circ",
//     number: "05",
//     name: "Circ Marketplace",
//     group: "shop",
//     category: "Fashion marketplace",
//     summary: "Buy and sell new or pre-loved clothing.",
//     problem: "The marketplace includes secure payments, smart search filters and product listing.",
//     features: [
//       "Buy and sell new or pre-loved clothing",
//       "Secure payments",
//       "Smart search filters",
//       "Product listing"
//     ],
//     role: "I contributed to the development of the Flutter marketplace application, including product browsing, product listings, WebSocket-based chat, deep linking and payment integration. I worked with Provider for state management and followed Clean Architecture to organize application features and data flow. The mobile application communicated with a NestJS backend.",
//     tech: ["Flutter", "Dart", "Provider", "Clean Architecture", "WebSockets", "Deep linking", "Payment integration", "NestJS"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=co.codeminer.circMarket"
//       },
//       {
//         platform: "iOS",
//         label: "App Store",
//         href: "https://apps.apple.com/us/app/circ-marketplace/id6752390042"
//       }
//     ]
//   },
//   {
//     slug: "fpl",
//     number: "06",
//     name: "FPL Locksmith",
//     group: "shop",
//     category: "Service booking",
//     summary: "Service booking for locksmiths.",
//     problem: "The service includes fixed-price booking, live technician tracking, Google Maps, in-app chat and payment options.",
//     features: [
//       "Fixed-price booking",
//       "Live technician tracking",
//       "Google Maps",
//       "In-app chat",
//       "Payment options"
//     ],
//     role: "I built the Flutter driver application from the ground up and worked on bringing it to production. My work included implementing the service workflow, fixed-price job details, live technician location and arrival tracking, Google Maps integration, in-app chat and payment-related functionality. I focused on delivering a reliable experience for both customers and technicians.",
//     tech: ["Flutter", "Dart", "BLoC", "Google Maps", "REST APIs", "Real-time location tracking", "In-app chat", "Payment integration"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=com.codesteem.fplapp"
//       },
//       {
//         platform: "",
//         label: "Website",
//         href: "https://www.fixedpricelocksmith.com/"
//       }
//     ]
//   },
//   {
//     slug: "gpp",
//     number: "07",
//     name: "GPP (Ghoomo Phiroo)",
//     group: "shop",
//     category: "Travel booking",
//     summary: "Travel booking app focused on northern Pakistan.",
//     problem: "The app is for exploring destinations, viewing tour packages and planning trips.",
//     features: [
//       "Explore destinations",
//       "View tour packages",
//       "Plan trips"
//     ],
//     role: "I built the Flutter travel application focused on exploring destinations in northern Pakistan. I developed destination and tour-package screens and implemented the user journey from discovering a destination to exploring available packages and planning a trip.",
//     tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Travel and tour booking"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=co.codeminer.gpp"
//       }
//     ]
//   },
//   {
//     slug: "full-battery-alarm",
//     number: "08",
//     name: "Full Battery Alarm",
//     group: "shop",
//     category: "Utility",
//     summary: "Worked on battery-monitoring features for a utility app with 100K+ Play Store downloads (published by a client).",
//     problem: "Utility app for battery monitoring and customizable charging alerts.",
//     features: [
//       "Battery monitoring",
//       "Customizable charging alerts"
//     ],
//     role: "I worked on the battery-monitoring and charging-alert features of this Flutter utility application. My contribution included battery status monitoring and customizable charging alerts that notify users when their devices reach selected charging levels. The client published the application on Google Play, where it reached more than 100,000 downloads.",
//     tech: ["Flutter", "Dart", "BLoC", "Battery monitoring", "Local notifications"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=com.fullbatteryalarm"
//       }
//     ]
//   },
//   {
//     slug: "med360",
//     number: "09",
//     name: "MED360",
//     group: "shop",
//     category: "Healthcare",
//     summary: "Healthcare app for clinics and hospitals.",
//     problem: "Patients find doctors, book appointments and join telehealth consultations. Administrators get dashboards.",
//     features: [
//       "Patients find doctors",
//       "Patients book appointments",
//       "Patients join telehealth consultations",
//       "Administrators get dashboards"
//     ],
//     role: "I contributed to the development of the Flutter healthcare application, working on Firebase integration and role-based application functionality. The platform supports doctor discovery, appointment booking and telehealth consultations, including video sessions through Jitsi. My work involved connecting healthcare workflows with the application's backend services.",
//     tech: ["Flutter", "Dart", "BLoC", "Firebase", "Jitsi Meet", "REST APIs", "Role-based access"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=co.codeminer.med360"
//       }
//     ]
//   },
//   {
//     slug: "helperlog",
//     number: "10",
//     name: "HelperLog",
//     group: "shop",
//     category: "Fleet tracking",
//     summary: "Companies assign manifests to truck drivers, track locations and monitor delivery progress in real time.",
//     problem: "Companies assign manifests to truck drivers. Locations and delivery progress are monitored in real time.",
//     features: [
//       "Companies assign manifests to truck drivers",
//       "Track locations",
//       "Monitor delivery progress in real time"
//     ],
//     role: "I worked on the Flutter fleet-management application used by companies and truck drivers. My contribution focused on mobile workflows for viewing assigned delivery manifests, sharing driver-location updates and monitoring delivery progress. The application helps drivers and companies manage fleet activities and track deliveries in real time.",
//     tech: ["Flutter", "Dart", "BLoC", "REST APIs", "GPS location tracking"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=co.codeminer.helperlog"
//       }
//     ]
//   },
//   {
//     slug: "bondly",
//     number: "11",
//     name: "Bondly Pet Care",
//     group: "shop",
//     category: "Pet care booking",
//     summary: "Owners find sitters, book services, track pets and chat in the app.",
//     problem: "Sitters accept jobs and manage schedules. Owners find sitters, book services, track pets and chat in the app.",
//     features: [
//       "Owners find sitters",
//       "Owners book services",
//       "Owners track pets",
//       "Owners chat in the app",
//       "Sitters accept jobs",
//       "Sitters manage schedules"
//     ],
//     role: "I worked on the Flutter pet-care application for both pet owners and sitters. My contributions included service discovery and booking, sitter job management, scheduling, in-app communication and live pet-location tracking. I also worked on payment-related functionality for one-time and recurring services.",
//     tech: ["Flutter", "Dart", "BLoC", "REST APIs", "Live GPS tracking", "In-app chat", "Payment integration"],
//     links: [
//       {
//         platform: "Android",
//         label: "Google Play",
//         href: "https://play.google.com/store/apps/details?id=com.bondly.petcare"
//       },
//       {
//         platform: "iOS",
//         label: "App Store",
//         href: "https://apps.apple.com/gb/app/bondly-pet-care/id6756836142"
//       }
//     ]
//   },
//   {
//     slug: "claptofind",
//     number: "12",
//     name: "ClapToFind",
//     group: "shop",
//     category: "Phone finder",
//     summary: "Phone finder using on-device sound detection.",
//     problem: "Clap detection uses TensorFlow Lite and does not use cloud processing.",
//     features: [
//       "TensorFlow Lite clap detection",
//       "No cloud processing"
//     ],
//     role: "I implemented the on-device clap-detection feature that helps users find misplaced phones. I integrated TensorFlow Lite to detect claps directly on the device without sending audio to cloud services. I also connected the detection functionality with the application's phone-finding behavior.",
//     tech: ["Flutter", "Dart", "BLoC", "TensorFlow Lite", "On-device audio detection"],
//     links: [],
//     linkNote: "Private project"
//   },
//   {
//     slug: "taskai",
//     number: "13",
//     name: "TaskAI",
//     group: "shop",
//     category: "AI calendar and alarm",
//     summary: "Schedule tasks, set reminders and manage daily activities with voice-based GPT features.",
//     problem: "An AI-powered calendar and alarm app for scheduling tasks, setting reminders and managing daily activities with voice-based GPT features.",
//     features: [
//       "Schedule tasks",
//       "Set reminders",
//       "Manage daily activities",
//       "Voice-based GPT features"
//     ],
//     role: "I developed the task management, calendar and reminder experience, including voice-based GPT functionality. My work involved implementing task scheduling, reminders and voice interactions that allow users to turn spoken requests into tasks or reminders. I also worked on connecting these features with the application's daily scheduling workflow.",
//     tech: ["Flutter", "Dart", "BLoC", "OpenAI GPT API", "Voice interaction", "Google Calendar integration"],
//     links: [],
//     linkNote: "Private project"
//   }
// ];

const GROUPS = [
  { key: "shop", id: "all-projects", title: "Projects" }
];

const PIXELS_PER_SECOND = 80;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function createShots(project) {
  const row = el("div", "shots");

  for (let index = 1; index <= 4; index += 1) {
    const frame = el("figure", "phone");
    const placeholder = el("div", "placeholder", "Screenshot " + index + " - PLACEHOLDER");
    const image = document.createElement("img");
    image.alt = project.name + " screenshot " + index;
    image.decoding = "async";
    image.addEventListener("load", function () {
      placeholder.remove();
    });
    image.addEventListener("error", function () {
      image.remove();
    });
    image.src = "showcase/images/" + project.slug + "-" + index + ".png";
    frame.append(image, placeholder);
    row.appendChild(frame);
  }

  return row;
}

function createVideo(project) {
  const frame = el("div", "video-frame");
  const placeholder = el("div", "placeholder", "Screen recording - PLACEHOLDER");
  const video = document.createElement("video");
  video.controls = true;
  video.preload = "metadata";
  video.setAttribute("playsinline", "");
  video.addEventListener("loadeddata", function () {
    placeholder.remove();
  });
  video.addEventListener("error", function () {
    video.remove();
  });
  video.src = "showcase/videos/" + project.slug + ".mp4";
  frame.append(video, placeholder);
  return frame;
}

function createLinks(project) {
  if (!project.links || project.links.length === 0) {
    return el("p", "link-note", project.linkNote || "Private project");
  }

  const row = el("div", "store-links");
  project.links.forEach(function (link) {
    const anchor = el("a", "btn", link.label);
    anchor.href = link.href;
    anchor.target = "_blank";
    anchor.rel = "noopener";
    row.appendChild(anchor);
  });
  return row;
}

function createProject(project) {
  const article = el("article", "project project--" + project.group);
  article.id = project.slug;

  const head = el("div", "project-head");
  head.appendChild(el("span", "project-number", project.number));
  head.appendChild(el("h3", "project-name", project.name));

  const tags = el("div", "project-tags");
  tags.appendChild(el("span", "tag", project.category));
  (project.links || []).forEach(function (link) {
    if (link.platform === "Android" || link.platform === "iOS") {
      tags.appendChild(el("span", "badge", link.platform));
    }
  });
  head.appendChild(tags);
  article.appendChild(head);

  article.appendChild(el("p", "summary", project.summary));
  article.appendChild(createShots(project));

  const role = el("div", "block role-block");
  role.appendChild(el("h4", "block-label", "My role"));
  role.appendChild(el("p", "role-text", project.role));
  article.appendChild(role);

  const tech = el("div", "block");
  tech.appendChild(el("h4", "block-label", "Tech"));
  const chips = el("ul", "tech-list");
  const techItems = project.tech && project.tech.length ? project.tech : ["[ADD DETAILS]"];
  techItems.forEach(function (item) {
    chips.appendChild(el("li", "tech-chip", item));
  });
  tech.appendChild(chips);
  article.appendChild(tech);

  const problem = el("div", "block");
  problem.appendChild(el("h4", "block-label", "The problem"));
  problem.appendChild(el("p", "", project.problem));
  article.appendChild(problem);

  const does = el("div", "block");
  does.appendChild(el("h4", "block-label", "What the app does"));
  const list = el("ul", "features");
  project.features.forEach(function (feature) {
    list.appendChild(el("li", "", feature));
  });
  does.appendChild(list);
  article.appendChild(does);
  // article.appendChild(createVideo(project));
  article.appendChild(createLinks(project));
  return article;
}

function renderProjects() {
  const root = document.getElementById("projects");
  if (!root) return;

  GROUPS.forEach(function (group) {
    const items = PROJECTS.filter(function (project) {
      return project.group === group.key;
    });
    if (!items.length) return;

    const section = el("section", "project-group");
    section.id = group.id;
    const inner = el("div", "wrap");
    inner.appendChild(el("h2", "section-title", group.title));
    items.forEach(function (project) {
      const card = createProject(project);
      card.classList.add("reveal");
      inner.appendChild(card);
    });
    section.appendChild(inner);
    root.appendChild(section);
  });

  if (!("IntersectionObserver" in window)) {
    root.querySelectorAll(".reveal").forEach(function (card) {
      card.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });

  root.querySelectorAll(".reveal").forEach(function (section) {
    observer.observe(section);
  });
}

function setupAutoScroll() {
  const controls = document.getElementById("record-controls");
  const autoButton = document.getElementById("auto-scroll");
  const speedButtons = document.querySelectorAll("[data-speed]");
  if (!controls || !autoButton) return;

  let playing = false;
  let speed = 1;
  let frame = 0;
  let lastTime = 0;

  function maxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function updateButton() {
    autoButton.textContent = playing ? "Pause" : "Auto-scroll";
    autoButton.setAttribute("aria-pressed", playing ? "true" : "false");
  }

  function stopScroll() {
    playing = false;
    lastTime = 0;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    updateButton();
  }

  function tick(now) {
    if (!playing) return;
    if (!lastTime) lastTime = now;
    const delta = Math.min(now - lastTime, 50);
    lastTime = now;
    const limit = maxScroll();
    const next = window.scrollY + (PIXELS_PER_SECOND * speed * delta) / 1000;

    if (next >= limit - 1) {
      window.scrollTo(0, limit);
      stopScroll();
      return;
    }

    window.scrollTo(0, next);
    frame = requestAnimationFrame(tick);
  }

  function startScroll() {
    if (window.scrollY >= maxScroll() - 1) {
      window.scrollTo(0, 0);
    }
    playing = true;
    lastTime = 0;
    updateButton();
    frame = requestAnimationFrame(tick);
  }

  autoButton.addEventListener("click", function () {
    if (playing) stopScroll();
    else startScroll();
  });

  speedButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      speed = Number(button.getAttribute("data-speed")) || 1;
      speedButtons.forEach(function (item) {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
  });

  document.addEventListener("keydown", function (event) {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (event.key === "h" || event.key === "H") {
      event.preventDefault();
      const hidden = controls.classList.toggle("is-hidden");
      controls.setAttribute("aria-hidden", hidden ? "true" : "false");
    }

    if (event.key === "Escape") {
      stopScroll();
    }
  });
}

function setupViewProjects() {
  const link = document.querySelector('a[href="#projects"]');
  const target = document.getElementById("projects");
  if (!link || !target) return;

  link.addEventListener("click", function (event) {
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderProjects();
  setupAutoScroll();
  setupViewProjects();
});
