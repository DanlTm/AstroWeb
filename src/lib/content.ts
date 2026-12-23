import aiAssistant from "../assets/features/ai-assistant.png";
import customerLink from "../assets/features/customer-link.png";
import liveMap from "../assets/features/live-map.png";
import routeHistory from "../assets/features/route-history.png";
import smartAlerts from "../assets/features/smart-alerts.png";
import gpsPhoto from "../assets/plans/gps.jpg";
import phonePhoto from "../assets/plans/phone.jpg";
// All the texts of the landing. In FleetPulse, loadLandingContent() returns this same shape from the CMS.
import type { LandingContent, LegalPage } from "./types";

const DOWNLOAD_URL = "https://github.com/DesarrolloSTB/fleetpulse/releases";

export const landingContent: LandingContent = {
  site: {
    siteName: "FleetPulse",
    menuLinks: [
      { label: "Features", url: "#features" },
      { label: "Plans", url: "#plans" },
      { label: "Contact", url: "#contact" },
    ],
    signInLabel: "Sign in",
    signInUrl: "/app/",
    contactEyebrow: "Contact",
    contactTitle: "Let's talk about your fleet",
    contactText: "Tell us how many vehicles you have and how you track them today. We will show you FleetPulse working with your own trucks.",
    contactEmail: "hello@fleetpulse.app",
    contactLocation: "Quito, Ecuador",
    formName: { label: "Name", placeholder: "Your name" },
    formCompany: { label: "Company", placeholder: "Company name" },
    formEmail: { label: "Email", placeholder: "you@company.com" },
    formVehicles: { label: "Number of vehicles", placeholder: "e.g. 15" },
    formMessage: { label: "Message", placeholder: "How do you track your fleet today?" },
    formSubmitLabel: "Send message",
    footerText: "GPS fleet tracking for freight companies: live map, alerts, customer links.",
    footerColumns: [
      {
        title: "Product",
        links: [
          { label: "Features", url: "#features" },
          { label: "Platforms", url: "#platforms" },
          { label: "Pricing", url: "#plans" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Who it is for", url: "#who-it-is-for" },
          { label: "Contact", url: "#contact" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy policy", url: "/legal/privacy-policy" },
          { label: "Terms of use", url: "/legal/terms-of-use" },
        ],
      },
    ],
    copyright: "© 2026 FleetPulse. All rights reserved.",
    footerNote: "Made in Ecuador",
  },
  hero: {
    badge: "Live GPS fleet tracking",
    title: "See every truck, every second.",
    subtitle: "FleetPulse shows your whole fleet on one live map, warns you when something goes wrong and lets your customers follow their shipment with a simple link.",
    primaryCta: { label: "Choose a plan", url: "#plans" },
    secondaryCta: { label: "Get FleetPulse", url: "#platforms" },
    trustItems: [
      { text: "Web" },
      { text: "Desktop" },
      { text: "Android" },
    ],
  },
  page: {
    seo: {
      metaTitle: "FleetPulse – Live GPS fleet tracking",
      metaDescription: "See every truck on one live map, get alerts and share the location with your customers. Plans from $8 per vehicle per month.",
    },
    problemsHeader: {
      eyebrow: "The problem today",
      title: "Tracking trucks by phone is slow and blind",
      subtitle: "We listened to a freight company with 15 trucks. These are the three problems FleetPulse solves first.",
    },
    featuresHeader: {
      eyebrow: "Features",
      title: "Everything your fleet needs, in one place",
      subtitle: "Built for logistics teams that move freight every day.",
    },
    audiencesHeader: {
      eyebrow: "Who it is for",
      title: "One platform, three kinds of users",
      subtitle: "Each person sees exactly what they need, and nothing more.",
    },
    platformsHeader: {
      eyebrow: "Platforms",
      title: "Use FleetPulse wherever you work",
      subtitle: "The same account on the web, on your desktop and on Android.",
    },
    pricingHeader: {
      eyebrow: "Plans",
      title: "One price per vehicle, every month",
      subtitle: "Pay by card. Change or cancel your plan at any time. Prices in US dollars, plus IVA.",
    },
    gpsOptionsTitle: "How will we track your vehicle?",
    faqHeader: { eyebrow: "FAQ", title: "Frequently asked questions" },
    finalCtaTitle: "Ready to see your fleet live?",
    finalCtaText: "Install the app on a driver phone and see the truck on the map in minutes.",
    finalCtaPrimary: { label: "Download the Android app", url: DOWNLOAD_URL },
  },
  problems: [
    {
      icon: "phone",
      problem: "Calling every driver",
      problemText: "To know where each vehicle is, someone has to call the drivers one by one.",
      solution: "Live map",
      solutionText: "Every vehicle on one map with its status, updated every few seconds.",
    },
    {
      icon: "route",
      problem: "Detours found too late",
      problemText: "A vehicle leaves its route and nobody notices until the delivery is late.",
      solution: "Off route alert",
      solutionText: "FleetPulse warns you as soon as a vehicle leaves its planned route.",
    },
    {
      icon: "users",
      problem: "Customers calling all day",
      problemText: "Customers call to ask where their shipment is.",
      solution: "Link or QR",
      solutionText: "Send a link or a QR so the customer follows the vehicle without an account.",
    },
  ],
  features: [
    {
      icon: "map",
      title: "Live map",
      description: "See every vehicle with its speed, ignition, battery and last report.",
      image: liveMap,
    },
    {
      icon: "history",
      title: "Trips and route history",
      description: "Plan trips and review the routes of the last 7, 30 or 90 days.",
      image: routeHistory,
    },
    {
      icon: "bell",
      title: "Smart alerts",
      description: "SOS, off route, over speed, low battery, engine on and no signal.",
      image: smartAlerts,
    },
    {
      icon: "qr",
      title: "Customer link and QR",
      description: "Share a trip or a vehicle with a link or a QR code.",
      image: customerLink,
    },
    {
      icon: "sparkles",
      title: "AI assistant",
      description: "Ask questions about your fleet and get a daily report.",
      image: aiAssistant,
    },
  ],
  audiences: [
    {
      role: "company",
      icon: "building",
      title: "Company",
      description: "Fleet and Business plans. The account admin gives accounts to vehicle owners and drivers.",
    },
    {
      role: "personal-owner",
      icon: "car",
      title: "Personal owner",
      description: "Personal plan. Protect 1 to 3 vehicles with a GPS device or your own phone.",
    },
    {
      role: "customer",
      icon: "package",
      title: "Customer",
      description: "Follow a shipment with a link or a QR code, without an account.",
    },
  ],
  platforms: [
    {
      icon: "globe",
      name: "Web",
      description: "Use FleetPulse in any browser.",
      linkLabel: "Open the app",
      linkUrl: "/app/",
    },
    {
      icon: "monitor",
      name: "Desktop",
      description: "App for Windows, macOS and Linux.",
      linkLabel: "Download",
      linkUrl: DOWNLOAD_URL,
    },
    {
      icon: "smartphone",
      name: "Android",
      description: "App for drivers, with location and SOS.",
      linkLabel: "Download the APK",
      linkUrl: DOWNLOAD_URL,
    },
  ],
  plans: [
    {
      name: "Personal",
      slug: "personal",
      pricePerVehicle: 4,
      currency: "USD",
      highlighted: false,
      ctaLabel: "Choose plan",
      features: [
        { text: "Up to 3 vehicles" },
        { text: "Phone $4 or GPS $8 per vehicle per month" },
        { text: "Live map, alerts and SOS" },
        { text: "7 days of route history" },
        { text: "Vehicle link with expiry" },
      ],
    },
    {
      name: "Fleet",
      slug: "fleet",
      pricePerVehicle: 8,
      currency: "USD",
      highlighted: true,
      badge: "Most popular",
      ctaLabel: "Choose plan",
      features: [
        { text: "Up to 25 vehicles" },
        { text: "Phone $8 or GPS $12 per vehicle per month" },
        { text: "Account admin, vehicle owners and drivers" },
        { text: "Trips, saved routes and off route alert" },
        { text: "30 days of route history" },
        { text: "Trip link sent to the customer" },
      ],
    },
    {
      name: "Business",
      slug: "business",
      pricePerVehicle: 11,
      currency: "USD",
      highlighted: false,
      ctaLabel: "Choose plan",
      features: [
        { text: "Up to 100 vehicles" },
        { text: "Phone $11 or GPS $15 per vehicle per month" },
        { text: "Everything in Fleet" },
        { text: "90 days of route history" },
        { text: "AI assistant and semantic search" },
        { text: "Daily report written by AI" },
      ],
    },
  ],
  gpsOptions: [
    {
      name: "Use my phone",
      price: 0,
      billing: "free",
      description: "Every plan. The Android app sends the location while sharing is on.",
      image: phonePhoto,
    },
    {
      name: "Buy the GPS installed",
      price: 89,
      billing: "once",
      description: "WanWay GS10G with installation, setup and 1 year of warranty. It is yours. The SIM card is in the monthly price.",
      image: gpsPhoto,
    },
  ],
  faqs: [
    {
      question: "Can I use my phone instead of a GPS device?",
      answer: "Yes, in every plan. You choose the phone or a GPS for each vehicle.",
    },
    {
      question: "Does my customer need an account?",
      answer: "No. The customer opens a link or scans a QR code.",
    },
    {
      question: "Can I change my plan later?",
      answer: "Yes. You can change the plan from the app at any time.",
    },
  ],
};

export const legalPages: LegalPage[] = [
  {
    title: "Privacy policy",
    slug: "privacy-policy",
    content: [
      {
        type: "paragraph",
        children: [
          {
            type: "text",
            text: "Draft. FleetPulse stores the location of your vehicles, your account data and your payments only to give you the service. The final text must be reviewed by the Product Owner before going live.",
          },
        ],
      },
    ],
  },
  {
    title: "Terms of use",
    slug: "terms-of-use",
    content: [
      {
        type: "paragraph",
        children: [
          {
            type: "text",
            text: "Draft. By using FleetPulse you agree to pay your plan every month and to use the tracking only on vehicles you own or manage. The final text must be reviewed by the Product Owner before going live.",
          },
        ],
      },
    ],
  },
];
