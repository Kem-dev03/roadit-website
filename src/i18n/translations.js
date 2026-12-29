// All site copy, per language. Facts follow https://roadit.eu.

// Order shown in the switcher: English, Russian, Czech.
export const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "cs", label: "CS", name: "Čeština" },
];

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
      language: "Language",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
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
      items: {
        backend: "APIs, queues and databases built to grow with you",
        frontend: "Fast, responsive interfaces for complex products",
        integrations: "Payment gateways, CRMs and data pipelines, connected",
        cloud: "Reliable infrastructure and delivery workflows",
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

  ru: {
    meta: { title: "RoadIT — студия разработки в Праге" },
    nav: {
      about: "О нас",
      work: "Проекты",
      service: "Услуги",
      contact: "Контакты",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      language: "Язык",
      toLight: "Включить дневной режим",
      toDark: "Включить ночной режим",
    },
    hero: {
      tag: "Прага • Работаем по всему миру",
      titleStart: "Давайте создавать",
      titleEnd: "софт вместе!",
      desc: "От первого наброска до готового к запуску продукта. Мы создаём технологии, которые двигают ваш бизнес вперёд.",
      stackLabel: "Технологии, с которыми мы работаем",
    },
    about: {
      title: "О нас",
      text: "Мы — независимая студия разработки из Праги. От первого наброска до готового к запуску продукта мы создаём технологии, которые двигают ваш бизнес вперёд, — с ясной коммуникацией, продуманной инженерией и общим пониманием того, куда мы движемся.",
    },
    projects: {
      title: "Проекты",
      subtitle: "Задачи, за которые мы берёмся.",
      cta: "Обсудить похожий проект",
      items: {
        backend: "API, очереди и базы данных, которые растут вместе с вами",
        frontend: "Быстрые адаптивные интерфейсы для сложных продуктов",
        integrations: "Платёжные шлюзы, CRM и конвейеры данных в одной связке",
        cloud: "Надёжная инфраструктура и процессы поставки",
      },
    },
    services: {
      title: ["Посмотрите,", "что мы можем", "для вас сделать"],
      items: {
        backend: {
          title: "Backend-разработка",
          text: "Надёжный фундамент для амбициозных продуктов. API, очереди, базы данных и архитектура, которая растёт вместе с вами.",
        },
        frontend: {
          title: "Frontend-разработка",
          text: "Быстрые адаптивные интерфейсы, с которыми даже сложные продукты ощущаются простыми и понятными.",
        },
        integrations: {
          title: "Интеграции и данные",
          text: "Связываем инструменты, на которых держится ваш бизнес: от платёжных шлюзов и CRM до конвейеров данных.",
        },
        cloud: {
          title: "Облако и поставка",
          text: "Надёжная инфраструктура и практичные процессы поставки, чтобы ваш продукт работал без сбоев.",
        },
      },
    },
    contact: {
      title: "Свяжитесь с нами!",
      subtitle: "Чем мы можем помочь?",
      watermark: "Есть проект?",
      otherTopic: "Другое",
      fields: { name: "Имя", email: "Email", message: "Детали проекта" },
      errors: {
        name: "Пожалуйста, укажите имя.",
        email: "Введите корректный email.",
        message:
          "Пара предложений (от 20 символов) поможет нам ответить быстрее.",
      },
      submit: "Отправить",
      sending: "Отправка…",
      retry: "Попробовать снова",
      successTitle: "Спасибо! Ваше сообщение отправлено.",
      successText: "Мы ответим на {email} как можно скорее.",
      again: "Написать ещё",
      errorTitle: "Сообщение не отправлено.",
      errorNetwork: "Ошибка сети. Проверьте подключение и попробуйте снова.",
      errorConfig: "Форма пока не настроена.",
      errorGeneric: "Что-то пошло не так на нашей стороне.",
      errorDirect: "Вы также можете написать нам напрямую:",
      emailLabel: "Почта",
      locationLabel: "Где мы",
      location: "Прага, Чехия",
      locationNote: "Работаем удалённо по всему миру",
    },
    footer: {
      text: "RoadIT — независимая студия разработки в Праге. От первого наброска до готового продукта мы создаём технологии, которые двигают ваш бизнес вперёд.",
      rights: "Все права защищены.",
    },
  },

  cs: {
    meta: { title: "RoadIT — Softwarové studio v Praze" },
    nav: {
      about: "O nás",
      work: "Projekty",
      service: "Služby",
      contact: "Kontakt",
      openMenu: "Otevřít menu",
      closeMenu: "Zavřít menu",
      language: "Jazyk",
      toLight: "Přepnout na denní režim",
      toDark: "Přepnout na noční režim",
    },
    hero: {
      tag: "Sídlo v Praze • Pracujeme odkudkoli",
      titleStart: "Pojďme tvořit",
      titleEnd: "software společně!",
      desc: "Od prvního náčrtu po produkt připravený k nasazení. Stavíme technologie, které posouvají váš byznys kupředu.",
      stackLabel: "Technologie, se kterými pracujeme",
    },
    about: {
      title: "O nás",
      text: "Jsme nezávislé softwarové studio z Prahy. Od prvního náčrtu po produkt připravený k nasazení stavíme technologie, které posouvají váš byznys kupředu — s jasnou komunikací, promyšleným inženýrstvím a společnou představou o tom, kam směřujeme.",
    },
    projects: {
      title: "Projekty",
      subtitle: "Práce, do které se pouštíme.",
      cta: "Probrat podobný projekt",
      items: {
        backend: "API, fronty a databáze, které rostou spolu s vámi",
        frontend: "Rychlá a responzivní rozhraní pro složité produkty",
        integrations: "Propojené platební brány, CRM a datové pipeline",
        cloud: "Spolehlivá infrastruktura a procesy nasazení",
      },
    },
    services: {
      title: ["Podívejte se,", "co pro vás", "můžeme udělat"],
      items: {
        backend: {
          title: "Backendový vývoj",
          text: "Pevné základy pro ambiciózní produkty. API, fronty, databáze a architektura, která roste spolu s vámi.",
        },
        frontend: {
          title: "Frontendový vývoj",
          text: "Rychlá a responzivní rozhraní, díky kterým i složité produkty působí jednoduše a intuitivně.",
        },
        integrations: {
          title: "Integrace a data",
          text: "Propojíme nástroje, na kterých váš byznys stojí — od platebních bran a CRM až po datové pipeline.",
        },
        cloud: {
          title: "Cloud a nasazení",
          text: "Spolehlivá infrastruktura a praktické procesy nasazování, díky kterým váš produkt běží hladce.",
        },
      },
    },
    contact: {
      title: "Kontaktujte nás!",
      subtitle: "Co pro vás můžeme udělat?",
      watermark: "Máte projekt?",
      otherTopic: "Něco jiného",
      fields: {
        name: "Jméno",
        email: "E-mail",
        message: "Podrobnosti o projektu",
      },
      errors: {
        name: "Uveďte prosím své jméno.",
        email: "Zadejte prosím platnou e-mailovou adresu.",
        message: "Pár vět (alespoň 20 znaků) nám pomůže odpovědět rychleji.",
      },
      submit: "Odeslat zprávu",
      sending: "Odesílám…",
      retry: "Zkusit znovu",
      successTitle: "Děkujeme, vaše zpráva byla odeslána.",
      successText: "Odpovíme vám na {email} co nejdříve.",
      again: "Napsat další zprávu",
      errorTitle: "Zprávu se nepodařilo odeslat.",
      errorNetwork: "Chyba sítě. Zkontrolujte připojení a zkuste to znovu.",
      errorConfig: "Kontaktní formulář zatím není nastaven.",
      errorGeneric: "Na naší straně se něco pokazilo.",
      errorDirect: "Můžete nám také napsat přímo na",
      emailLabel: "E-mail",
      locationLabel: "Sídlo",
      location: "Praha, Česká republika",
      locationNote: "Pracujeme na dálku po celém světě",
    },
    footer: {
      text: "RoadIT je nezávislé softwarové studio v Praze. Od prvního náčrtu po hotový produkt stavíme technologie, které posouvají váš byznys kupředu.",
      rights: "Všechna práva vyhrazena.",
    },
  },
};
