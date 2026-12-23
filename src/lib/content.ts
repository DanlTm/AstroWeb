import gpsPhoto from "../assets/plans/gps.jpg";
import phonePhoto from "../assets/plans/phone.jpg";
// All the texts of the landing. In FleetPulse, loadLandingContent() returns this same shape from the CMS.
import type { LandingContent } from "./types";

const DOWNLOAD_URL = "https://github.com/DesarrolloSTB/fleetpulse/releases";
const CONTACT_EMAIL = "hello@fleetpulse.systems";

export const landingContent: LandingContent = {
  site: {
    siteName: "FleetPulse",
    menuLinks: [
      { label: "About", url: "#about" },
      { label: "Features", url: "#features" },
      { label: "Demo", url: "#demo" },
      { label: "Plans", url: "#plans" },
      { label: "Team", url: "#team" },
      { label: "Contact", url: "#contact" },
    ],
    signInLabel: "Sign in",
    signInUrl: "/app/",
    contactEyebrow: "Contact",
    contactTitle: "Let's talk about your fleet",
    contactText: "Tell us how many vehicles you have and how you track them today. We will show you FleetPulse working with your own trucks.",
    contactEmail: CONTACT_EMAIL,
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
        title: "Project",
        links: [
          { label: "About", url: "#about" },
          { label: "Who it is for", url: "#who-it-is-for" },
          { label: "GitHub repository", url: "https://github.com/DanlTm/AstroWeb" },
          { label: CONTACT_EMAIL, url: `mailto:${CONTACT_EMAIL}` },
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
  },
  hero: {
    badge: "Live GPS fleet tracking",
    title: "See every truck, every second.",
    subtitle: "FleetPulse shows your whole fleet on one live map, warns you when something goes wrong and lets your customers follow their shipment with a simple link.",
    primaryCta: { label: "Choose a plan", url: "#plans" },
    secondaryCta: { label: "Get FleetPulse", url: "#platforms" },
    ctaNote: "Your customers follow the trip without an account.",
  },
  page: {
    seo: {
      metaTitle: "FleetPulse – Live GPS fleet tracking",
      metaDescription: "See every truck on one live map, get alerts and share the location with your customers. Plans from $4 per vehicle per month.",
    },
    aboutHeader: {
      eyebrow: "About",
      title: "What is FleetPulse?",
      subtitle: "A platform that receives the location of your vehicles, shows it on a map and tells you when something needs your attention.",
    },
    problemsHeader: {
      eyebrow: "The problem today",
      title: "Tracking trucks by phone is slow and blind",
      subtitle: "Three problems of tracking trucks by phone, and what changes with FleetPulse.",
    },
    valueHeader: {
      eyebrow: "Why FleetPulse",
      title: "Start small and keep one system",
      subtitle: "Four decisions that make it easy to start and easy to grow.",
    },
    howHeader: {
      eyebrow: "How it works",
      title: "Start in three steps",
      subtitle: "From your first visit to your fleet on the map.",
    },
    featuresHeader: {
      eyebrow: "Features",
      title: "Everything your fleet needs, in one place",
      subtitle: "Built for logistics teams that move freight every day.",
    },
    demoHeader: {
      eyebrow: "Demo",
      title: "See FleetPulse in action",
      subtitle: "Real screens of the FleetPulse web app with demo vehicles.",
    },
    audiencesHeader: {
      eyebrow: "Who it is for",
      title: "One platform, three kinds of users",
      subtitle: "Each person sees exactly what they need, and nothing more.",
    },
    benefitsHeader: {
      eyebrow: "Benefits",
      title: "What each person gains",
      subtitle: "Real results for the team in the office, the driver on the road and the customer waiting.",
    },
    platformsHeader: {
      eyebrow: "Platforms",
      title: "Use FleetPulse wherever you work",
      subtitle: "The same account on the web, on your desktop and on Android.",
    },
    technologiesHeader: {
      eyebrow: "Technologies",
      title: "Built with proven tools",
      subtitle: "The technology stack behind the FleetPulse product across web, desktop, mobile and cloud.",
    },
    pricingHeader: {
      eyebrow: "Plans",
      title: "One price per vehicle, every month",
      subtitle: "Pay by card. Change or cancel your plan at any time. Prices in US dollars, plus IVA.",
    },
    plansNote: "The phone works in every plan. You do not need to buy a GPS.",
    gpsOptionsTitle: "How will we track your vehicle?",
    faqHeader: { eyebrow: "FAQ", title: "Frequently asked questions" },
    teamHeader: {
      eyebrow: "Team",
      title: "Built by three students",
      subtitle: "The development team behind this landing page.",
    },
    finalCtaTitle: "Ready to see your fleet live?",
    finalCtaText: "Install the app on a driver phone and see the truck on the map in minutes.",
    finalCtaPrimary: { label: "Download the Android app", url: DOWNLOAD_URL },
  },
  about: [
    {
      icon: "truck",
      title: "Made for transport",
      description: "For freight companies with many trucks, and for people who want to protect their own vehicle.",
    },
    {
      icon: "activity",
      title: "From the road to the map",
      description: "A GPS device or a phone sends the position. FleetPulse saves it and checks if it needs an alert.",
    },
    {
      icon: "monitor",
      title: "On the screen you have",
      description: "Use the browser in the office, the Windows app on your desk and the Android app on the road.",
    },
  ],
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
  values: [
    {
      icon: "smartphone",
      title: "Start with the phones you have",
      description: "You do not need to buy a device first. Add a GPS later, and mix both in the same fleet.",
    },
    {
      icon: "check",
      title: "A price you can see",
      description: "The price of each plan is on this page. Calculate your total before you talk to us.",
    },
    {
      icon: "lock",
      title: "Each person sees only their part",
      description: "Admins, vehicle owners and drivers use the same system, each one with their own access.",
    },
    {
      icon: "message",
      title: "Ask in your own words",
      description: "In the Business plan, write a question about your fleet and the assistant looks for the answer.",
    },
  ],
  steps: [
    {
      icon: "check",
      title: "Choose a plan",
      description: "Pick the plan that fits your number of vehicles.",
    },
    {
      icon: "smartphone",
      title: "Connect your vehicles",
      description: "Use the driver's phone or a GPS device.",
    },
    {
      icon: "map",
      title: "Follow every trip",
      description: "See your fleet on the live map and share a link with your customer.",
    },
  ],
  features: [
    {
      icon: "map",
      title: "Live map",
      description: "See every vehicle with its speed, ignition, battery and last report.",
    },
    {
      icon: "history",
      title: "Trips and route history",
      description: "Plan trips and review the routes of the last 7, 30 or 90 days.",
    },
    {
      icon: "bell",
      title: "Smart alerts",
      description: "SOS, off route, over speed, low battery, engine on and no signal.",
    },
    {
      icon: "qr",
      title: "Customer link and QR",
      description: "Share a trip or a vehicle with a link or a QR code.",
    },
    {
      icon: "sparkles",
      title: "AI assistant",
      description: "Ask questions about your fleet and get a daily report.",
    },
  ],
  demo: [
    {
      key: "live-map",
      title: "Live map",
      description: "Every vehicle on one map, with its state and speed.",
      alt: "FleetPulse web app live map showing demo vehicles with their state and speed",
    },
    {
      key: "alerts",
      title: "Alerts",
      description: "Speeding, off route and low battery alerts in one list.",
      alt: "FleetPulse web app alerts view listing speeding, off route and low battery alerts",
    },
    {
      key: "route-history",
      title: "Route history",
      description: "The route of a vehicle on a chosen day.",
      alt: "FleetPulse web app route history showing the path of a vehicle on a chosen day",
    },
    {
      key: "customer-link",
      title: "Customer link",
      description: "A customer follows the vehicle with a link, without an account.",
      alt: "FleetPulse customer tracking link view showing a vehicle without an account",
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
  benefits: [
    {
      icon: "building",
      title: "The company",
      description: "Fewer calls to make, faster answers when a truck leaves its route, and a clear history of every trip.",
    },
    {
      icon: "truck",
      title: "The driver",
      description: "Less time answering check-in calls, clear routes on the road, and a quick SOS button when help is needed.",
    },
    {
      icon: "package",
      title: "The final customer",
      description: "Peace of mind: they see where the shipment is at any time, with no need to call or create an account.",
    },
  ],
  platforms: [
    {
      icon: "globe",
      name: "Web",
      description: "Use FleetPulse in any browser.",
    },
    {
      icon: "monitor",
      name: "Desktop",
      description: "App for Windows.",
      linkLabel: "Download",
      linkUrl: DOWNLOAD_URL,
    },
    {
      icon: "smartphone",
      name: "Android",
      description: "App for drivers, with location and SOS.",
      linkLabel: "Download the Android app",
      linkUrl: DOWNLOAD_URL,
    },
  ],
  technologies: [
    {
      icon: "globe",
      name: "Web",
      description: "Fast browser apps for fleet teams, customers and the public site.",
      items: [
        { text: "React 19" },
        { text: "TypeScript" },
        { text: "Vite" },
        { text: "Leaflet" },
        { text: "TanStack Query" },
        { text: "STOMP WebSockets" },
        { text: "Astro" },
        { text: "WebAssembly (Rust)" },
      ],
    },
    {
      icon: "smartphone",
      name: "Desktop and mobile",
      description: "One codebase packaged for Windows and Android with native GPS.",
      items: [
        { text: "Tauri 2" },
        { text: "Rust" },
        { text: "Android" },
      ],
    },
    {
      icon: "shield",
      name: "Server",
      description: "Microservices, authentication, automation, billing and content.",
      items: [
        { text: "Java 21" },
        { text: "Spring Boot 4" },
        { text: "Spring Cloud" },
        { text: "Spring AI" },
        { text: "Keycloak" },
        { text: "Strapi 5" },
        { text: "n8n" },
        { text: "Stripe" },
        { text: "Sentry" },
      ],
    },
    {
      icon: "lock",
      name: "Data",
      description: "Relational, vector, document, cache and audit storage.",
      items: [
        { text: "PostgreSQL + pgvector" },
        { text: "MongoDB" },
        { text: "Redis" },
        { text: "DynamoDB" },
      ],
    },
  ],
  plans: [
    {
      name: "Personal",
      slug: "personal",
      pricePerVehicle: 4,
      gpsPricePerVehicle: 8,
      maxVehicles: 3,
      currency: "USD",
      highlighted: false,
      ctaLabel: "Choose a plan",
      features: [
        { text: "Live map, alerts and SOS" },
        { text: "7 days of route history" },
        { text: "Vehicle link with expiry" },
      ],
    },
    {
      name: "Fleet",
      slug: "fleet",
      pricePerVehicle: 8,
      gpsPricePerVehicle: 12,
      maxVehicles: 25,
      currency: "USD",
      highlighted: true,
      badge: "Most popular",
      ctaLabel: "Choose a plan",
      features: [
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
      gpsPricePerVehicle: 15,
      maxVehicles: 100,
      currency: "USD",
      highlighted: false,
      ctaLabel: "Choose a plan",
      features: [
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
  team: [
    {
      name: "Luis Daniel Tumbaco Pullopaxi",
      responsibility: "Project base and visual design.",
      initials: "LT",
    },
    {
      name: "Esteban Narváez",
      responsibility: "Price calculator, SEO, accessibility and deployment.",
      initials: "EN",
    },
    {
      name: "Bruno Sampedro",
      responsibility: "Content sections, documentation and final review.",
      initials: "BS",
    },
  ],
};
