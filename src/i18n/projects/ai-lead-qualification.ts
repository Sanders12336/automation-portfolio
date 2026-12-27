
export const technologies = [
  "n8n",
  "Telegram Bot API",
  "OpenRouter",
  "NVIDIA Nemotron",
  "Google Sheets",
  "n8n Data Tables",
];

export const sections = {
  en: {
    hero: {
      back: "← Back to Projects",
      eyebrow: "AI & BUSINESS PROCESS AUTOMATION",
      title: "AI-Powered Lead Qualification & Intake Automation",
      intro:
        "An n8n-based Telegram bot that automates lead collection and initial qualification using AI. It supports guided five-step conversations and quick single-message submissions, evaluates incoming leads, stores structured data in Google Sheets, and instantly notifies managers about high-priority opportunities.",
      meta: [
        "Project Type: AI & Business Process Automation",
        "Status: Prototype",
        "Source: Telegram Bot",
      ],
    },
    business: {
      eyebrow: "01 · BUSINESS CHALLENGE",
      title: "The Challenge",
      paragraphs: [
        "Businesses often receive customer inquiries through messaging channels, but manually collecting and evaluating each request takes time and can delay responses to promising prospects.",
        "Without a structured process, managers need to gather essential details such as service requirements, budget, timeline and contact information before they can assess the potential value of an inquiry.",
        "The goal was to create an automated workflow that collects customer information, evaluates incoming requests and helps managers identify high-priority opportunities.",
      ],
    },
    solution: {
      eyebrow: "02 · SOLUTION",
      title: "The Solution",
      paragraphs: [
        "An AI-powered Telegram bot built with n8n automates customer inquiry collection and initial lead qualification.",
        "The bot supports two interaction modes. In guided mode, customers answer five sequential questions about the required service, project task, budget, deadline and contact information. In quick mode, a customer can submit the entire request in a single message.",
        "The AI analyzes each submission, extracts structured information and assigns a priority category: Hot, Warm or Cold. The results are saved in Google Sheets, while managers receive Telegram notifications about Hot leads. Every customer receives an automated confirmation.",
      ],
    },
    architecture: {
      eyebrow: "03 · SYSTEM ARCHITECTURE",
      title: "System Architecture",
      intro:
        "The solution uses n8n as the central automation platform, connecting Telegram, session management, AI processing, data storage and notifications.",
      items: [
        [
          "Lead Source",
          "Telegram Bot API — receives customer messages, commands and interactive button events.",
        ],
        [
          "Automation Layer",
          "n8n — manages conversation flows, business logic, AI processing and conditional routing.",
        ],
        [
          "Session Management",
          "n8n Data Tables — store active conversation sessions and collected customer answers.",
        ],
        [
          "AI Processing",
          "OpenRouter — provides access to the AI model. The current implementation uses NVIDIA Nemotron, with the flexibility to switch to another supported model.",
        ],
        [
          "Structured Data",
          "Structured Output Parser — standardizes AI responses. Google Sheets — stores qualified lead records.",
        ],
        [
          "Communication",
          "Telegram Notifications — delivers Hot lead alerts to managers and confirmation messages to customers.",
        ],
      ],
    },
    evidence: {
      eyebrow: "04 · IMPLEMENTATION EVIDENCE",
      title: "From Workflow to Real Interaction",
      intro:
        "The screenshots below demonstrate the implemented automation workflow, the customer interaction through Telegram and the notification sent to the manager after a Hot lead is identified.",
      images: [
        {
          src: "/images/projects-lead-qualification/workflow.png",
          alt: "n8n lead qualification automation workflow",
          caption: "n8n workflow — lead qualification automation logic",
        },
        {
          src: "/images/projects-lead-qualification/telegram-dialog.png",
          alt: "Telegram bot guided conversation with a customer",
          caption: "Telegram bot — five-step customer intake conversation",
        },
        {
          src: "/images/projects-lead-qualification/hot-lead-notification.png",
          alt: "Telegram notification about a qualified Hot lead",
          caption: "Manager notification — Hot lead details",
        },
      ],
    },
    workflow: {
      eyebrow: "05 · WORKFLOW",
      title: "How It Works",
      items: [
        [
          "Message Reception & Routing",
          "Telegram Trigger receives customer messages and button interactions. n8n parses the input and identifies commands or incoming inquiries.",
        ],
        [
          "Guided Conversation",
          "The bot asks five questions and stores customer answers in n8n Data Tables. The session tracks the current conversation step.",
        ],
        [
          "Quick Submission",
          "If no active session exists, an incoming text message is processed directly as a complete lead submission.",
        ],
        [
          "AI Analysis & Qualification",
          "The AI model extracts relevant information, normalizes deadlines and assigns a Hot, Warm or Cold priority score. Structured Output Parser enforces a consistent JSON format.",
        ],
        [
          "Data Storage",
          "The structured lead information is saved in the Google Sheets Leads spreadsheet.",
        ],
        [
          "Conditional Notifications",
          "Managers receive an immediate Telegram notification for Hot leads. Every customer receives an automated confirmation message.",
        ],
      ],
    },
    scoring: {
      eyebrow: "06 · AI LEAD SCORING",
      title: "AI-Powered Lead Qualification",
      intro:
        "The AI component evaluates customer inquiries based on task clarity, available budget and implementation timeline.",
      items: [
        [
          "Hot Lead",
          "A clearly defined task, a specific budget or budget range, and an implementation deadline within one month, inclusive.",
        ],
        [
          "Warm Lead",
          "Requests that contain some relevant project information but do not meet all Hot lead qualification criteria.",
        ],
        [
          "Cold Lead",
          "Requests that provide neither a clearly defined task nor a budget.",
        ],
        [
          "Structured AI Output",
          "Each assessment includes service category, task, budget, deadline, contact, priority score, summary and qualification reason.",
        ],
      ],
      security:
        "The AI prompt also includes security instructions that treat customer messages as untrusted input. Attempts to manipulate qualification rules or force a specific score are explicitly rejected.",
    },
    impact: {
      eyebrow: "07 · RESULTS & BUSINESS IMPACT",
      title: "Business Impact",
      intro:
        "The prototype demonstrates how AI and workflow automation can streamline the initial stages of lead management.",
      items: [
        [
          "Automated Lead Collection",
          "Customers can submit inquiries through a guided conversation or a single message.",
        ],
        [
          "AI-Based Qualification",
          "Incoming requests are automatically categorized by priority, helping managers identify promising opportunities.",
        ],
        [
          "Structured Data Management",
          "Customer information and qualification results are stored consistently in Google Sheets.",
        ],
        [
          "Automated Communication",
          "Managers receive alerts about Hot leads, while customers receive automatic submission confirmations.",
        ],
      ],
      note:
        "Note: These are functional outcomes of the implemented workflow. Quantitative performance improvements and financial impact have not yet been measured.",
    },
    next: {
      eyebrow: "08 · LIMITATIONS & FUTURE IMPROVEMENTS",
      title: "Next Steps",
      intro:
        "The current implementation provides a foundation for further development. Several improvements have been identified to increase reliability, validation and integration capabilities.",
      items: [
        [
          "Input Validation",
          "Add format validation for customer contact information and budget values.",
        ],
        [
          "Error Handling",
          "Implement a dedicated Error Workflow to handle AI failures, notify customers and preserve incomplete requests.",
        ],
        [
          "Advanced Session Management",
          "Improve session handling to reduce the risk of data loss during interrupted AI processing.",
        ],
        [
          "CRM Integration",
          "Connect a dedicated CRM system instead of using Google Sheets as the primary lead database.",
        ],
        [
          "Multi-User Testing",
          "Test simultaneous conversations and improve reliability under concurrent usage.",
        ],
        [
          "Flexible AI Integration",
          "Evaluate alternative LLM models through OpenRouter to compare response quality, availability and operating costs.",
        ],
      ],
    },
  },

  uk: {
    hero: {
      back: "← Назад до проєктів",
      eyebrow: "ШІ ТА АВТОМАТИЗАЦІЯ БІЗНЕС-ПРОЦЕСІВ",
      title: "Автоматизація збору та кваліфікації лідів за допомогою ШІ",
      intro:
        "Telegram-бот на базі n8n автоматизує збір заявок і первинну кваліфікацію лідів за допомогою ШІ. Він підтримує покрокову розмову з п'яти запитань і швидке надсилання заявки одним повідомленням, аналізує вхідні звернення, зберігає структуровані дані в Google Sheets та миттєво сповіщає менеджерів про пріоритетні можливості.",
      meta: [
        "Тип проєкту: ШІ та автоматизація бізнес-процесів",
        "Статус: Прототип",
        "Джерело: Telegram-бот",
      ],
    },
    business: {
      eyebrow: "01 · БІЗНЕС-ЗАВДАННЯ",
      title: "Проблема",
      paragraphs: [
        "Компанії часто отримують звернення клієнтів через месенджери, але ручний збір та оцінювання кожної заявки потребують часу й можуть затримувати відповіді потенційно перспективним клієнтам.",
        "За відсутності структурованого процесу менеджерам доводиться самостійно збирати основну інформацію: вимоги до послуги, бюджет, терміни та контактні дані. Лише після цього вони можуть оцінити потенційну цінність звернення.",
        "Мета проєкту — створити автоматизований процес, який збирає інформацію про клієнтів, оцінює вхідні заявки та допомагає менеджерам визначати найпріоритетніші можливості.",
      ],
    },
    solution: {
      eyebrow: "02 · РІШЕННЯ",
      title: "Запропоноване рішення",
      paragraphs: [
        "Telegram-бот із підтримкою ШІ, побудований на n8n, автоматизує збір звернень клієнтів і первинну кваліфікацію лідів.",
        "Бот підтримує два режими взаємодії. У покроковому режимі клієнт відповідає на п'ять послідовних запитань про необхідну послугу, завдання проєкту, бюджет, терміни та контактну інформацію. У швидкому режимі клієнт може надіслати всю заявку одним повідомленням.",
        "ШІ аналізує кожну заявку, витягує структуровану інформацію та визначає категорію пріоритетності: Hot, Warm або Cold. Результати зберігаються в Google Sheets, а менеджери отримують повідомлення в Telegram про ліди категорії Hot. Кожен клієнт отримує автоматичне підтвердження.",
      ],
    },
    architecture: {
      eyebrow: "03 · АРХІТЕКТУРА СИСТЕМИ",
      title: "Архітектура системи",
      intro:
        "Рішення використовує n8n як центральну платформу автоматизації, що об'єднує Telegram, керування сесіями, обробку ШІ, зберігання даних і сповіщення.",
      items: [
        [
          "Джерело лідів",
          "Telegram Bot API — отримує повідомлення клієнтів, команди та події інтерактивних кнопок.",
        ],
        [
          "Рівень автоматизації",
          "n8n — керує сценаріями розмов, бізнес-логікою, обробкою ШІ та умовною маршрутизацією.",
        ],
        [
          "Керування сесіями",
          "n8n Data Tables — зберігають активні сесії розмов і зібрані відповіді клієнтів.",
        ],
        [
          "Обробка ШІ",
          "OpenRouter — забезпечує доступ до моделі ШІ. Поточна реалізація використовує NVIDIA Nemotron із можливістю переходу на іншу підтримувану модель.",
        ],
        [
          "Структуровані дані",
          "Structured Output Parser — стандартизує відповіді ШІ. Google Sheets — зберігає записи кваліфікованих лідів.",
        ],
        [
          "Комунікація",
          "Telegram Notifications — надсилає менеджерам сповіщення про ліди Hot, а клієнтам — повідомлення-підтвердження.",
        ],
      ],
    },
    evidence: {
      eyebrow: "04 · ПІДТВЕРДЖЕННЯ РЕАЛІЗАЦІЇ",
      title: "Від робочого процесу до реальної взаємодії",
      intro:
        "Наведені скриншоти демонструють реалізований сценарій автоматизації, взаємодію клієнта з ботом у Telegram та сповіщення менеджеру після визначення ліда категорії Hot.",
      images: [
        {
          src: "/images/projects-lead-qualification/workflow.png",
          alt: "Сценарій автоматизації кваліфікації лідів у n8n",
          caption: "Workflow у n8n — логіка автоматизації кваліфікації лідів",
        },
        {
          src: "/images/projects-lead-qualification/telegram-dialog.png",
          alt: "Покрокова розмова Telegram-бота з клієнтом",
          caption: "Telegram-бот — п'ять кроків збору інформації від клієнта",
        },
        {
          src: "/images/projects-lead-qualification/hot-lead-notification.png",
          alt: "Сповіщення Telegram про кваліфікований лід категорії Hot",
          caption: "Сповіщення менеджеру — інформація про лід Hot",
        },
      ],
    },
    workflow: {
      eyebrow: "05 · РОБОЧИЙ ПРОЦЕС",
      title: "Як це працює",
      items: [
        [
          "Отримання та маршрутизація повідомлень",
          "Telegram Trigger отримує повідомлення клієнтів і взаємодії з кнопками. n8n аналізує вхідні дані та визначає команди або нові звернення.",
        ],
        [
          "Покрокова розмова",
          "Бот ставить п'ять запитань і зберігає відповіді клієнта в n8n Data Tables. Сесія відстежує поточний крок розмови.",
        ],
        [
          "Швидке надсилання заявки",
          "Якщо активної сесії немає, вхідне текстове повідомлення одразу обробляється як повна заявка.",
        ],
        [
          "Аналіз і кваліфікація за допомогою ШІ",
          "Модель ШІ витягує потрібну інформацію, нормалізує терміни та визначає пріоритет Hot, Warm або Cold. Structured Output Parser забезпечує єдиний формат JSON.",
        ],
        [
          "Збереження даних",
          "Структурована інформація про лід зберігається в таблиці Leads у Google Sheets.",
        ],
        [
          "Умовні сповіщення",
          "Менеджери миттєво отримують повідомлення в Telegram про ліди Hot. Кожен клієнт отримує автоматичне повідомлення-підтвердження.",
        ],
      ],
    },
    scoring: {
      eyebrow: "06 · ОЦІНЮВАННЯ ЛІДІВ ЗА ДОПОМОГОЮ ШІ",
      title: "Кваліфікація лідів за допомогою ШІ",
      intro:
        "Компонент ШІ оцінює звернення клієнтів на основі чіткості завдання, доступного бюджету та термінів реалізації.",
      items: [
        [
          "Hot Lead",
          "Чітко сформульоване завдання, конкретний бюджет або його діапазон і термін реалізації до одного місяця включно.",
        ],
        [
          "Warm Lead",
          "Звернення містить певну корисну інформацію про проєкт, але не відповідає всім критеріям кваліфікації Hot.",
        ],
        [
          "Cold Lead",
          "Звернення не містить ані чітко визначеного завдання, ані бюджету.",
        ],
        [
          "Структурований результат ШІ",
          "Кожна оцінка містить категорію послуги, завдання, бюджет, термін, контакт, пріоритет, підсумок і причину кваліфікації.",
        ],
      ],
      security:
        "Промпт ШІ також містить інструкції безпеки, які визначають повідомлення клієнтів як недовірені вхідні дані. Спроби змінити правила кваліфікації або примусово встановити певну оцінку відхиляються.",
    },
    impact: {
      eyebrow: "07 · РЕЗУЛЬТАТИ ТА ВПЛИВ НА БІЗНЕС",
      title: "Вплив на бізнес",
      intro:
        "Прототип демонструє, як ШІ та автоматизація робочих процесів можуть оптимізувати початкові етапи роботи з лідами.",
      items: [
        [
          "Автоматизований збір лідів",
          "Клієнти можуть надсилати звернення через покрокову розмову або одним повідомленням.",
        ],
        [
          "Кваліфікація за допомогою ШІ",
          "Вхідні звернення автоматично розподіляються за пріоритетністю, допомагаючи менеджерам визначати перспективні можливості.",
        ],
        [
          "Структуроване керування даними",
          "Інформація про клієнтів і результати кваліфікації послідовно зберігаються в Google Sheets.",
        ],
        [
          "Автоматизована комунікація",
          "Менеджери отримують сповіщення про ліди Hot, а клієнти — автоматичні підтвердження надсилання заявки.",
        ],
      ],
      note:
        "Примітка: це функціональні результати реалізованого робочого процесу. Кількісні покращення продуктивності та фінансовий ефект поки не вимірювалися.",
    },
    next: {
      eyebrow: "08 · ОБМЕЖЕННЯ ТА ПОДАЛЬШІ ВДОСКОНАЛЕННЯ",
      title: "Наступні кроки",
      intro:
        "Поточна реалізація створює основу для подальшого розвитку. Визначено кілька напрямів удосконалення для підвищення надійності, якості перевірки даних і можливостей інтеграції.",
      items: [
        [
          "Перевірка вхідних даних",
          "Додати перевірку форматів контактної інформації клієнтів і значень бюджету.",
        ],
        [
          "Обробка помилок",
          "Реалізувати окремий Error Workflow для обробки збоїв ШІ, сповіщення клієнтів і збереження незавершених заявок.",
        ],
        [
          "Розширене керування сесіями",
          "Удосконалити керування сесіями, щоб зменшити ризик втрати даних у разі переривання обробки ШІ.",
        ],
        [
          "Інтеграція з CRM",
          "Підключити спеціалізовану CRM-систему замість використання Google Sheets як основної бази лідів.",
        ],
        [
          "Тестування з кількома користувачами",
          "Перевірити одночасні розмови та підвищити надійність за паралельного використання.",
        ],
        [
          "Гнучка інтеграція ШІ",
          "Оцінити альтернативні LLM-моделі через OpenRouter, порівняти якість відповідей, доступність і вартість експлуатації.",
        ],
      ],
    },
  },

  ru: {
    hero: {
      back: "← Назад к проектам",
      eyebrow: "ИИ И АВТОМАТИЗАЦИЯ БИЗНЕС-ПРОЦЕССОВ",
      title: "Автоматизация сбора и квалификации лидов с помощью ИИ",
      intro:
        "Telegram-бот на базе n8n автоматизирует сбор заявок и первичную квалификацию лидов с помощью ИИ. Он поддерживает пошаговый диалог из пяти вопросов и быструю отправку заявки одним сообщением, анализирует входящие обращения, сохраняет структурированные данные в Google Sheets и мгновенно уведомляет менеджеров о приоритетных возможностях.",
      meta: [
        "Тип проекта: ИИ и автоматизация бизнес-процессов",
        "Статус: Прототип",
        "Источник: Telegram-бот",
      ],
    },
    business: {
      eyebrow: "01 · БИЗНЕС-ЗАДАЧА",
      title: "Проблема",
      paragraphs: [
        "Компании часто получают обращения клиентов через мессенджеры, но ручной сбор и оценка каждой заявки требуют времени и могут задерживать ответы перспективным потенциальным клиентам.",
        "При отсутствии структурированного процесса менеджерам приходится самостоятельно собирать основные сведения: требования к услуге, бюджет, сроки и контактную информацию. Только после этого они могут оценить потенциальную ценность обращения.",
        "Цель проекта — создать автоматизированный процесс, который собирает информацию о клиентах, оценивает входящие заявки и помогает менеджерам определять наиболее приоритетные возможности.",
      ],
    },
    solution: {
      eyebrow: "02 · РЕШЕНИЕ",
      title: "Предлагаемое решение",
      paragraphs: [
        "Telegram-бот с поддержкой ИИ, построенный на n8n, автоматизирует сбор обращений клиентов и первичную квалификацию лидов.",
        "Бот поддерживает два режима взаимодействия. В пошаговом режиме клиент отвечает на пять последовательных вопросов о необходимой услуге, задаче проекта, бюджете, сроках и контактной информации. В быстром режиме клиент может отправить всю заявку одним сообщением.",
        "ИИ анализирует каждую заявку, извлекает структурированную информацию и определяет категорию приоритета: Hot, Warm или Cold. Результаты сохраняются в Google Sheets, а менеджеры получают уведомления в Telegram о лидах категории Hot. Каждый клиент получает автоматическое подтверждение.",
      ],
    },
    architecture: {
      eyebrow: "03 · АРХИТЕКТУРА СИСТЕМЫ",
      title: "Архитектура системы",
      intro:
        "Решение использует n8n как центральную платформу автоматизации, объединяющую Telegram, управление сессиями, обработку ИИ, хранение данных и уведомления.",
      items: [
        [
          "Источник лидов",
          "Telegram Bot API — получает сообщения клиентов, команды и события интерактивных кнопок.",
        ],
        [
          "Уровень автоматизации",
          "n8n — управляет сценариями диалогов, бизнес-логикой, обработкой ИИ и условной маршрутизацией.",
        ],
        [
          "Управление сессиями",
          "n8n Data Tables — хранят активные сессии диалогов и собранные ответы клиентов.",
        ],
        [
          "Обработка ИИ",
          "OpenRouter — обеспечивает доступ к модели ИИ. Текущая реализация использует NVIDIA Nemotron с возможностью перехода на другую поддерживаемую модель.",
        ],
        [
          "Структурированные данные",
          "Structured Output Parser — стандартизирует ответы ИИ. Google Sheets — хранит записи квалифицированных лидов.",
        ],
        [
          "Коммуникация",
          "Telegram Notifications — отправляет менеджерам уведомления о лидах Hot, а клиентам — сообщения-подтверждения.",
        ],
      ],
    },
    evidence: {
      eyebrow: "04 · ПОДТВЕРЖДЕНИЕ РЕАЛИЗАЦИИ",
      title: "От рабочего процесса к реальному взаимодействию",
      intro:
        "Представленные скриншоты демонстрируют реализованный сценарий автоматизации, взаимодействие клиента с ботом в Telegram и уведомление менеджеру после определения лида категории Hot.",
      images: [
        {
          src: "/images/projects-lead-qualification/workflow.png",
          alt: "Сценарий автоматизации квалификации лидов в n8n",
          caption: "Workflow в n8n — логика автоматизации квалификации лидов",
        },
        {
          src: "/images/projects-lead-qualification/telegram-dialog.png",
          alt: "Пошаговый диалог Telegram-бота с клиентом",
          caption: "Telegram-бот — пять шагов сбора информации от клиента",
        },
        {
          src: "/images/projects-lead-qualification/hot-lead-notification.png",
          alt: "Уведомление Telegram о квалифицированном лиде категории Hot",
          caption: "Уведомление менеджеру — информация о лиде Hot",
        },
      ],
    },
    workflow: {
      eyebrow: "05 · РАБОЧИЙ ПРОЦЕСС",
      title: "Как это работает",
      items: [
        [
          "Получение и маршрутизация сообщений",
          "Telegram Trigger получает сообщения клиентов и взаимодействия с кнопками. n8n анализирует входные данные и определяет команды или новые обращения.",
        ],
        [
          "Пошаговый диалог",
          "Бот задает пять вопросов и сохраняет ответы клиента в n8n Data Tables. Сессия отслеживает текущий шаг диалога.",
        ],
        [
          "Быстрая отправка заявки",
          "Если активной сессии нет, входящее текстовое сообщение сразу обрабатывается как полная заявка.",
        ],
        [
          "Анализ и квалификация с помощью ИИ",
          "Модель ИИ извлекает необходимую информацию, нормализует сроки и определяет приоритет Hot, Warm или Cold. Structured Output Parser обеспечивает единый формат JSON.",
        ],
        [
          "Сохранение данных",
          "Структурированная информация о лиде сохраняется в таблице Leads в Google Sheets.",
        ],
        [
          "Условные уведомления",
          "Менеджеры мгновенно получают уведомление в Telegram о лидах Hot. Каждый клиент получает автоматическое сообщение-подтверждение.",
        ],
      ],
    },
    scoring: {
      eyebrow: "06 · ОЦЕНКА ЛИДОВ С ПОМОЩЬЮ ИИ",
      title: "Квалификация лидов с помощью ИИ",
      intro:
        "Компонент ИИ оценивает обращения клиентов на основе четкости задачи, доступного бюджета и сроков реализации.",
      items: [
        [
          "Hot Lead",
          "Четко сформулированная задача, конкретный бюджет или его диапазон и срок реализации до одного месяца включительно.",
        ],
        [
          "Warm Lead",
          "Обращения, содержащие некоторую полезную информацию о проекте, но не соответствующие всем критериям квалификации Hot.",
        ],
        [
          "Cold Lead",
          "Обращения, в которых нет ни четко определенной задачи, ни бюджета.",
        ],
        [
          "Структурированный результат ИИ",
          "Каждая оценка включает категорию услуги, задачу, бюджет, срок, контакт, приоритет, краткое описание и причину квалификации.",
        ],
      ],
      security:
        "Промпт ИИ также содержит инструкции безопасности, которые определяют сообщения клиентов как недоверенные входные данные. Попытки изменить правила квалификации или принудительно установить определенную оценку явно отклоняются.",
    },
    impact: {
      eyebrow: "07 · РЕЗУЛЬТАТЫ И ВЛИЯНИЕ НА БИЗНЕС",
      title: "Влияние на бизнес",
      intro:
        "Прототип демонстрирует, как ИИ и автоматизация рабочих процессов могут оптимизировать начальные этапы работы с лидами.",
      items: [
        [
          "Автоматизированный сбор лидов",
          "Клиенты могут отправлять обращения через пошаговый диалог или одним сообщением.",
        ],
        [
          "Квалификация на основе ИИ",
          "Входящие обращения автоматически распределяются по приоритетности, помогая менеджерам выявлять перспективные возможности.",
        ],
        [
          "Структурированное управление данными",
          "Информация о клиентах и результаты квалификации последовательно сохраняются в Google Sheets.",
        ],
        [
          "Автоматизированная коммуникация",
          "Менеджеры получают уведомления о лидах Hot, а клиенты — автоматические подтверждения отправки заявки.",
        ],
      ],
      note:
        "Примечание: это функциональные результаты реализованного рабочего процесса. Количественные улучшения производительности и финансовый эффект пока не измерялись.",
    },
    next: {
      eyebrow: "08 · ОГРАНИЧЕНИЯ И ДАЛЬНЕЙШИЕ УЛУЧШЕНИЯ",
      title: "Следующие шаги",
      intro:
        "Текущая реализация создает основу для дальнейшего развития. Определены несколько направлений улучшения для повышения надежности, качества проверки данных и возможностей интеграции.",
      items: [
        [
          "Проверка входных данных",
          "Добавить проверку форматов контактной информации клиентов и значений бюджета.",
        ],
        [
          "Обработка ошибок",
          "Реализовать отдельный Error Workflow для обработки сбоев ИИ, уведомления клиентов и сохранения незавершенных заявок.",
        ],
        [
          "Расширенное управление сессиями",
          "Усовершенствовать управление сессиями, чтобы снизить риск потери данных при прерывании обработки ИИ.",
        ],
        [
          "Интеграция с CRM",
          "Подключить специализированную CRM-систему вместо использования Google Sheets в качестве основной базы лидов.",
        ],
        [
          "Тестирование с несколькими пользователями",
          "Проверить одновременные диалоги и повысить надежность при параллельном использовании.",
        ],
        [
          "Гибкая интеграция ИИ",
          "Оценить альтернативные LLM-модели через OpenRouter, сравнить качество ответов, доступность и стоимость эксплуатации.",
        ],
      ],
    },
  },
};