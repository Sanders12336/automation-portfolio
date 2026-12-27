
export const technologies = [
  "n8n",
  "Wix",
  "Zoho CRM",
  "Google Sheets",
  "Gmail",
  "Telegram",
];

export const sections = {
  en: {
    hero: {
      back: "Back to Projects",
      eyebrow: "BUSINESS PROCESS AUTOMATION",
      title: "Landing Page Lead Capture & CRM Automation",
      intro:
        "An automated lead management system that processes website inquiries, validates contact data, manages CRM records and keeps managers informed through automated notifications.",
      meta: [
        "Project Type: Business Process Automation",
        "Status: Completed",
        "Source: Wix Landing Page",
      ],
    },
    business: {
      eyebrow: "01 · BUSINESS CHALLENGE",
      title: "The Challenge",
      paragraphs: [
        "Website inquiries are an important source of new customers, but processing them manually can create delays, duplicate records and inconsistent data across business systems.",
        "Without a unified process, managers need to spend additional time checking submissions, updating CRM records and responding to potential customers.",
        "The goal was to create an automated workflow that connects the landing page with CRM and communication tools, ensuring that every valid inquiry is processed consistently.",
      ],
    },
    solution: {
      eyebrow: "02 · SOLUTION",
      title: "The Solution",
      paragraphs: [
        "An automated lead management workflow built with n8n connects the Wix landing page to Zoho CRM, Google Sheets and communication tools.",
        "Each incoming inquiry is validated, normalized and checked for duplicates before being processed. The workflow identifies existing contacts or leads in Zoho CRM and updates their records, or creates a new lead when no matching record is found.",
        "Managers receive Telegram notifications about new inquiries and processing issues. Customers with valid email addresses receive an automated confirmation email, while submissions with missing or invalid email addresses are flagged for manual follow-up.",
      ],
    },
    architecture: {
      eyebrow: "03 · SYSTEM ARCHITECTURE",
      title: "System Architecture",
      intro:
        "The solution uses n8n as the central automation platform, connecting the landing page, CRM, data storage and communication services.",
      items: [
        [
          "Lead Source",
          "Wix Landing Page — collects customer inquiries through a website form.",
        ],
        [
          "Automation Layer",
          "n8n — receives submissions, validates data, checks duplicates and controls the workflow.",
        ],
        [
          "CRM & Data Storage",
          "Zoho CRM — manages contacts and leads. Google Sheets — stores incoming submissions.",
        ],
        [
          "Communication",
          "Gmail — sends customer confirmations. Telegram — notifies managers about inquiries and processing issues.",
        ],
      ],
    },
    workflow: {
      eyebrow: "04 · WORKFLOW",
      title: "How It Works",
      items: [
        [
          "Form Submission",
          "A customer submits an inquiry through the Wix landing page.",
        ],
        [
          "Data Validation",
          "n8n normalizes contact details and validates the customer's name and phone number.",
        ],
        [
          "Duplicate Check",
          "The workflow checks Google Sheets for an existing submission with the same phone number.",
        ],
        [
          "CRM Processing",
          "Zoho CRM is checked for existing contacts and leads. Matching records are updated; otherwise, a new lead is created.",
        ],
        [
          "Notifications & Customer Reply",
          "Managers receive Telegram notifications. Customers with valid email addresses receive an automated Gmail response.",
        ],
      ],
    },
    impact: {
      eyebrow: "05 · RESULTS & BUSINESS IMPACT",
      title: "Business Impact",
      intro:
        "The automated workflow creates a consistent process for handling incoming customer inquiries, reducing the need for manual data entry and routine coordination.",
      items: [
        [
          "Automated Data Processing",
          "Customer information is normalized and validated before entering the CRM process.",
        ],
        [
          "Improved Data Consistency",
          "Duplicate checks and CRM record matching help reduce repeated and inconsistent entries.",
        ],
        [
          "Faster Manager Awareness",
          "Telegram notifications keep managers informed about incoming inquiries and processing issues.",
        ],
        [
          "Automated Customer Communication",
          "Customers with valid email addresses receive an automatic response without requiring manual intervention.",
        ],
      ],
      note:
        "Note: These are functional outcomes of the implemented workflow. Quantitative performance and financial impact have not yet been measured.",
    },
    next: {
      eyebrow: "06 · NEXT STEPS",
      title: "Future Improvements",
      intro:
        "The current implementation provides a foundation for further development and expansion of the lead management process.",
      items: [
        [
          "Additional Lead Sources",
          "Extend the workflow to process inquiries from other website forms and communication channels.",
        ],
        [
          "Advanced Lead Qualification",
          "Introduce AI-based lead classification and prioritization to help managers focus on the most relevant inquiries.",
        ],
        [
          "Analytics & Reporting",
          "Build dashboards to track lead volume, conversion rates, processing errors and CRM activity.",
        ],
        [
          "Performance Monitoring",
          "Improve workflow monitoring, error tracking and operational reporting.",
        ],
      ],
    },
  },

  uk: {
    hero: {
      back: "Назад до проєктів",
      eyebrow: "АВТОМАТИЗАЦІЯ БІЗНЕС-ПРОЦЕСІВ",
      title: "Автоматизація збору заявок із лендингу та CRM",
      intro:
        "Автоматизована система управління заявками, яка обробляє звернення з вебсайту, перевіряє контактні дані, керує записами в CRM та інформує менеджерів за допомогою автоматичних сповіщень.",
      meta: [
        "Тип проєкту: Автоматизація бізнес-процесів",
        "Статус: Завершено",
        "Джерело: Лендинг Wix",
      ],
    },
    business: {
      eyebrow: "01 · БІЗНЕС-ЗАВДАННЯ",
      title: "Проблема",
      paragraphs: [
        "Заявки з вебсайту є важливим джерелом нових клієнтів, але їх ручна обробка може спричиняти затримки, дублювання записів і неузгодженість даних між бізнес-системами.",
        "За відсутності єдиного процесу менеджерам доводиться витрачати додатковий час на перевірку заявок, оновлення записів у CRM та відповіді потенційним клієнтам.",
        "Мета полягала у створенні автоматизованого процесу, який об'єднує лендинг із CRM та інструментами комунікації й забезпечує послідовну обробку кожної коректної заявки.",
      ],
    },
    solution: {
      eyebrow: "02 · РІШЕННЯ",
      title: "Запропоноване рішення",
      paragraphs: [
        "Автоматизований процес управління заявками на базі n8n з'єднує лендинг Wix із Zoho CRM, Google Sheets та інструментами комунікації.",
        "Кожна вхідна заявка проходить перевірку, нормалізацію та пошук дублікатів перед обробкою. Процес знаходить наявні контакти або ліди в Zoho CRM та оновлює їхні записи або створює нового ліда, якщо відповідного запису не знайдено.",
        "Менеджери отримують сповіщення в Telegram про нові заявки та проблеми під час обробки. Клієнти з коректними адресами електронної пошти отримують автоматичне підтвердження, а заявки з відсутніми або некоректними адресами позначаються для ручного опрацювання.",
      ],
    },
    architecture: {
      eyebrow: "03 · АРХІТЕКТУРА СИСТЕМИ",
      title: "Архітектура системи",
      intro:
        "Рішення використовує n8n як центральну платформу автоматизації, що об'єднує лендинг, CRM, зберігання даних і комунікаційні сервіси.",
      items: [
        [
          "Джерело заявок",
          "Wix Landing Page — збирає звернення клієнтів через вебформу.",
        ],
        [
          "Рівень автоматизації",
          "n8n — отримує заявки, перевіряє дані, шукає дублікати та керує процесом.",
        ],
        [
          "CRM та зберігання даних",
          "Zoho CRM — керує контактами та лідами. Google Sheets — зберігає отримані заявки.",
        ],
        [
          "Комунікація",
          "Gmail — надсилає підтвердження клієнтам. Telegram — інформує менеджерів про заявки та проблеми обробки.",
        ],
      ],
    },
    workflow: {
      eyebrow: "04 · РОБОЧИЙ ПРОЦЕС",
      title: "Як це працює",
      items: [
        [
          "Надсилання форми",
          "Клієнт надсилає заявку через лендинг Wix.",
        ],
        [
          "Перевірка даних",
          "n8n нормалізує контактні дані та перевіряє ім'я клієнта і номер телефону.",
        ],
        [
          "Перевірка дублікатів",
          "Процес перевіряє Google Sheets на наявність попередньої заявки з таким самим номером телефону.",
        ],
        [
          "Обробка в CRM",
          "Zoho CRM перевіряється на наявність контактів і лідів. Відповідні записи оновлюються, інакше створюється новий лід.",
        ],
        [
          "Сповіщення та відповідь клієнту",
          "Менеджери отримують сповіщення в Telegram. Клієнти з коректними адресами електронної пошти отримують автоматичну відповідь через Gmail.",
        ],
      ],
    },
    impact: {
      eyebrow: "05 · РЕЗУЛЬТАТИ ТА ВПЛИВ НА БІЗНЕС",
      title: "Вплив на бізнес",
      intro:
        "Автоматизований процес забезпечує єдиний підхід до обробки вхідних звернень клієнтів, зменшуючи потребу в ручному введенні даних і поточній координації.",
      items: [
        [
          "Автоматизована обробка даних",
          "Інформація про клієнта нормалізується та перевіряється перед передаванням до CRM.",
        ],
        [
          "Підвищення узгодженості даних",
          "Перевірка дублікатів і зіставлення записів CRM допомагають зменшити кількість повторних і неузгоджених записів.",
        ],
        [
          "Швидше інформування менеджерів",
          "Сповіщення в Telegram інформують менеджерів про нові заявки та проблеми під час обробки.",
        ],
        [
          "Автоматизована комунікація з клієнтами",
          "Клієнти з коректними адресами електронної пошти отримують автоматичну відповідь без ручного втручання.",
        ],
      ],
      note:
        "Примітка: це функціональні результати реалізованого процесу. Кількісні показники ефективності та фінансовий вплив ще не вимірювалися.",
    },
    next: {
      eyebrow: "06 · НАСТУПНІ КРОКИ",
      title: "Майбутні вдосконалення",
      intro:
        "Поточна реалізація створює основу для подальшого розвитку та розширення процесу управління заявками.",
      items: [
        [
          "Додаткові джерела заявок",
          "Розширити процес для обробки звернень з інших вебформ і каналів комунікації.",
        ],
        [
          "Розширена кваліфікація лідів",
          "Додати класифікацію та пріоритизацію лідів на основі ШІ, щоб допомогти менеджерам зосередитися на найперспективніших зверненнях.",
        ],
        [
          "Аналітика та звітність",
          "Створити інформаційні панелі для відстеження кількості лідів, конверсії, помилок обробки та активності CRM.",
        ],
        [
          "Моніторинг продуктивності",
          "Покращити моніторинг робочих процесів, відстеження помилок та операційну звітність.",
        ],
      ],
    },
  },

  ru: {
    hero: {
      back: "Назад к проектам",
      eyebrow: "АВТОМАТИЗАЦИЯ БИЗНЕС-ПРОЦЕССОВ",
      title: "Автоматизация сбора заявок с лендинга и CRM",
      intro:
        "Автоматизированная система управления заявками, которая обрабатывает обращения с сайта, проверяет контактные данные, управляет записями в CRM и информирует менеджеров с помощью автоматических уведомлений.",
      meta: [
        "Тип проекта: Автоматизация бизнес-процессов",
        "Статус: Завершён",
        "Источник: Лендинг Wix",
      ],
    },
    business: {
      eyebrow: "01 · БИЗНЕС-ЗАДАЧА",
      title: "Проблема",
      paragraphs: [
        "Заявки с сайта являются важным источником новых клиентов, но их ручная обработка может приводить к задержкам, дублированию записей и несогласованности данных между бизнес-системами.",
        "При отсутствии единого процесса менеджерам приходится тратить дополнительное время на проверку заявок, обновление записей в CRM и ответы потенциальным клиентам.",
        "Цель заключалась в создании автоматизированного процесса, который объединяет лендинг с CRM и инструментами коммуникации и обеспечивает последовательную обработку каждой корректной заявки.",
      ],
    },
    solution: {
      eyebrow: "02 · РЕШЕНИЕ",
      title: "Предлагаемое решение",
      paragraphs: [
        "Автоматизированный процесс управления заявками на базе n8n соединяет лендинг Wix с Zoho CRM, Google Sheets и инструментами коммуникации.",
        "Каждая входящая заявка проходит проверку, нормализацию и поиск дубликатов перед обработкой. Процесс находит существующие контакты или лиды в Zoho CRM и обновляет их записи либо создаёт нового лида, если соответствующая запись не найдена.",
        "Менеджеры получают уведомления в Telegram о новых заявках и проблемах при обработке. Клиенты с корректными адресами электронной почты получают автоматическое подтверждение, а заявки с отсутствующими или некорректными адресами помечаются для ручной обработки.",
      ],
    },
    architecture: {
      eyebrow: "03 · АРХИТЕКТУРА СИСТЕМЫ",
      title: "Архитектура системы",
      intro:
        "Решение использует n8n в качестве центральной платформы автоматизации, объединяющей лендинг, CRM, хранение данных и коммуникационные сервисы.",
      items: [
        [
          "Источник заявок",
          "Wix Landing Page — собирает обращения клиентов через веб-форму.",
        ],
        [
          "Уровень автоматизации",
          "n8n — получает заявки, проверяет данные, ищет дубликаты и управляет процессом.",
        ],
        [
          "CRM и хранение данных",
          "Zoho CRM — управляет контактами и лидами. Google Sheets — хранит поступившие заявки.",
        ],
        [
          "Коммуникация",
          "Gmail — отправляет подтверждения клиентам. Telegram — информирует менеджеров о заявках и проблемах обработки.",
        ],
      ],
    },
    workflow: {
      eyebrow: "04 · РАБОЧИЙ ПРОЦЕСС",
      title: "Как это работает",
      items: [
        [
          "Отправка формы",
          "Клиент отправляет заявку через лендинг Wix.",
        ],
        [
          "Проверка данных",
          "n8n нормализует контактные данные и проверяет имя клиента и номер телефона.",
        ],
        [
          "Проверка дубликатов",
          "Процесс проверяет Google Sheets на наличие ранее поступившей заявки с тем же номером телефона.",
        ],
        [
          "Обработка в CRM",
          "Zoho CRM проверяется на наличие контактов и лидов. Найденные записи обновляются, в противном случае создаётся новый лид.",
        ],
        [
          "Уведомления и ответ клиенту",
          "Менеджеры получают уведомления в Telegram. Клиенты с корректными адресами электронной почты получают автоматический ответ через Gmail.",
        ],
      ],
    },
    impact: {
      eyebrow: "05 · РЕЗУЛЬТАТЫ И ВЛИЯНИЕ НА БИЗНЕС",
      title: "Влияние на бизнес",
      intro:
        "Автоматизированный процесс обеспечивает единый подход к обработке входящих обращений клиентов, сокращая необходимость ручного ввода данных и текущей координации.",
      items: [
        [
          "Автоматизированная обработка данных",
          "Информация о клиенте нормализуется и проверяется перед передачей в CRM.",
        ],
        [
          "Повышение согласованности данных",
          "Проверка дубликатов и сопоставление записей CRM помогают сократить количество повторных и несогласованных записей.",
        ],
        [
          "Более быстрое информирование менеджеров",
          "Уведомления в Telegram информируют менеджеров о новых заявках и проблемах при обработке.",
        ],
        [
          "Автоматизированная коммуникация с клиентами",
          "Клиенты с корректными адресами электронной почты получают автоматический ответ без ручного вмешательства.",
        ],
      ],
      note:
        "Примечание: это функциональные результаты реализованного процесса. Количественные показатели эффективности и финансовое влияние пока не измерялись.",
    },
    next: {
      eyebrow: "06 · СЛЕДУЮЩИЕ ШАГИ",
      title: "Будущие улучшения",
      intro:
        "Текущая реализация создаёт основу для дальнейшего развития и расширения процесса управления заявками.",
      items: [
        [
          "Дополнительные источники заявок",
          "Расширить процесс для обработки обращений из других веб-форм и каналов коммуникации.",
        ],
        [
          "Расширенная квалификация лидов",
          "Добавить классификацию и приоритизацию лидов на основе ИИ, чтобы помочь менеджерам сосредоточиться на наиболее перспективных обращениях.",
        ],
        [
          "Аналитика и отчётность",
          "Создать информационные панели для отслеживания количества лидов, конверсии, ошибок обработки и активности CRM.",
        ],
        [
          "Мониторинг производительности",
          "Улучшить мониторинг рабочих процессов, отслеживание ошибок и операционную отчётность.",
        ],
      ],
    },
  },
};