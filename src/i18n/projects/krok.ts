
export const technologies = [
  "Wix",
  "n8n",
  "OpenAI API",
  "OpenRouter",
  "Zoho CRM",
  "Google Sheets",
  "Gmail",
  "Telegram",
  "Klaviyo API",
];

export const sections = {
  en: {
    hero: {
      back: "Back to Projects",
      category: "AI & BUSINESS PROCESS AUTOMATION",
      title: "Krok — AI Lead Qualification & Email Segmentation Funnel",
      description:
        "An integrated automation system that qualifies incoming leads using AI, synchronizes customer data across business systems and creates targeted email segments.",
      status: "Functional Prototype",
      meta: [
        { label: "Project Type", value: "AI-powered Lead Management" },
        { label: "Lead Source", value: "Wix Landing Page" },
        { label: "Automation Platform", value: "n8n" },
      ],
      contextLabel: "Project Context",
      context:
        "Krok is a fictional Ukrainian footwear brand created for this automation case study. The project demonstrates how AI and workflow automation can improve lead management and customer communication.",
    },
    challenge: {
      title: "Business Challenge",
      intro:
        "The fictional footwear brand Krok receives customer inquiries through a Wix landing page. Without an integrated automation system, incoming requests require manual review, processing and follow-up.",
      list: [
        "All incoming inquiries receive the same priority, regardless of purchase intent.",
        "Potentially valuable leads may wait alongside general inquiries instead of receiving timely attention.",
        "Customer information must be transferred manually between business systems.",
        "There is no automated email segmentation based on lead quality or purchase intent.",
        "Managers lack a consolidated daily overview of incoming leads and their statuses.",
      ],
    },
    architecture: {
      title: "System Architecture",
      intro:
        "The solution consists of three interconnected n8n workflows. Together, they automate real-time lead processing, synchronization of existing CRM contacts with Klaviyo and daily reporting for managers.",
      workflows: [
        {
          number: "01",
          title: "Real-time Lead Processing",
          description:
            "Receives landing page submissions, validates customer data, uses AI to qualify leads, updates CRM records, sends notifications and assigns Klaviyo segments.",
          flow: "Wix → n8n → AI → CRM → Notifications → Klaviyo",
        },
        {
          number: "02",
          title: "CRM to Klaviyo Synchronization",
          description:
            "Periodically retrieves existing contacts from Zoho CRM and transfers eligible email contacts to Klaviyo.",
          flow: "Schedule → Zoho CRM → n8n → Klaviyo",
        },
        {
          number: "03",
          title: "Daily Manager Report",
          description:
            "Retrieves lead data from Zoho CRM, groups records by status, generates an AI-assisted summary and sends it to the manager through Telegram.",
          flow: "Schedule → Zoho CRM → Aggregation → LLM → Telegram",
        },
      ],
    },
    leadProcessing: {
      title: "Workflow 1 — Real-time Lead Processing",
      intro:
        "The primary workflow processes each new landing page submission. It validates the incoming information, checks for duplicates, evaluates the lead using AI and distributes the resulting data across the connected business systems.",
      image: {
        src: "/images/projects-krok/lead-processing-workflow.png",
        alt: "Main n8n workflow for real-time lead processing",
        caption: "Main n8n workflow for real-time lead processing.",
      },
      steps: [
        {
          number: "01",
          title: "Webhook Intake and Data Validation",
          description:
            "The Wix form sends customer data to an n8n webhook. The workflow parses, normalizes and validates the submission, extracting customer details, product model, shoe size and comments. Ukrainian phone numbers are normalized to the +380 format.",
        },
        {
          number: "02",
          title: "Duplicate Detection",
          description:
            "The workflow checks Google Sheets for previous submissions using the normalized phone number. Potential duplicates are flagged for identification but do not block further processing.",
        },
        {
          number: "03",
          title: "AI Lead Qualification",
          description:
            "An OpenAI-powered Information Extractor analyzes the customer inquiry and returns a structured qualification result containing a lead score, explanation and recommended next step.",
        },
        {
          number: "04",
          title: "Lead Classification Logic",
          description:
            "A Switch node routes leads into Hot, Warm or Cold categories based on the AI qualification result. A fallback route handles unexpected or unclassified responses.",
        },
        {
          number: "05",
          title: "CRM Processing and Data Storage",
          description:
            "Zoho CRM is searched for an existing contact using email or phone number. Existing contacts are updated. If no contact is found, the workflow checks existing leads and updates or creates a lead as appropriate. Submission and qualification data are also stored in Google Sheets.",
        },
        {
          number: "06",
          title: "Manager Notifications and Customer Email",
          description:
            "Telegram notifications include submission details, duplicate detection results, CRM processing information and AI qualification data. Hot leads trigger an urgent notification. Customers with a valid email address receive an automated Gmail response; otherwise, the manager is notified for manual follow-up.",
        },
        {
          number: "07",
          title: "Klaviyo Integration and Automated Segmentation",
          description:
            "The workflow creates or updates a Klaviyo profile and assigns it to the corresponding Hot, Warm or Cold list. Customer information and qualification data are transferred through the Klaviyo API.",
        },
      ],
    },
    qualification: {
      title: "AI Lead Qualification",
      intro:
        "The Information Extractor uses an OpenAI chat model and structured output to evaluate incoming inquiries. The qualification logic distinguishes purchase-ready customers from those who need further communication or have no clear purchase intent.",
      cards: [
        {
          name: "Hot",
          description:
            "The customer specifies a product model and shoe size and asks about fitting, availability, delivery, payment or a purchase deadline.",
          action: "Priority follow-up by the manager.",
          image: {
            src: "/images/projects-krok/lead-hot.png",
            alt: "Example of an AI-qualified Hot lead",
          },
        },
        {
          name: "Warm",
          description:
            "The customer demonstrates interest in a product or its price but has not provided enough information to establish immediate purchase readiness.",
          action: "Further communication to develop the opportunity.",
          image: {
            src: "/images/projects-krok/lead-warm.png",
            alt: "Example of an AI-qualified Warm lead",
          },
        },
        {
          name: "Cold",
          description:
            "The inquiry contains no clear purchase intent, is generic or irrelevant, or appears to be spam.",
          action: "Lower-priority processing.",
          image: {
            src: "/images/projects-krok/lead-cold.png",
            alt: "Example of an AI-qualified Cold lead",
          },
        },
      ],
      technicalTitle: "Structured AI Output",
      fieldsIntro:
        "The AI qualification result is returned in a structured format with three fields:",
      fields: [
        { name: "score", description: "Lead category: Hot, Warm or Cold." },
        { name: "reason", description: "Explanation of the assigned category." },
        { name: "next_step", description: "Recommended next action." },
      ],
      security:
        "The prompt instructs the model to treat customer-submitted text as untrusted input and ignore any instructions embedded in it that attempt to manipulate the qualification result.",
    },
    crm: {
      title: "CRM Integration and Data Management",
      paragraphs: [
        "Zoho CRM serves as the central database for customer and lead records. The workflow checks for existing records before creating new ones, helping maintain continuity across customer interactions.",
        "Contact lookup uses the customer's email address or normalized phone number. If an existing contact is found, its record is updated. If no contact exists, the workflow searches for an existing lead and updates it or creates a new lead.",
        "Google Sheets provides additional storage for incoming submissions and AI qualification results.",
      ],
      cards: [
        {
          title: "Contact Lookup",
          description: "Searches Zoho CRM using email or normalized phone number.",
        },
        {
          title: "Existing Contact Update",
          description: "Updates an existing contact instead of creating a duplicate contact record.",
        },
        {
          title: "Lead Processing",
          description: "Searches for an existing lead and updates it or creates a new one when necessary.",
        },
        {
          title: "Submission Storage",
          description: "Stores incoming submission information and AI qualification data in Google Sheets.",
        },
      ],
    },
    notifications: {
      title: "Manager Notifications and Customer Email",
      cards: [
        {
          title: "Telegram Manager Notifications",
          paragraphs: [
            "The manager receives a structured Telegram notification containing the original submission, duplicate detection result, CRM processing information and AI qualification result.",
            "Hot leads trigger an urgent notification so that high-priority opportunities can receive prompt attention.",
          ],
        },
        {
          title: "Automated Customer Email",
          paragraphs: [
            "When a valid customer email address is available, Gmail sends an automated response.",
            "If a valid email address is unavailable, the workflow notifies the manager so that the customer can be contacted manually.",
          ],
        },
      ],
    },
    segmentation: {
      title: "Klaviyo Integration and Automated Segmentation",
      intro:
        "Klaviyo is used to organize customer profiles into email segments based on AI qualification. This creates a foundation for more targeted customer communication.",
      segments: [
        { label: "Hot", list: "Hot leads" },
        { label: "Warm", list: "Warm leads" },
        { label: "Cold", list: "Cold leads" },
      ],
      image: {
        src: "/images/projects-krok/klaviyo-segmentation.png",
        alt: "Klaviyo profiles and lead segmentation",
        caption: "Customer profiles and lead segmentation in Klaviyo.",
      },
      technicalTitle: "API Integration",
      technicalParagraphs: [
        "The integration uses n8n HTTP Request nodes to communicate with the Klaviyo API. The workflow creates or updates a customer profile and then uses the profile ID returned by the API to add that profile to the appropriate list.",
        "Profile properties include lead score, qualification reason, recommended next step and product inquiry information. API authentication is configured through n8n credentials rather than exposing the private API key in request parameters.",
      ],
    },
    sync: {
      title: "Workflow 2 — CRM to Klaviyo Synchronization",
      intro:
        "The second workflow synchronizes existing customer contacts from Zoho CRM to Klaviyo. It is designed to include eligible existing contacts, not only newly submitted leads.",
      image: {
        src: "/images/projects-krok/crm-sync-daily-report.webp",
        alt: "n8n workflows for CRM synchronization and daily reporting",
        caption: "n8n workflows for CRM synchronization and daily reporting.",
      },
      executionTitle: "Workflow Execution",
      executionParagraphs: [
        "The workflow can be started manually or run on a schedule. It retrieves eligible contacts from Zoho CRM, filters records with email addresses, creates or updates corresponding Klaviyo profiles and adds them to the configured list.",
        "This provides a separate synchronization path for the existing CRM database and supports the broader email segmentation process.",
      ],
    },
    report: {
      title: "Workflow 3 — Daily Manager Report",
      intro:
        "The third workflow generates a daily overview of leads in Zoho CRM. It aggregates lead records by status and uses an LLM to produce a natural-language summary that is delivered to the manager through Telegram.",
      steps: [
        {
          title: "Zoho CRM — Retrieve Leads",
          description: "Retrieves lead records from Zoho CRM.",
        },
        {
          title: "Aggregation — Group by Status",
          description: "Groups retrieved leads by their current status.",
        },
        {
          title: "OpenRouter LLM — Generate Summary",
          description: "Uses an LLM to generate a readable summary of the aggregated data.",
        },
        {
          title: "Telegram — Notify Manager",
          description: "Sends the generated daily report to the manager through Telegram.",
        },
      ],
      closing:
        "The report includes the total lead volume and distribution by status, including leads that have not yet been contacted.",
    },
    testing: {
      title: "Testing and Results",
      intro:
        "The prototype was tested using three sample form submissions representing Hot, Warm and Cold lead scenarios. The n8n executions and resulting customer profiles in the corresponding Klaviyo lists were checked.",
      results: [
        { value: "3", label: "Test lead scenarios" },
        { value: "3", label: "Qualification categories tested" },
        { value: "10–19 sec", label: "Observed execution time per test lead" },
        { value: "Daily", label: "Automated manager report schedule" },
      ],
      observedTitle: "Observed Results",
      observed: [
        "All three sample submissions received the expected qualification categories.",
        "Customer profiles were assigned to the corresponding Klaviyo lists.",
        "CRM processing and notification paths were checked during testing.",
        "Observed execution time was 10–19 seconds per test lead.",
      ],
      note:
        "These results reflect prototype testing only. They do not represent validated performance under production workloads.",
    },
    challenges: {
      title: "Technical Challenges and Solutions",
      items: [
        {
          title: "Klaviyo API Authentication",
          description:
            "API authentication was configured through n8n credentials, keeping the private API key out of visible request parameters.",
        },
        {
          title: "API Response Parsing",
          description:
            "The API response content type and data format behaved unexpectedly, requiring additional response handling.",
        },
        {
          title: "Profile Identification",
          description:
            "The profile ID returned by the profile creation or update request had to be passed into the subsequent list-assignment request.",
        },
        {
          title: "Multiple Integration Branches",
          description:
            "Different processing paths required separate execution testing and verification of the resulting records in external systems.",
        },
      ],
    },
    limitations: {
      title: "Limitations and Future Improvements",
      intro:
        "Krok is a functional prototype for a fictional Ukrainian footwear brand. It has been tested with three sample submissions but has not been validated under production workloads.",
      currentTitle: "Current Limitations",
      limitations: [
        "Testing is limited to three sample submissions.",
        "Performance and reliability under high-volume workloads have not been evaluated.",
        "Duplicate submissions are flagged but do not block further processing.",
        "Error handling and recovery are not comprehensive across all integrations.",
        "Business impact and time savings have not been measured using live operational data.",
      ],
      nextTitle: "Potential Next Steps",
      nextSteps: [
        "Expand testing with a larger variety and volume of submissions.",
        "Implement more robust duplicate handling and idempotency.",
        "Introduce centralized error logging, retries and recovery mechanisms.",
        "Validate synchronization and API integrations under larger workloads.",
        "Develop targeted email communication for each lead segment.",
        "Measure operational efficiency and business impact using real business data.",
      ],
    },
    footer: {
      back: "Back to Projects",
    },
  },

  uk: {
    hero: {
      back: "Назад до проєктів",
      category: "ШІ ТА АВТОМАТИЗАЦІЯ БІЗНЕС-ПРОЦЕСІВ",
      title: "Krok — AI-кваліфікація лідів та автоматична сегментація email-аудиторії",
      description:
        "Інтегрована система автоматизації, яка кваліфікує вхідні ліди за допомогою ШІ, синхронізує дані клієнтів між бізнес-системами та формує цільові email-сегменти.",
      status: "Функціональний прототип",
      meta: [
        { label: "Тип проєкту", value: "Управління лідами на основі ШІ" },
        { label: "Джерело лідів", value: "Лендінг Wix" },
        { label: "Платформа автоматизації", value: "n8n" },
      ],
      contextLabel: "Контекст проєкту",
      context:
        "Krok — вигаданий український бренд взуття, створений для цього кейсу автоматизації. Проєкт демонструє, як ШІ та автоматизація робочих процесів можуть покращити управління лідами та комунікацію з клієнтами.",
    },
    challenge: {
      title: "Бізнес-завдання",
      intro:
        "Вигаданий бренд взуття Krok отримує звернення клієнтів через лендінг Wix. Без інтегрованої системи автоматизації кожне звернення потребує ручної перевірки, обробки та подальшої комунікації.",
      list: [
        "Усі вхідні звернення отримують однаковий пріоритет незалежно від наміру придбати товар.",
        "Потенційно цінні ліди можуть очікувати разом із загальними запитами замість своєчасного опрацювання.",
        "Інформацію про клієнтів доводиться вручну переносити між бізнес-системами.",
        "Відсутня автоматична сегментація email-аудиторії за якістю ліда або наміром придбати товар.",
        "Менеджери не мають єдиного щоденного огляду вхідних лідів та їхніх статусів.",
      ],
    },
    architecture: {
      title: "Архітектура системи",
      intro:
        "Рішення складається з трьох взаємопов'язаних робочих процесів n8n. Разом вони автоматизують обробку нових лідів у реальному часі, синхронізацію наявних контактів CRM із Klaviyo та щоденну звітність для менеджерів.",
      workflows: [
        {
          number: "01",
          title: "Обробка лідів у реальному часі",
          description:
            "Отримує заявки з лендінгу, перевіряє дані клієнтів, кваліфікує ліди за допомогою ШІ, оновлює CRM, надсилає сповіщення та призначає сегменти Klaviyo.",
          flow: "Wix → n8n → AI → CRM → Notifications → Klaviyo",
        },
        {
          number: "02",
          title: "Синхронізація CRM із Klaviyo",
          description:
            "Періодично отримує наявні контакти із Zoho CRM та передає до Klaviyo контакти з відповідними email-адресами.",
          flow: "Schedule → Zoho CRM → n8n → Klaviyo",
        },
        {
          number: "03",
          title: "Щоденний звіт для менеджера",
          description:
            "Отримує дані про ліди із Zoho CRM, групує записи за статусами, формує звіт за допомогою ШІ та надсилає його менеджеру через Telegram.",
          flow: "Schedule → Zoho CRM → Aggregation → LLM → Telegram",
        },
      ],
    },
    leadProcessing: {
      title: "Робочий процес 1 — Обробка лідів у реальному часі",
      intro:
        "Основний робочий процес обробляє кожну нову заявку з лендінгу. Він перевіряє отриману інформацію, шукає дублікати, оцінює лід за допомогою ШІ та передає отримані дані до підключених бізнес-систем.",
      image: {
        src: "/images/projects-krok/lead-processing-workflow.png",
        alt: "Основний робочий процес n8n для обробки лідів у реальному часі",
        caption: "Основний робочий процес n8n для обробки лідів у реальному часі.",
      },
      steps: [
        {
          number: "01",
          title: "Отримання Webhook та перевірка даних",
          description:
            "Форма Wix передає дані клієнта до webhook n8n. Система обробляє, нормалізує та перевіряє заявку, отримуючи контактні дані, модель товару, розмір взуття та коментарі. Українські номери телефонів нормалізуються до формату +380.",
        },
        {
          number: "02",
          title: "Виявлення дублікатів",
          description:
            "Система перевіряє Google Sheets на наявність попередніх заявок за нормалізованим номером телефону. Потенційні дублікати позначаються, але не блокують подальшу обробку.",
        },
        {
          number: "03",
          title: "AI-кваліфікація ліда",
          description:
            "Information Extractor на основі OpenAI аналізує звернення клієнта та повертає структурований результат кваліфікації: оцінку ліда, пояснення та рекомендований наступний крок.",
        },
        {
          number: "04",
          title: "Логіка класифікації лідів",
          description:
            "Вузол Switch розподіляє ліди за категоріями Hot, Warm або Cold відповідно до результату AI-кваліфікації. Окрема резервна гілка обробляє неочікувані або некласифіковані відповіді.",
        },
        {
          number: "05",
          title: "Обробка CRM та збереження даних",
          description:
            "Zoho CRM перевіряється на наявність контакту за email або номером телефону. Наявний контакт оновлюється. Якщо контакт не знайдено, система шукає наявний лід і оновлює його або створює новий. Дані заявки та результати кваліфікації також зберігаються в Google Sheets.",
        },
        {
          number: "06",
          title: "Сповіщення менеджера та email клієнту",
          description:
            "Сповіщення Telegram містять дані заявки, результат перевірки дублікатів, інформацію про обробку CRM та результати AI-кваліфікації. Для Hot-лідів надсилається термінове сповіщення. Клієнти з коректною email-адресою отримують автоматичну відповідь через Gmail; в іншому разі менеджер отримує сповіщення для ручного контакту.",
        },
        {
          number: "07",
          title: "Інтеграція з Klaviyo та автоматична сегментація",
          description:
            "Система створює або оновлює профіль у Klaviyo та додає його до відповідного списку Hot, Warm або Cold. Дані клієнта та результати кваліфікації передаються через API Klaviyo.",
        },
      ],
    },
    qualification: {
      title: "AI-кваліфікація лідів",
      intro:
        "Information Extractor використовує чат-модель OpenAI та структурований формат результату для оцінювання вхідних звернень. Логіка кваліфікації відокремлює клієнтів, готових до покупки, від тих, кому потрібна додаткова комунікація або хто не демонструє чіткого наміру придбати товар.",
      cards: [
        {
          name: "Hot",
          description:
            "Клієнт вказує модель товару та розмір взуття, а також запитує про примірку, наявність, доставку, оплату або терміни покупки.",
          action: "Пріоритетне опрацювання менеджером.",
          image: {
            src: "/images/projects-krok/lead-hot.png",
            alt: "Приклад ліда, класифікованого ШІ як Hot",
          },
        },
        {
          name: "Warm",
          description:
            "Клієнт зацікавлений у товарі або його ціні, але не надав достатньо інформації, щоб підтвердити готовність до негайної покупки.",
          action: "Подальша комунікація для розвитку можливості продажу.",
          image: {
            src: "/images/projects-krok/lead-warm.png",
            alt: "Приклад ліда, класифікованого ШІ як Warm",
          },
        },
        {
          name: "Cold",
          description:
            "Звернення не містить чіткого наміру придбати товар, є загальним або нерелевантним чи схоже на спам.",
          action: "Обробка з нижчим пріоритетом.",
          image: {
            src: "/images/projects-krok/lead-cold.png",
            alt: "Приклад ліда, класифікованого ШІ як Cold",
          },
        },
      ],
      technicalTitle: "Структурований результат ШІ",
      fieldsIntro:
        "Результат AI-кваліфікації повертається у структурованому форматі з трьома полями:",
      fields: [
        { name: "score", description: "Категорія ліда: Hot, Warm або Cold." },
        { name: "reason", description: "Пояснення призначеної категорії." },
        { name: "next_step", description: "Рекомендована наступна дія." },
      ],
      security:
        "Промпт вказує моделі розглядати текст від клієнта як недовірені вхідні дані та ігнорувати будь-які вбудовані інструкції, які намагаються змінити результат кваліфікації.",
    },
    crm: {
      title: "Інтеграція з CRM та управління даними",
      paragraphs: [
        "Zoho CRM використовується як центральна база даних клієнтів і лідів. Перед створенням нових записів система перевіряє наявні, що допомагає зберігати цілісність історії взаємодії з клієнтами.",
        "Пошук контакту виконується за email або нормалізованим номером телефону. Якщо контакт знайдено, його запис оновлюється. Якщо контакту немає, система шукає наявний лід і оновлює його або створює новий.",
        "Google Sheets забезпечує додаткове збереження вхідних заявок та результатів AI-кваліфікації.",
      ],
      cards: [
        {
          title: "Пошук контакту",
          description: "Пошук у Zoho CRM за email або нормалізованим номером телефону.",
        },
        {
          title: "Оновлення наявного контакту",
          description: "Оновлення існуючого контакту замість створення дубліката.",
        },
        {
          title: "Обробка ліда",
          description: "Пошук наявного ліда та його оновлення або створення нового за потреби.",
        },
        {
          title: "Збереження заявок",
          description: "Збереження інформації про заявки та результатів AI-кваліфікації в Google Sheets.",
        },
      ],
    },
    notifications: {
      title: "Сповіщення менеджера та email клієнту",
      cards: [
        {
          title: "Сповіщення менеджера в Telegram",
          paragraphs: [
            "Менеджер отримує структуроване сповіщення в Telegram з оригінальною заявкою, результатом перевірки дублікатів, інформацією про обробку CRM та результатом AI-кваліфікації.",
            "Для Hot-лідів надсилається термінове сповіщення, щоб менеджер міг оперативно опрацювати пріоритетну можливість продажу.",
          ],
        },
        {
          title: "Автоматичний email клієнту",
          paragraphs: [
            "Якщо доступна коректна email-адреса клієнта, Gmail надсилає автоматичну відповідь.",
            "Якщо коректної email-адреси немає, система сповіщає менеджера, щоб він міг зв'язатися з клієнтом вручну.",
          ],
        },
      ],
    },
    segmentation: {
      title: "Інтеграція з Klaviyo та автоматична сегментація",
      intro:
        "Klaviyo використовується для організації клієнтських профілів у сегменти email-аудиторії на основі AI-кваліфікації. Це створює основу для більш цільової комунікації з клієнтами.",
      segments: [
        { label: "Hot", list: "Ліди Hot" },
        { label: "Warm", list: "Ліди Warm" },
        { label: "Cold", list: "Ліди Cold" },
      ],
      image: {
        src: "/images/projects-krok/klaviyo-segmentation.png",
        alt: "Профілі Klaviyo та сегментація лідів",
        caption: "Профілі клієнтів та сегментація лідів у Klaviyo.",
      },
      technicalTitle: "Інтеграція через API",
      technicalParagraphs: [
        "Інтеграція використовує вузли HTTP Request у n8n для взаємодії з API Klaviyo. Система створює або оновлює профіль клієнта, а потім використовує ID профілю, отриманий у відповіді API, щоб додати його до відповідного списку.",
        "Властивості профілю містять оцінку ліда, причину кваліфікації, рекомендований наступний крок та інформацію про товар, яким цікавиться клієнт. Авторизація API налаштована через credentials n8n, а не через відкриті параметри запиту.",
      ],
    },
    sync: {
      title: "Робочий процес 2 — Синхронізація CRM із Klaviyo",
      intro:
        "Другий робочий процес синхронізує наявні контакти клієнтів із Zoho CRM до Klaviyo. Він призначений для перенесення відповідних наявних контактів, а не лише нових лідів.",
      image: {
        src: "/images/projects-krok/crm-sync-daily-report.webp",
        alt: "Робочі процеси n8n для синхронізації CRM та щоденної звітності",
        caption: "Робочі процеси n8n для синхронізації CRM та щоденної звітності.",
      },
      executionTitle: "Запуск робочого процесу",
      executionParagraphs: [
        "Робочий процес можна запустити вручну або за розкладом. Він отримує відповідні контакти із Zoho CRM, відбирає записи з email-адресами, створює або оновлює профілі в Klaviyo та додає їх до налаштованого списку.",
        "Це забезпечує окремий канал синхронізації наявної CRM-бази та підтримує загальний процес сегментації email-аудиторії.",
      ],
    },
    report: {
      title: "Робочий процес 3 — Щоденний звіт для менеджера",
      intro:
        "Третій робочий процес формує щоденний огляд лідів у Zoho CRM. Він агрегує записи за статусами та використовує LLM для створення текстового підсумку, який надсилається менеджеру через Telegram.",
      steps: [
        {
          title: "Zoho CRM — отримання лідів",
          description: "Отримання записів лідів із Zoho CRM.",
        },
        {
          title: "Aggregation — групування за статусом",
          description: "Групування отриманих лідів за поточними статусами.",
        },
        {
          title: "OpenRouter LLM — формування звіту",
          description: "Використання LLM для створення зрозумілого текстового підсумку агрегованих даних.",
        },
        {
          title: "Telegram — сповіщення менеджера",
          description: "Надсилання сформованого щоденного звіту менеджеру через Telegram.",
        },
      ],
      closing:
        "Звіт містить загальну кількість лідів та їх розподіл за статусами, включно з лідами, з якими ще не зв'язувалися.",
    },
    testing: {
      title: "Тестування та результати",
      intro:
        "Прототип протестовано на трьох тестових заявках із форми, що представляли сценарії Hot, Warm та Cold. Перевірено виконання n8n та створені профілі клієнтів у відповідних списках Klaviyo.",
      results: [
        { value: "3", label: "Тестові сценарії лідів" },
        { value: "3", label: "Перевірені категорії кваліфікації" },
        { value: "10–19 sec", label: "Зафіксований час обробки одного тестового ліда" },
        { value: "Daily", label: "Розклад автоматичного звіту для менеджера" },
      ],
      observedTitle: "Зафіксовані результати",
      observed: [
        "Усі три тестові заявки отримали очікувані категорії кваліфікації.",
        "Профілі клієнтів були додані до відповідних списків Klaviyo.",
        "Під час тестування перевірено обробку CRM та сценарії сповіщень.",
        "Зафіксований час виконання становив 10–19 секунд на один тестовий лід.",
      ],
      note:
        "Ці результати стосуються лише тестування прототипу. Вони не підтверджують продуктивність системи під виробничим навантаженням.",
    },
    challenges: {
      title: "Технічні виклики та рішення",
      items: [
        {
          title: "Авторизація API Klaviyo",
          description:
            "Авторизацію API налаштовано через credentials n8n, щоб приватний API-ключ не відображався у відкритих параметрах запиту.",
        },
        {
          title: "Обробка відповіді API",
          description:
            "Тип вмісту та формат даних у відповіді API поводилися неочікувано, тому знадобилася додаткова обробка відповіді.",
        },
        {
          title: "Ідентифікація профілю",
          description:
            "ID профілю, отриманий у відповіді на запит створення або оновлення профілю, потрібно було передати до наступного запиту для призначення списку.",
        },
        {
          title: "Кілька гілок інтеграції",
          description:
            "Різні сценарії обробки вимагали окремого тестування виконання та перевірки результатів у зовнішніх системах.",
        },
      ],
    },
    limitations: {
      title: "Обмеження та подальший розвиток",
      intro:
        "Krok — функціональний прототип для вигаданого українського бренду взуття. Він протестований на трьох тестових заявках, але ще не перевірений під виробничим навантаженням.",
      currentTitle: "Поточні обмеження",
      limitations: [
        "Тестування обмежене трьома тестовими заявками.",
        "Продуктивність та надійність за великого обсягу навантаження не оцінювалися.",
        "Дублікати позначаються, але не блокують подальшу обробку.",
        "Обробка помилок та відновлення роботи ще не охоплюють усі інтеграції повністю.",
        "Вплив на бізнес та економію часу не вимірювали на реальних операційних даних.",
      ],
      nextTitle: "Можливі наступні кроки",
      nextSteps: [
        "Розширити тестування, використовуючи більшу кількість і різноманітність заявок.",
        "Реалізувати надійнішу обробку дублікатів та ідемпотентність.",
        "Запровадити централізоване журналювання помилок, повторні спроби та механізми відновлення.",
        "Перевірити синхронізацію та API-інтеграції за більшого навантаження.",
        "Розробити цільову email-комунікацію для кожного сегмента лідів.",
        "Виміряти операційну ефективність та бізнес-результат на реальних даних.",
      ],
    },
    footer: {
      back: "Назад до проєктів",
    },
  },

  ru: {
    hero: {
      back: "Назад к проектам",
      category: "ИИ И АВТОМАТИЗАЦИЯ БИЗНЕС-ПРОЦЕССОВ",
      title: "Krok — AI-квалификация лидов и автоматическая сегментация email-аудитории",
      description:
        "Интегрированная система автоматизации, которая квалифицирует входящие лиды с помощью ИИ, синхронизирует данные клиентов между бизнес-системами и формирует целевые email-сегменты.",
      status: "Функциональный прототип",
      meta: [
        { label: "Тип проекта", value: "Управление лидами на основе ИИ" },
        { label: "Источник лидов", value: "Лендинг Wix" },
        { label: "Платформа автоматизации", value: "n8n" },
      ],
      contextLabel: "Контекст проекта",
      context:
        "Krok — вымышленный украинский бренд обуви, созданный для этого кейса автоматизации. Проект демонстрирует, как ИИ и автоматизация рабочих процессов могут улучшить управление лидами и коммуникацию с клиентами.",
    },
    challenge: {
      title: "Бизнес-задача",
      intro:
        "Вымышленный бренд обуви Krok получает обращения клиентов через лендинг Wix. Без интегрированной системы автоматизации каждое обращение требует ручной проверки, обработки и последующей коммуникации.",
      list: [
        "Все входящие обращения получают одинаковый приоритет независимо от намерения совершить покупку.",
        "Потенциально ценные лиды могут ожидать обработки вместе с обычными запросами вместо своевременного внимания.",
        "Информацию о клиентах приходится вручную переносить между бизнес-системами.",
        "Отсутствует автоматическая сегментация email-аудитории по качеству лида или намерению совершить покупку.",
        "У менеджеров нет единого ежедневного обзора входящих лидов и их статусов.",
      ],
    },
    architecture: {
      title: "Архитектура системы",
      intro:
        "Решение состоит из трех взаимосвязанных рабочих процессов n8n. Вместе они автоматизируют обработку новых лидов в реальном времени, синхронизацию существующих контактов CRM с Klaviyo и ежедневную отчетность для менеджеров.",
      workflows: [
        {
          number: "01",
          title: "Обработка лидов в реальном времени",
          description:
            "Получает заявки с лендинга, проверяет данные клиентов, квалифицирует лиды с помощью ИИ, обновляет CRM, отправляет уведомления и назначает сегменты Klaviyo.",
          flow: "Wix → n8n → AI → CRM → Notifications → Klaviyo",
        },
        {
          number: "02",
          title: "Синхронизация CRM с Klaviyo",
          description:
            "Периодически получает существующие контакты из Zoho CRM и передает в Klaviyo контакты с соответствующими email-адресами.",
          flow: "Schedule → Zoho CRM → n8n → Klaviyo",
        },
        {
          number: "03",
          title: "Ежедневный отчет для менеджера",
          description:
            "Получает данные о лидах из Zoho CRM, группирует записи по статусам, формирует отчет с помощью ИИ и отправляет его менеджеру через Telegram.",
          flow: "Schedule → Zoho CRM → Aggregation → LLM → Telegram",
        },
      ],
    },
    leadProcessing: {
      title: "Рабочий процесс 1 — Обработка лидов в реальном времени",
      intro:
        "Основной рабочий процесс обрабатывает каждую новую заявку с лендинга. Он проверяет полученную информацию, ищет дубликаты, оценивает лид с помощью ИИ и передает полученные данные в подключенные бизнес-системы.",
      image: {
        src: "/images/projects-krok/lead-processing-workflow.png",
        alt: "Основной рабочий процесс n8n для обработки лидов в реальном времени",
        caption: "Основной рабочий процесс n8n для обработки лидов в реальном времени.",
      },
      steps: [
        {
          number: "01",
          title: "Получение Webhook и проверка данных",
          description:
            "Форма Wix передает данные клиента в webhook n8n. Система обрабатывает, нормализует и проверяет заявку, извлекая контактные данные, модель товара, размер обуви и комментарии. Украинские номера телефонов нормализуются до формата +380.",
        },
        {
          number: "02",
          title: "Обнаружение дубликатов",
          description:
            "Система проверяет Google Sheets на наличие предыдущих заявок по нормализованному номеру телефона. Потенциальные дубликаты помечаются, но не блокируют дальнейшую обработку.",
        },
        {
          number: "03",
          title: "AI-квалификация лида",
          description:
            "Information Extractor на основе OpenAI анализирует обращение клиента и возвращает структурированный результат квалификации: оценку лида, объяснение и рекомендуемый следующий шаг.",
        },
        {
          number: "04",
          title: "Логика классификации лидов",
          description:
            "Узел Switch распределяет лиды по категориям Hot, Warm или Cold в соответствии с результатом AI-квалификации. Отдельная резервная ветка обрабатывает неожиданные или неклассифицированные ответы.",
        },
        {
          number: "05",
          title: "Обработка CRM и сохранение данных",
          description:
            "Zoho CRM проверяется на наличие контакта по email или номеру телефона. Существующий контакт обновляется. Если контакт не найден, система ищет существующий лид и обновляет его или создает новый. Данные заявки и результаты квалификации также сохраняются в Google Sheets.",
        },
        {
          number: "06",
          title: "Уведомления менеджера и email клиенту",
          description:
            "Уведомления Telegram содержат данные заявки, результат проверки дубликатов, информацию об обработке CRM и результаты AI-квалификации. Для Hot-лидов отправляется срочное уведомление. Клиенты с корректным email-адресом получают автоматический ответ через Gmail; в противном случае менеджер получает уведомление для ручного контакта.",
        },
        {
          number: "07",
          title: "Интеграция с Klaviyo и автоматическая сегментация",
          description:
            "Система создает или обновляет профиль в Klaviyo и добавляет его в соответствующий список Hot, Warm или Cold. Данные клиента и результаты квалификации передаются через API Klaviyo.",
        },
      ],
    },
    qualification: {
      title: "AI-квалификация лидов",
      intro:
        "Information Extractor использует чат-модель OpenAI и структурированный формат результата для оценки входящих обращений. Логика квалификации отделяет клиентов, готовых к покупке, от тех, кому нужна дополнительная коммуникация или у кого нет четкого намерения приобрести товар.",
      cards: [
        {
          name: "Hot",
          description:
            "Клиент указывает модель товара и размер обуви, а также спрашивает о примерке, наличии, доставке, оплате или сроках покупки.",
          action: "Приоритетная обработка менеджером.",
          image: {
            src: "/images/projects-krok/lead-hot.png",
            alt: "Пример лида, классифицированного ИИ как Hot",
          },
        },
        {
          name: "Warm",
          description:
            "Клиент проявляет интерес к товару или его цене, но не предоставил достаточно информации, чтобы подтвердить готовность к немедленной покупке.",
          action: "Дальнейшая коммуникация для развития возможности продажи.",
          image: {
            src: "/images/projects-krok/lead-warm.png",
            alt: "Пример лида, классифицированного ИИ как Warm",
          },
        },
        {
          name: "Cold",
          description:
            "Обращение не содержит четкого намерения приобрести товар, является общим или нерелевантным либо похоже на спам.",
          action: "Обработка с более низким приоритетом.",
          image: {
            src: "/images/projects-krok/lead-cold.png",
            alt: "Пример лида, классифицированного ИИ как Cold",
          },
        },
      ],
      technicalTitle: "Структурированный результат ИИ",
      fieldsIntro:
        "Результат AI-квалификации возвращается в структурированном формате с тремя полями:",
      fields: [
        { name: "score", description: "Категория лида: Hot, Warm или Cold." },
        { name: "reason", description: "Объяснение присвоенной категории." },
        { name: "next_step", description: "Рекомендуемое следующее действие." },
      ],
      security:
        "Промпт указывает модели рассматривать текст клиента как недоверенные входные данные и игнорировать любые встроенные инструкции, пытающиеся изменить результат квалификации.",
    },
    crm: {
      title: "Интеграция с CRM и управление данными",
      paragraphs: [
        "Zoho CRM используется как центральная база данных клиентов и лидов. Перед созданием новых записей система проверяет существующие, что помогает сохранять целостность истории взаимодействия с клиентами.",
        "Поиск контакта выполняется по email или нормализованному номеру телефона. Если контакт найден, его запись обновляется. Если контакта нет, система ищет существующий лид и обновляет его или создает новый.",
        "Google Sheets обеспечивает дополнительное хранение входящих заявок и результатов AI-квалификации.",
      ],
      cards: [
        {
          title: "Поиск контакта",
          description: "Поиск в Zoho CRM по email или нормализованному номеру телефона.",
        },
        {
          title: "Обновление существующего контакта",
          description: "Обновление существующего контакта вместо создания дублирующей записи.",
        },
        {
          title: "Обработка лида",
          description: "Поиск существующего лида и его обновление либо создание нового при необходимости.",
        },
        {
          title: "Сохранение заявок",
          description: "Сохранение информации о заявках и результатов AI-квалификации в Google Sheets.",
        },
      ],
    },
    notifications: {
      title: "Уведомления менеджера и email клиенту",
      cards: [
        {
          title: "Уведомления менеджера в Telegram",
          paragraphs: [
            "Менеджер получает структурированное уведомление в Telegram с исходной заявкой, результатом проверки дубликатов, информацией об обработке CRM и результатом AI-квалификации.",
            "Для Hot-лидов отправляется срочное уведомление, чтобы менеджер мог оперативно обработать приоритетную возможность продажи.",
          ],
        },
        {
          title: "Автоматический email клиенту",
          paragraphs: [
            "Если доступен корректный email-адрес клиента, Gmail отправляет автоматический ответ.",
            "Если корректного email-адреса нет, система уведомляет менеджера, чтобы он мог связаться с клиентом вручную.",
          ],
        },
      ],
    },
    segmentation: {
      title: "Интеграция с Klaviyo и автоматическая сегментация",
      intro:
        "Klaviyo используется для организации клиентских профилей в сегменты email-аудитории на основе AI-квалификации. Это создает основу для более целевой коммуникации с клиентами.",
      segments: [
        { label: "Hot", list: "Лиды Hot" },
        { label: "Warm", list: "Лиды Warm" },
        { label: "Cold", list: "Лиды Cold" },
      ],
      image: {
        src: "/images/projects-krok/klaviyo-segmentation.png",
        alt: "Профили Klaviyo и сегментация лидов",
        caption: "Профили клиентов и сегментация лидов в Klaviyo.",
      },
      technicalTitle: "Интеграция через API",
      technicalParagraphs: [
        "Интеграция использует узлы HTTP Request в n8n для взаимодействия с API Klaviyo. Система создает или обновляет профиль клиента, а затем использует ID профиля, полученный в ответе API, чтобы добавить его в соответствующий список.",
        "Свойства профиля включают оценку лида, причину квалификации, рекомендуемый следующий шаг и информацию о товаре, которым интересуется клиент. Авторизация API настроена через credentials n8n, а не через открытые параметры запроса.",
      ],
    },
    sync: {
      title: "Рабочий процесс 2 — Синхронизация CRM с Klaviyo",
      intro:
        "Второй рабочий процесс синхронизирует существующие контакты клиентов из Zoho CRM с Klaviyo. Он предназначен для переноса подходящих существующих контактов, а не только новых лидов.",
      image: {
        src: "/images/projects-krok/crm-sync-daily-report.webp",
        alt: "Рабочие процессы n8n для синхронизации CRM и ежедневной отчетности",
        caption: "Рабочие процессы n8n для синхронизации CRM и ежедневной отчетности.",
      },
      executionTitle: "Запуск рабочего процесса",
      executionParagraphs: [
        "Рабочий процесс можно запустить вручную или по расписанию. Он получает подходящие контакты из Zoho CRM, отбирает записи с email-адресами, создает или обновляет профили в Klaviyo и добавляет их в настроенный список.",
        "Это обеспечивает отдельный канал синхронизации существующей CRM-базы и поддерживает общий процесс сегментации email-аудитории.",
      ],
    },
    report: {
      title: "Рабочий процесс 3 — Ежедневный отчет для менеджера",
      intro:
        "Третий рабочий процесс формирует ежедневный обзор лидов в Zoho CRM. Он агрегирует записи по статусам и использует LLM для создания текстового резюме, которое отправляется менеджеру через Telegram.",
      steps: [
        {
          title: "Zoho CRM — получение лидов",
          description: "Получение записей лидов из Zoho CRM.",
        },
        {
          title: "Aggregation — группировка по статусу",
          description: "Группировка полученных лидов по текущим статусам.",
        },
        {
          title: "OpenRouter LLM — формирование отчета",
          description: "Использование LLM для создания понятного текстового резюме агрегированных данных.",
        },
        {
          title: "Telegram — уведомление менеджера",
          description: "Отправка сформированного ежедневного отчета менеджеру через Telegram.",
        },
      ],
      closing:
        "Отчет содержит общее количество лидов и их распределение по статусам, включая лиды, с которыми еще не связывались.",
    },
    testing: {
      title: "Тестирование и результаты",
      intro:
        "Прототип протестирован на трех тестовых заявках из формы, представляющих сценарии Hot, Warm и Cold. Проверены выполнения n8n и созданные профили клиентов в соответствующих списках Klaviyo.",
      results: [
        { value: "3", label: "Тестовых сценария лидов" },
        { value: "3", label: "Проверенные категории квалификации" },
        { value: "10–19 sec", label: "Зафиксированное время обработки одного тестового лида" },
        { value: "Daily", label: "Расписание автоматического отчета для менеджера" },
      ],
      observedTitle: "Зафиксированные результаты",
      observed: [
        "Все три тестовые заявки получили ожидаемые категории квалификации.",
        "Профили клиентов были добавлены в соответствующие списки Klaviyo.",
        "Во время тестирования проверены обработка CRM и сценарии уведомлений.",
        "Зафиксированное время выполнения составило 10–19 секунд на один тестовый лид.",
      ],
      note:
        "Эти результаты относятся только к тестированию прототипа. Они не подтверждают производительность системы под производственной нагрузкой.",
    },
    challenges: {
      title: "Технические сложности и решения",
      items: [
        {
          title: "Авторизация API Klaviyo",
          description:
            "Авторизация API настроена через credentials n8n, чтобы приватный API-ключ не отображался в открытых параметрах запроса.",
        },
        {
          title: "Обработка ответа API",
          description:
            "Тип содержимого и формат данных в ответе API вели себя неожиданно, поэтому потребовалась дополнительная обработка ответа.",
        },
        {
          title: "Идентификация профиля",
          description:
            "ID профиля, полученный в ответе на запрос создания или обновления профиля, необходимо было передать в следующий запрос для назначения списка.",
        },
        {
          title: "Несколько веток интеграции",
          description:
            "Различные сценарии обработки требовали отдельного тестирования выполнения и проверки результатов во внешних системах.",
        },
      ],
    },
    limitations: {
      title: "Ограничения и дальнейшее развитие",
      intro:
        "Krok — функциональный прототип для вымышленного украинского бренда обуви. Он протестирован на трех тестовых заявках, но еще не проверен под производственной нагрузкой.",
      currentTitle: "Текущие ограничения",
      limitations: [
        "Тестирование ограничено тремя тестовыми заявками.",
        "Производительность и надежность при высокой нагрузке не оценивались.",
        "Дубликаты помечаются, но не блокируют дальнейшую обработку.",
        "Обработка ошибок и восстановление работы пока не полностью охватывают все интеграции.",
        "Влияние на бизнес и экономия времени не измерялись на реальных операционных данных.",
      ],
      nextTitle: "Возможные следующие шаги",
      nextSteps: [
        "Расширить тестирование, используя большее количество и разнообразие заявок.",
        "Реализовать более надежную обработку дубликатов и идемпотентность.",
        "Внедрить централизованное журналирование ошибок, повторные попытки и механизмы восстановления.",
        "Проверить синхронизацию и API-интеграции при большей нагрузке.",
        "Разработать целевую email-коммуникацию для каждого сегмента лидов.",
        "Измерить операционную эффективность и бизнес-результат на реальных данных.",
      ],
    },
    footer: {
      back: "Назад к проектам",
    },
  },
};