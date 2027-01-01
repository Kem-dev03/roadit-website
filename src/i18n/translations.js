// All site copy (English only). Facts follow https://roadit.eu.

// Order shown in the switcher: English, Russian, Czech.
export const translations = {
  en: {
    meta: { title: "RoadIT — Software studio in Prague" },
    nav: {
      about: "About",
      work: "Projects",
      service: "Services",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
      cta: "Let's talk",
    },
    hero: {
      tag: "Prague-based • Working everywhere",
      titleStart: "Let's make",
      titleEnd: "software together!",
      desc: "From first sketch to production-ready product. We build the technology that moves your business forward.",
      stackLabel: "Technologies we work with",
    },
    about: {
      title: "About us",
      text: "We're an independent software studio based in Prague. From first sketch to production-ready product, we build the technology that moves your business forward — with clear communication, thoughtful engineering, and a shared sense of where we're going.",
    },
    projects: {
      title: "Projects",
      subtitle: "The kind of work we take on.",
      cta: "Discuss a similar project",
      showDetails: "Show details",
      hideDetails: "Hide details",
      items: {
        backend: "APIs, queues and databases built to grow with you",
        frontend: "Fast, responsive interfaces for complex products",
        integrations: "Payment gateways, CRMs and data pipelines, connected",
        cloud: "Reliable infrastructure and delivery workflows",
      },
      details: {
        backend: {
          text: "The server side of your product: clean APIs, background jobs and data models that stay fast as traffic and features grow.",
          points: [
            "APIs in PHP, Laravel and Symfony",
            "Queues, jobs and scheduled tasks",
            "Database design and performance tuning",
          ],
        },
        frontend: {
          text: "Interfaces built with Vue or React and TypeScript, designed to load fast and stay easy to use on any screen.",
          points: [
            "Responsive layouts for every device",
            "Component-based UI that is easy to extend",
            "Accessible, performance-focused builds",
          ],
        },
        integrations: {
          text: "We connect your product to the services it depends on and keep data flowing reliably between them.",
          points: [
            "Payment gateway integrations",
            "CRM and third-party API connections",
            "Data pipelines and synchronisation",
          ],
        },
        cloud: {
          text: "Containerised environments and automated delivery, so new releases reach your users safely and predictably.",
          points: [
            "Docker-based environments",
            "CI/CD pipelines with automated checks",
            "Monitoring and smooth releases",
          ],
        },
      },
    },
    services: {
      title: ["See what", "we can do", "for you"],
      items: {
        backend: {
          title: "Backend engineering",
          text: "Robust foundations for ambitious products. APIs, queues, databases, and architecture built to grow with you.",
        },
        frontend: {
          title: "Frontend development",
          text: "Fast, responsive interfaces that make complex products feel simple and intuitive to use.",
        },
        integrations: {
          title: "Integrations & data",
          text: "Connect the tools your business depends on, from payment gateways and CRMs to data pipelines.",
        },
        cloud: {
          title: "Cloud & delivery",
          text: "Reliable infrastructure and practical delivery workflows that help your product run smoothly.",
        },
      },
    },
    contact: {
      title: "Contact us!",
      subtitle: "What can we do for you?",
      watermark: "Have a project?",
      otherTopic: "Something else",
      fields: { name: "Name", email: "Email", message: "Project details" },
      errors: {
        name: "Please tell us your name.",
        email: "Please enter a valid email address.",
        message:
          "A couple of sentences (20+ characters) helps us reply faster.",
      },
      submit: "Send message",
      sending: "Sending…",
      retry: "Try again",
      successTitle: "Thank you! Your message has been sent.",
      successText: "We'll reply to {email} as soon as possible.",
      again: "Write another message",
      errorTitle: "Message not sent.",
      errorNetwork:
        "Network error. Please check your connection and try again.",
      errorConfig: "The contact form isn't configured yet.",
      errorGeneric: "Something went wrong on our side.",
      errorDirect: "You can also write to us directly at",
      emailLabel: "Email",
      locationLabel: "Location",
      location: "Prague, Czech Republic",
      locationNote: "Working remotely, worldwide",
    },
    footer: {
      text: "RoadIT is an independent software studio in Prague. From first sketch to production-ready product, we build the technology that moves your business forward.",
      rights: "All rights reserved.",
    },
  },
};
