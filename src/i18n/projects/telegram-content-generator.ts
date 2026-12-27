
export const technologies = [
  "n8n Cloud",
  "Telegram Bot API",
  "OpenRouter",
  "NVIDIA Nemotron",
  "OpenAI Images API (V1)",
  "Pollinations API (V2)",
  "OpenAI Photo Analysis (V2)",
];

export const sections = {
  en: {
    hero: {
      back: "← Back to Projects",
      category: "AI & CONTENT AUTOMATION",
      title: "AI-Powered Social Media Content Generator",
      description:
        "An AI-powered Telegram bot that simplifies social media content creation for Instagram and Facebook. It generates images and publication text from short descriptions or uploaded photos, supports AI-assisted editing and regeneration, and provides a preview before publishing content to a Telegram channel.",
      meta: [
        "Project Type: AI & Content Automation",
        "Status: Working",
        "Interface: Telegram Bot",
      ],
    },
    challenge: {
      eyebrow: "01 · BUSINESS CHALLENGE",
      title: "The Challenge",
      paragraphs: [
        "Creating social media content manually involves several separate tasks: developing an idea, preparing a visual, writing a caption, editing the text and adjusting the image for different platforms.",
        "Small businesses, freelancers and content creators often need to complete these tasks quickly, sometimes using several applications and tools.",
        "The goal was to build a single Telegram-based solution that streamlines the content creation process and reduces the number of manual steps required to prepare a social media publication.",
      ],
    },
    solution: {
      eyebrow: "02 · SOLUTION",
      title: "The Solution",
      intro:
        "The project evolved through two versions, expanding from a basic image-generation tool into a Telegram-based AI content assistant.",
      versions: [
        {
          title: "Version 1 — Basic Image Generator",
          paragraphs: [
            "The first version allowed users to generate images for Instagram and Facebook directly from Telegram. Users entered a short description and received an image in the appropriate format using OpenAI Image Generation.",
          ],
        },
        {
          title: "Version 2 — Content Assistant",
          paragraphs: [
            "The second version expanded the workflow by combining AI-generated visuals with social media text creation and editing in one interface. Users can select a platform, describe an idea and receive an image together with a publication-ready text.",
            "The bot also supports generating publication text based on a user-uploaded photo, with optional additional instructions. This functionality was tested with sample inputs.",
            "Users can refine the result through interactive menus: adjust the image style, colors or background, and edit the text by changing its length or tone, or adding emojis and hashtags.",
            "Before publishing, users receive a preview. Final publishing to the configured Telegram channel is available only to an authorized administrator.",
          ],
        },
      ],
    },
    architecture: {
      eyebrow: "03 · SYSTEM ARCHITECTURE",
      title: "System Architecture",
      intro:
        "The solution uses n8n as the central automation platform, coordinating Telegram interactions, AI text processing, image generation and content delivery. The architecture evolved as the project expanded from Version 1 to Version 2.",
      layers: [
        {
          title: "User Interface",
          description:
            "Telegram Bot API — receives user messages, platform commands, uploaded photos and interactive button callbacks.",
        },
        {
          title: "Automation Layer",
          description:
            "n8n Cloud — handles command recognition, routing, workflow execution, draft management, editing and publishing logic.",
        },
        {
          title: "AI Text Processing",
          description:
            "OpenRouter with NVIDIA Nemotron — generates publication text, image prompts and revised content based on user instructions.",
        },
        {
          title: "Image Generation",
          description:
            "Version 1: OpenAI Images API. Version 2: Pollinations API — generates images from AI-composed prompts in platform-specific formats.",
        },
        {
          title: "Photo Analysis",
          description:
            "OpenAI — used in Version 2 to analyze user-uploaded photos and support the generation of relevant publication text.",
        },
        {
          title: "Draft Management & Delivery",
          description:
            "n8n workflow static data — temporarily stores drafts and pending requests. Telegram delivers previews, supports editing interactions and publishes approved content to a configured channel.",
        },
      ],
    },
    workflow: {
      eyebrow: "04 · WORKFLOW",
      title: "How It Works",
      steps: [
        {
          title: "Message Reception & Command Detection",
          description:
            "Telegram Trigger receives messages and button interactions. The workflow identifies commands such as Start, Help, Instagram and Facebook, including supported aliases. If a platform command is sent without a description, the bot asks the user to provide one in a separate message.",
        },
        {
          title: "Platform Selection & Input Processing",
          description:
            "The user selects Instagram or Facebook and provides a description or uploads a photo. The workflow identifies the requested operation and prepares the input for AI processing.",
        },
        {
          title: "AI Content Composition",
          description:
            "OpenRouter with NVIDIA Nemotron generates an image prompt and publication text based on the user's input, selected platform and detected language.",
        },
        {
          title: "Image Generation",
          description:
            "Version 1 used OpenAI Images API to generate images. Version 2 uses Pollinations API with AI-composed prompts and platform-specific dimensions: 1080 × 1080 for Instagram and 1200 × 630 for Facebook.",
        },
        {
          title: "Photo Analysis & Content Editing",
          description:
            "Version 2 also supports generating publication text based on user-uploaded photos using OpenAI photo analysis. Users can refine text length and tone, add emojis and hashtags, or request changes to image style, colors and background.",
        },
        {
          title: "Preview & Administrator Approval",
          description:
            "The bot sends a content preview to Telegram with interactive editing and publishing options. Publishing requires an explicit button action and administrator authorization. Approved content is sent to the configured Telegram channel.",
        },
      ],
    },
    aiContent: {
      eyebrow: "05 · AI CONTENT GENERATION",
      title: "AI-Powered Content Creation",
      intro:
        "The AI component combines text generation, image prompt composition, content refinement and photo analysis to help users prepare social media content directly in Telegram.",
      capabilities: [
        {
          title: "Image Prompt Composition",
          description:
            "NVIDIA Nemotron, accessed through OpenRouter, transforms a short user description or editing instruction into an English image-generation prompt.",
        },
        {
          title: "Publication Text Generation",
          description:
            "The model creates publication text in the user's language, taking the selected platform and content idea into account.",
        },
        {
          title: "Photo-Based Content Creation",
          description:
            "OpenAI photo analysis supports the creation of publication text based on user-uploaded photos. Users can also provide additional instructions to guide the result.",
        },
        {
          title: "Text Refinement",
          description:
            "Users can request shorter or longer text, a different tone, emojis, hashtags or a custom modification.",
        },
        {
          title: "Image Refinement",
          description:
            "Users can request changes to image style, colors, background or other visual elements. The updated prompt is then used to generate a new image.",
        },
      ],
      language:
        "The workflow supports multilingual interaction in Russian, Ukrainian and English. The response language is determined using Telegram language settings and message content.",
      implementation:
        "AI text generation and refinement are implemented through an OpenRouter-connected LLM Chain.",
    },
    gallery: {
      eyebrow: "06 · PROJECT GALLERY",
      title: "Content Generation Examples",
      intro:
        "Examples of AI-generated visuals and Telegram interactions demonstrating the content creation, editing and photo-based generation capabilities of the bot.",
      images: [
        {
          src: "/images/projects/telegram-content-generator/mouse-example.webp",
          alt: "A fluffy reddish-brown mouse in a blue vest admiring a giant piece of cheese in a supermarket, rendered in 3D animation style.",
          caption:
            "AI-Generated Social Media Visual — Larisa and the Giant Cheese",
        },
        {
          src: "/images/projects/telegram-content-generator/example-05.webp",
          alt: "A fluffy grey-beige rat wearing a yellow vest and holding a piece of cheese with a red sale tag in a supermarket cheese department.",
          caption:
            "AI-Generated Social Media Visual — Larisa the Discount-Loving Rat",
        },
        {
          src: "/images/projects/telegram-content-generator/example-04.webp",
          alt: "A smiling purple and pink striped Cheshire Cat holding a sausage in a supermarket, with Telegram image, text and publish controls below.",
          caption:
            "AI Content Assistant — Cheshire Cat Post Preview in Telegram",
        },
        {
          src: "/images/projects/telegram-content-generator/example-03.webp",
          alt: "A smiling purple and pink striped Cheshire Cat holding a sausage in a supermarket meat department, rendered in 3D animation style.",
          caption:
            "AI-Generated Social Media Visual — Cheshire Cat in a Supermarket",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-01.webp",
          alt: "Telegram chat showing the bot welcome message, Start and Help buttons, and a user's Instagram content generation request.",
          caption:
            "Telegram Bot Interaction — Welcome Message and Content Request",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-02.webp",
          alt: "Telegram chat showing a generated post, text editing options and a user's custom request to rewrite the post as a joke.",
          caption:
            "Interactive Content Editing — Custom Text Refinement",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-03.webp",
          alt: "Telegram chat showing Instagram and Facebook selection buttons, instructions for submitting content and a user-uploaded fishing photo.",
          caption:
            "Photo-Based Content Creation — Platform Selection and Photo Upload",
        },
        {
          src: "/images/projects/telegram-content-generator/fishing-example.webp",
          alt: "Telegram message showing a fishing photo preview and an AI-generated social media post about spending time outdoors with friends.",
          caption:
            "Photo-Based Content Generation — Fishing Post with AI-Written Caption",
        },
      ],
    },
    impact: {
      eyebrow: "07 · RESULTS & BUSINESS IMPACT",
      title: "Business Impact",
      intro:
        "The project demonstrates how AI and workflow automation can simplify social media content preparation by bringing image generation, text creation, editing and publishing into one Telegram interface.",
      items: [
        {
          title: "Centralized Content Creation",
          description:
            "Users can generate images and publication text, refine the results and prepare content for publishing without switching between multiple applications.",
        },
        {
          title: "Flexible Content Editing",
          description:
            "Interactive editing options allow users to refine generated text and visuals before publishing, reducing the need to recreate content from scratch.",
        },
        {
          title: "Platform-Specific Content",
          description:
            "The workflow automatically prepares images in the appropriate dimensions for Instagram and Facebook, simplifying visual content preparation for different platforms.",
        },
        {
          title: "Cost Optimization",
          description:
            "The transition from OpenAI Image Generation in Version 1 to Pollinations API in Version 2 demonstrates an alternative approach to image generation with a focus on reducing operating costs.",
        },
        {
          title: "Controlled Publishing",
          description:
            "Administrator authorization and explicit approval help prevent unauthorized publication to the configured Telegram channel.",
        },
      ],
      note:
        "Note: The workflow has been tested with sample requests. Quantitative performance improvements, average generation time, operating cost savings and financial impact have not yet been measured. The bot publishes to Telegram channels; direct Instagram and Facebook publishing is not implemented.",
    },
    nextSteps: {
      eyebrow: "08 · LIMITATIONS & FUTURE IMPROVEMENTS",
      title: "Next Steps",
      intro:
        "The current implementation provides a functional foundation for further development. The next improvements focus on data reliability, access control, scalability and integration capabilities.",
      items: [
        {
          title: "Persistent Data Storage",
          description:
            "Replace temporary n8n workflow static data with a dedicated database or n8n Data Tables to improve draft persistence, recovery and state management.",
        },
        {
          title: "Direct Social Media Publishing",
          description:
            "Explore Instagram and Facebook API integrations to enable direct publication to social media accounts instead of using Telegram as the final publishing destination.",
        },
        {
          title: "User Access Management",
          description:
            "Introduce configurable user roles, access permissions and usage limits. Currently, image and text generation are not restricted to specific users, while publishing is limited to an authorized administrator.",
        },
        {
          title: "Error Handling & Reliability",
          description:
            "Expand error monitoring and recovery mechanisms for AI requests, image generation and Telegram delivery. Improve user notifications when operations fail.",
        },
        {
          title: "Performance & Cost Optimization",
          description:
            "Measure image generation time, evaluate API costs and compare alternative AI models and image-generation services to identify the most efficient configuration.",
        },
        {
          title: "Scalability",
          description:
            "Improve concurrent user handling and introduce more robust session management to support multiple users and simultaneous content-generation requests.",
        },
      ],
    },
  },

  uk: {
    hero: {
      back: "← Назад до проєктів",
      category: "AI ТА АВТОМАТИЗАЦІЯ КОНТЕНТУ",
      title: "Генератор контенту для соціальних мереж на базі AI",
      description:
        "Telegram-бот на базі AI, який спрощує створення контенту для Instagram і Facebook. Він генерує зображення та тексти публікацій за коротким описом або завантаженою фотографією, підтримує редагування та повторну генерацію за допомогою AI і надає попередній перегляд перед публікацією контенту в Telegram-каналі.",
      meta: [
        "Тип проєкту: AI та автоматизація контенту",
        "Статус: Працює",
        "Інтерфейс: Telegram-бот",
      ],
    },
    challenge: {
      eyebrow: "01 · БІЗНЕС-ЗАВДАННЯ",
      title: "Проблема",
      paragraphs: [
        "Ручне створення контенту для соціальних мереж складається з кількох окремих завдань: розробки ідеї, підготовки візуального матеріалу, написання підпису, редагування тексту та адаптації зображення для різних платформ.",
        "Малому бізнесу, фрилансерам і творцям контенту часто потрібно виконувати ці завдання швидко, використовуючи для цього кілька застосунків та інструментів.",
        "Мета полягала у створенні єдиного рішення на базі Telegram, яке спрощує процес створення контенту та зменшує кількість ручних дій, необхідних для підготовки публікації в соціальних мережах.",
      ],
    },
    solution: {
      eyebrow: "02 · РІШЕННЯ",
      title: "Рішення",
      intro:
        "Проєкт розвивався у двох версіях: від базового інструмента генерації зображень до AI-помічника зі створення контенту на базі Telegram.",
      versions: [
        {
          title: "Версія 1 — Базовий генератор зображень",
          paragraphs: [
            "Перша версія дозволяла користувачам генерувати зображення для Instagram і Facebook безпосередньо в Telegram. Користувач вводив короткий опис і отримував зображення у відповідному форматі за допомогою OpenAI Image Generation.",
          ],
        },
        {
          title: "Версія 2 — Помічник зі створення контенту",
          paragraphs: [
            "Друга версія розширила workflow, об'єднавши AI-генерацію зображень зі створенням і редагуванням текстів для соціальних мереж в одному інтерфейсі. Користувач може вибрати платформу, описати ідею та отримати зображення разом із готовим текстом публікації.",
            "Бот також підтримує створення тексту публікації на основі завантаженої користувачем фотографії з можливістю додати додаткові інструкції. Цю функціональність було протестовано на прикладах.",
            "Користувачі можуть вдосконалювати результат за допомогою інтерактивних меню: змінювати стиль зображення, кольори або фон, а також редагувати текст, змінюючи його довжину чи тон, додаючи емодзі та хештеги.",
            "Перед публікацією користувач отримує попередній перегляд. Фінальна публікація в налаштований Telegram-канал доступна лише авторизованому адміністратору.",
          ],
        },
      ],
    },
    architecture: {
      eyebrow: "03 · АРХІТЕКТУРА СИСТЕМИ",
      title: "Архітектура системи",
      intro:
        "Рішення використовує n8n як центральну платформу автоматизації, яка координує взаємодію з Telegram, обробку тексту за допомогою AI, генерацію зображень і доставку контенту. Архітектура розвивалася разом із переходом від версії 1 до версії 2.",
      layers: [
        {
          title: "Інтерфейс користувача",
          description:
            "Telegram Bot API — отримує повідомлення користувачів, команди вибору платформи, завантажені фотографії та взаємодії з інтерактивними кнопками.",
        },
        {
          title: "Рівень автоматизації",
          description:
            "n8n Cloud — відповідає за розпізнавання команд, маршрутизацію, виконання workflow, керування чернетками, редагування та логіку публікації.",
        },
        {
          title: "AI-обробка тексту",
          description:
            "OpenRouter із NVIDIA Nemotron — генерує тексти публікацій, промпти для зображень і оновлений контент на основі інструкцій користувача.",
        },
        {
          title: "Генерація зображень",
          description:
            "Версія 1: OpenAI Images API. Версія 2: Pollinations API — генерує зображення на основі промптів, створених AI, у форматах для конкретних платформ.",
        },
        {
          title: "Аналіз фотографій",
          description:
            "OpenAI — у версії 2 використовується для аналізу завантажених користувачами фотографій і створення відповідного тексту публікації.",
        },
        {
          title: "Керування чернетками та доставка",
          description:
            "Статичні дані workflow n8n — тимчасово зберігають чернетки та незавершені запити. Telegram надсилає попередній перегляд, підтримує редагування та публікує затверджений контент у налаштований канал.",
        },
      ],
    },
    workflow: {
      eyebrow: "04 · WORKFLOW",
      title: "Як це працює",
      steps: [
        {
          title: "Отримання повідомлення та визначення команди",
          description:
            "Telegram Trigger отримує повідомлення та взаємодії з кнопками. Workflow розпізнає команди Start, Help, Instagram і Facebook, включно з підтримуваними псевдонімами. Якщо команда платформи надіслана без опису, бот просить користувача надіслати його окремим повідомленням.",
        },
        {
          title: "Вибір платформи та обробка вхідних даних",
          description:
            "Користувач вибирає Instagram або Facebook і надає опис чи завантажує фотографію. Workflow визначає потрібну операцію та готує вхідні дані для обробки AI.",
        },
        {
          title: "Створення контенту за допомогою AI",
          description:
            "OpenRouter із NVIDIA Nemotron генерує промпт для зображення та текст публікації на основі введених даних користувача, вибраної платформи та визначеної мови.",
        },
        {
          title: "Генерація зображення",
          description:
            "У версії 1 для генерації зображень використовувався OpenAI Images API. Версія 2 використовує Pollinations API з промптами, створеними AI, та розмірами для конкретних платформ: 1080 × 1080 для Instagram і 1200 × 630 для Facebook.",
        },
        {
          title: "Аналіз фотографії та редагування контенту",
          description:
            "Версія 2 також підтримує створення тексту публікації на основі завантажених фотографій за допомогою аналізу зображень OpenAI. Користувачі можуть змінювати довжину й тон тексту, додавати емодзі та хештеги або запитувати зміни стилю зображення, кольорів і фону.",
        },
        {
          title: "Попередній перегляд і підтвердження адміністратора",
          description:
            "Бот надсилає попередній перегляд контенту в Telegram з інтерактивними опціями редагування та публікації. Публікація потребує явної дії натисканням кнопки та авторизації адміністратора. Затверджений контент надсилається в налаштований Telegram-канал.",
        },
      ],
    },
    aiContent: {
      eyebrow: "05 · ГЕНЕРАЦІЯ AI-КОНТЕНТУ",
      title: "Створення контенту за допомогою AI",
      intro:
        "AI-компонент поєднує генерацію тексту, створення промптів для зображень, вдосконалення контенту та аналіз фотографій, допомагаючи користувачам готувати публікації для соціальних мереж безпосередньо в Telegram.",
      capabilities: [
        {
          title: "Створення промптів для зображень",
          description:
            "NVIDIA Nemotron через OpenRouter перетворює короткий опис користувача або інструкцію з редагування на англомовний промпт для генерації зображення.",
        },
        {
          title: "Генерація тексту публікації",
          description:
            "Модель створює текст публікації мовою користувача, враховуючи вибрану платформу та ідею контенту.",
        },
        {
          title: "Створення контенту на основі фотографії",
          description:
            "Аналіз фотографій OpenAI допомагає створювати текст публікації на основі завантажених користувачем фотографій. Користувачі також можуть надати додаткові інструкції для уточнення результату.",
        },
        {
          title: "Редагування тексту",
          description:
            "Користувачі можуть запитувати коротший або довший текст, інший тон, емодзі, хештеги або довільні зміни.",
        },
        {
          title: "Редагування зображення",
          description:
            "Користувачі можуть запитувати зміни стилю зображення, кольорів, фону або інших візуальних елементів. Оновлений промпт використовується для генерації нового зображення.",
        },
      ],
      language:
        "Workflow підтримує багатомовну взаємодію українською, російською та англійською мовами. Мова відповіді визначається за налаштуваннями мови Telegram і вмістом повідомлення.",
      implementation:
        "Генерація та вдосконалення тексту за допомогою AI реалізовані через LLM Chain, підключений до OpenRouter.",
    },
    gallery: {
      eyebrow: "06 · ГАЛЕРЕЯ ПРОЄКТУ",
      title: "Приклади генерації контенту",
      intro:
        "Приклади зображень, створених AI, та взаємодії з Telegram, що демонструють можливості бота зі створення контенту, редагування та генерації на основі фотографій.",
      images: [
        {
          src: "/images/projects/telegram-content-generator/mouse-example.webp",
          alt: "Пухнаста рудувато-коричнева миша в синьому жилеті милується величезним шматком сиру в супермаркеті, виконана у стилі 3D-анімації.",
          caption:
            "AI-зображення для соціальних мереж — Лариса та гігантський сир",
        },
        {
          src: "/images/projects/telegram-content-generator/example-05.webp",
          alt: "Пухнастий сіро-бежевий щур у жовтому жилеті тримає шматок сиру з червоною акційною позначкою у сирному відділі супермаркету.",
          caption:
            "AI-зображення для соціальних мереж — Лариса, щур, що обожнює знижки",
        },
        {
          src: "/images/projects/telegram-content-generator/example-04.webp",
          alt: "Усміхнений Чеширський Кіт у фіолетово-рожеву смужку тримає сосиску в супермаркеті; нижче розміщені елементи Telegram для зображення, тексту та публікації.",
          caption:
            "AI-помічник — попередній перегляд публікації з Чеширським Котом у Telegram",
        },
        {
          src: "/images/projects/telegram-content-generator/example-03.webp",
          alt: "Усміхнений Чеширський Кіт у фіолетово-рожеву смужку тримає сосиску у м'ясному відділі супермаркету, виконаний у стилі 3D-анімації.",
          caption:
            "AI-зображення для соціальних мереж — Чеширський Кіт у супермаркеті",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-01.webp",
          alt: "Чат Telegram із вітальним повідомленням бота, кнопками Start і Help та запитом користувача на створення контенту для Instagram.",
          caption:
            "Взаємодія з Telegram-ботом — вітальне повідомлення та запит на створення контенту",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-02.webp",
          alt: "Чат Telegram зі згенерованою публікацією, опціями редагування тексту та запитом користувача переписати публікацію у жартівливому стилі.",
          caption:
            "Інтерактивне редагування контенту — індивідуальне вдосконалення тексту",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-03.webp",
          alt: "Чат Telegram із кнопками вибору Instagram і Facebook, інструкціями щодо надсилання контенту та завантаженою користувачем фотографією риболовлі.",
          caption:
            "Створення контенту на основі фотографії — вибір платформи та завантаження фото",
        },
        {
          src: "/images/projects/telegram-content-generator/fishing-example.webp",
          alt: "Повідомлення Telegram із попереднім переглядом фотографії риболовлі та створеною AI публікацією про відпочинок на природі з друзями.",
          caption:
            "Генерація контенту на основі фото — публікація про риболовлю з текстом, написаним AI",
        },
      ],
    },
    impact: {
      eyebrow: "07 · РЕЗУЛЬТАТИ ТА БІЗНЕС-ЕФЕКТ",
      title: "Бізнес-ефект",
      intro:
        "Проєкт демонструє, як AI та автоматизація workflow можуть спростити підготовку контенту для соціальних мереж, об'єднавши генерацію зображень, створення тексту, редагування та публікацію в одному інтерфейсі Telegram.",
      items: [
        {
          title: "Централізоване створення контенту",
          description:
            "Користувачі можуть генерувати зображення та тексти публікацій, вдосконалювати результати й готувати контент до публікації без переходу між кількома застосунками.",
        },
        {
          title: "Гнучке редагування контенту",
          description:
            "Інтерактивні опції редагування дозволяють вдосконалювати згенеровані тексти та візуальні матеріали перед публікацією, зменшуючи потребу створювати контент із нуля.",
        },
        {
          title: "Контент для конкретних платформ",
          description:
            "Workflow автоматично готує зображення у відповідних розмірах для Instagram і Facebook, спрощуючи підготовку візуального контенту для різних платформ.",
        },
        {
          title: "Оптимізація витрат",
          description:
            "Перехід від OpenAI Image Generation у версії 1 до Pollinations API у версії 2 демонструє альтернативний підхід до генерації зображень з акцентом на зменшення операційних витрат.",
        },
        {
          title: "Контрольована публікація",
          description:
            "Авторизація адміністратора та явне підтвердження допомагають запобігти несанкціонованій публікації в налаштованому Telegram-каналі.",
        },
      ],
      note:
        "Примітка: Workflow протестовано на прикладах запитів. Кількісні покращення продуктивності, середній час генерації, економію операційних витрат і фінансовий ефект ще не вимірювали. Бот публікує контент у Telegram-канали; пряма публікація в Instagram і Facebook не реалізована.",
    },
    nextSteps: {
      eyebrow: "08 · ОБМЕЖЕННЯ ТА ПОДАЛЬШІ ПОКРАЩЕННЯ",
      title: "Наступні кроки",
      intro:
        "Поточна реалізація створює функціональну основу для подальшого розвитку. Наступні покращення зосереджені на надійності даних, контролі доступу, масштабованості та можливостях інтеграції.",
      items: [
        {
          title: "Постійне зберігання даних",
          description:
            "Замінити тимчасові статичні дані workflow n8n на окрему базу даних або n8n Data Tables для покращення збереження чернеток, відновлення та керування станом.",
        },
        {
          title: "Пряма публікація в соціальних мережах",
          description:
            "Дослідити інтеграцію з API Instagram і Facebook, щоб забезпечити пряму публікацію в облікові записи соціальних мереж замість використання Telegram як кінцевого місця публікації.",
        },
        {
          title: "Керування доступом користувачів",
          description:
            "Запровадити налаштовувані ролі користувачів, права доступу та ліміти використання. Наразі генерація зображень і тексту не обмежена для конкретних користувачів, тоді як публікація доступна лише авторизованому адміністратору.",
        },
        {
          title: "Обробка помилок і надійність",
          description:
            "Розширити моніторинг помилок і механізми відновлення для AI-запитів, генерації зображень і доставки через Telegram. Покращити сповіщення користувачів у разі помилок.",
        },
        {
          title: "Оптимізація продуктивності та витрат",
          description:
            "Вимірювати час генерації зображень, оцінювати вартість API та порівнювати альтернативні AI-моделі й сервіси генерації зображень, щоб визначити найефективнішу конфігурацію.",
        },
        {
          title: "Масштабованість",
          description:
            "Покращити обробку одночасних користувачів і впровадити надійніше керування сесіями для підтримки кількох користувачів та паралельних запитів на генерацію контенту.",
        },
      ],
    },
  },

  ru: {
    hero: {
      back: "← Назад к проектам",
      category: "AI И АВТОМАТИЗАЦИЯ КОНТЕНТА",
      title: "Генератор контента для социальных сетей на базе AI",
      description:
        "Telegram-бот на базе AI, упрощающий создание контента для Instagram и Facebook. Он генерирует изображения и тексты публикаций по короткому описанию или загруженной фотографии, поддерживает редактирование и повторную генерацию с помощью AI и предоставляет предварительный просмотр перед публикацией контента в Telegram-канале.",
      meta: [
        "Тип проекта: AI и автоматизация контента",
        "Статус: Работает",
        "Интерфейс: Telegram-бот",
      ],
    },
    challenge: {
      eyebrow: "01 · БИЗНЕС-ЗАДАЧА",
      title: "Проблема",
      paragraphs: [
        "Ручное создание контента для социальных сетей включает несколько отдельных задач: разработку идеи, подготовку визуального материала, написание подписи, редактирование текста и адаптацию изображения для разных платформ.",
        "Малому бизнесу, фрилансерам и создателям контента часто необходимо выполнять эти задачи быстро, используя для этого несколько приложений и инструментов.",
        "Цель заключалась в создании единого решения на базе Telegram, которое упрощает процесс создания контента и сокращает количество ручных действий, необходимых для подготовки публикации в социальных сетях.",
      ],
    },
    solution: {
      eyebrow: "02 · РЕШЕНИЕ",
      title: "Решение",
      intro:
        "Проект развивался в двух версиях: от базового инструмента генерации изображений до AI-помощника по созданию контента на базе Telegram.",
      versions: [
        {
          title: "Версия 1 — Базовый генератор изображений",
          paragraphs: [
            "Первая версия позволяла пользователям генерировать изображения для Instagram и Facebook непосредственно в Telegram. Пользователь вводил короткое описание и получал изображение в соответствующем формате с помощью OpenAI Image Generation.",
          ],
        },
        {
          title: "Версия 2 — Помощник по созданию контента",
          paragraphs: [
            "Вторая версия расширила workflow, объединив AI-генерацию изображений с созданием и редактированием текстов для социальных сетей в одном интерфейсе. Пользователь может выбрать платформу, описать идею и получить изображение вместе с готовым текстом публикации.",
            "Бот также поддерживает создание текста публикации на основе загруженной пользователем фотографии с возможностью добавить дополнительные инструкции. Эта функциональность была протестирована на примерах.",
            "Пользователи могут улучшать результат с помощью интерактивных меню: менять стиль изображения, цвета или фон, а также редактировать текст, изменяя его длину или тон, добавляя эмодзи и хештеги.",
            "Перед публикацией пользователь получает предварительный просмотр. Финальная публикация в настроенный Telegram-канал доступна только авторизованному администратору.",
          ],
        },
      ],
    },
    architecture: {
      eyebrow: "03 · АРХИТЕКТУРА СИСТЕМЫ",
      title: "Архитектура системы",
      intro:
        "Решение использует n8n в качестве центральной платформы автоматизации, которая координирует взаимодействие с Telegram, обработку текста с помощью AI, генерацию изображений и доставку контента. Архитектура развивалась по мере перехода от версии 1 к версии 2.",
      layers: [
        {
          title: "Пользовательский интерфейс",
          description:
            "Telegram Bot API — получает сообщения пользователей, команды выбора платформы, загруженные фотографии и взаимодействия с интерактивными кнопками.",
        },
        {
          title: "Уровень автоматизации",
          description:
            "n8n Cloud — отвечает за распознавание команд, маршрутизацию, выполнение workflow, управление черновиками, редактирование и логику публикации.",
        },
        {
          title: "AI-обработка текста",
          description:
            "OpenRouter с NVIDIA Nemotron — генерирует тексты публикаций, промпты для изображений и обновленный контент на основе инструкций пользователя.",
        },
        {
          title: "Генерация изображений",
          description:
            "Версия 1: OpenAI Images API. Версия 2: Pollinations API — генерирует изображения на основе промптов, созданных AI, в форматах для конкретных платформ.",
        },
        {
          title: "Анализ фотографий",
          description:
            "OpenAI — в версии 2 используется для анализа загруженных пользователями фотографий и создания подходящего текста публикации.",
        },
        {
          title: "Управление черновиками и доставка",
          description:
            "Статические данные workflow n8n — временно хранят черновики и незавершенные запросы. Telegram отправляет предварительный просмотр, поддерживает редактирование и публикует одобренный контент в настроенный канал.",
        },
      ],
    },
    workflow: {
      eyebrow: "04 · WORKFLOW",
      title: "Как это работает",
      steps: [
        {
          title: "Получение сообщения и определение команды",
          description:
            "Telegram Trigger получает сообщения и взаимодействия с кнопками. Workflow распознает команды Start, Help, Instagram и Facebook, включая поддерживаемые псевдонимы. Если команда платформы отправлена без описания, бот просит пользователя предоставить его отдельным сообщением.",
        },
        {
          title: "Выбор платформы и обработка входных данных",
          description:
            "Пользователь выбирает Instagram или Facebook и предоставляет описание либо загружает фотографию. Workflow определяет требуемую операцию и подготавливает входные данные для обработки AI.",
        },
        {
          title: "Создание контента с помощью AI",
          description:
            "OpenRouter с NVIDIA Nemotron генерирует промпт для изображения и текст публикации на основе введенных данных пользователя, выбранной платформы и определенного языка.",
        },
        {
          title: "Генерация изображения",
          description:
            "В версии 1 для генерации изображений использовался OpenAI Images API. Версия 2 использует Pollinations API с промптами, созданными AI, и размерами для конкретных платформ: 1080 × 1080 для Instagram и 1200 × 630 для Facebook.",
        },
        {
          title: "Анализ фотографии и редактирование контента",
          description:
            "Версия 2 также поддерживает создание текста публикации на основе загруженных фотографий с помощью анализа изображений OpenAI. Пользователи могут изменять длину и тон текста, добавлять эмодзи и хештеги или запрашивать изменения стиля изображения, цветов и фона.",
        },
        {
          title: "Предварительный просмотр и подтверждение администратора",
          description:
            "Бот отправляет предварительный просмотр контента в Telegram с интерактивными опциями редактирования и публикации. Публикация требует явного действия нажатием кнопки и авторизации администратора. Одобренный контент отправляется в настроенный Telegram-канал.",
        },
      ],
    },
    aiContent: {
      eyebrow: "05 · ГЕНЕРАЦИЯ AI-КОНТЕНТА",
      title: "Создание контента с помощью AI",
      intro:
        "AI-компонент объединяет генерацию текста, создание промптов для изображений, улучшение контента и анализ фотографий, помогая пользователям готовить публикации для социальных сетей непосредственно в Telegram.",
      capabilities: [
        {
          title: "Создание промптов для изображений",
          description:
            "NVIDIA Nemotron через OpenRouter преобразует короткое описание пользователя или инструкцию по редактированию в англоязычный промпт для генерации изображения.",
        },
        {
          title: "Генерация текста публикации",
          description:
            "Модель создает текст публикации на языке пользователя, учитывая выбранную платформу и идею контента.",
        },
        {
          title: "Создание контента на основе фотографии",
          description:
            "Анализ фотографий OpenAI помогает создавать текст публикации на основе загруженных пользователем фотографий. Пользователи также могут предоставить дополнительные инструкции для уточнения результата.",
        },
        {
          title: "Редактирование текста",
          description:
            "Пользователи могут запросить более короткий или длинный текст, другой тон, эмодзи, хештеги или произвольные изменения.",
        },
        {
          title: "Редактирование изображения",
          description:
            "Пользователи могут запросить изменения стиля изображения, цветов, фона или других визуальных элементов. Обновленный промпт затем используется для генерации нового изображения.",
        },
      ],
      language:
        "Workflow поддерживает многоязычное взаимодействие на русском, украинском и английском языках. Язык ответа определяется настройками языка Telegram и содержанием сообщения.",
      implementation:
        "Генерация и улучшение текста с помощью AI реализованы через LLM Chain, подключенный к OpenRouter.",
    },
    gallery: {
      eyebrow: "06 · ГАЛЕРЕЯ ПРОЕКТА",
      title: "Примеры генерации контента",
      intro:
        "Примеры изображений, созданных AI, и взаимодействия с Telegram, демонстрирующие возможности бота по созданию контента, редактированию и генерации на основе фотографий.",
      images: [
        {
          src: "/images/projects/telegram-content-generator/mouse-example.webp",
          alt: "Пушистая рыжевато-коричневая мышь в синем жилете любуется огромным куском сыра в супермаркете, выполненная в стиле 3D-анимации.",
          caption:
            "AI-изображение для социальных сетей — Лариса и гигантский сыр",
        },
        {
          src: "/images/projects/telegram-content-generator/example-05.webp",
          alt: "Пушистая серо-бежевая крыса в желтом жилете держит кусок сыра с красной акционной меткой в сырном отделе супермаркета.",
          caption:
            "AI-изображение для социальных сетей — Лариса, крыса, обожающая скидки",
        },
        {
          src: "/images/projects/telegram-content-generator/example-04.webp",
          alt: "Улыбающийся Чеширский Кот в фиолетово-розовую полоску держит сосиску в супермаркете; ниже расположены элементы Telegram для изображения, текста и публикации.",
          caption:
            "AI-помощник — предварительный просмотр публикации с Чеширским Котом в Telegram",
        },
        {
          src: "/images/projects/telegram-content-generator/example-03.webp",
          alt: "Улыбающийся Чеширский Кот в фиолетово-розовую полоску держит сосиску в мясном отделе супермаркета, выполненный в стиле 3D-анимации.",
          caption:
            "AI-изображение для социальных сетей — Чеширский Кот в супермаркете",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-01.webp",
          alt: "Чат Telegram с приветственным сообщением бота, кнопками Start и Help и запросом пользователя на создание контента для Instagram.",
          caption:
            "Взаимодействие с Telegram-ботом — приветственное сообщение и запрос на создание контента",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-02.webp",
          alt: "Чат Telegram со сгенерированной публикацией, опциями редактирования текста и запросом пользователя переписать публикацию в шутливом стиле.",
          caption:
            "Интерактивное редактирование контента — индивидуальное улучшение текста",
        },
        {
          src: "/images/projects/telegram-content-generator/telegram-example-03.webp",
          alt: "Чат Telegram с кнопками выбора Instagram и Facebook, инструкциями по отправке контента и загруженной пользователем фотографией рыбалки.",
          caption:
            "Создание контента на основе фотографии — выбор платформы и загрузка фото",
        },
        {
          src: "/images/projects/telegram-content-generator/fishing-example.webp",
          alt: "Сообщение Telegram с предварительным просмотром фотографии рыбалки и созданной AI публикацией об отдыхе на природе с друзьями.",
          caption:
            "Генерация контента на основе фото — публикация о рыбалке с текстом, написанным AI",
        },
      ],
    },
    impact: {
      eyebrow: "07 · РЕЗУЛЬТАТЫ И БИЗНЕС-ЭФФЕКТ",
      title: "Бизнес-эффект",
      intro:
        "Проект демонстрирует, как AI и автоматизация workflow могут упростить подготовку контента для социальных сетей, объединив генерацию изображений, создание текста, редактирование и публикацию в одном интерфейсе Telegram.",
      items: [
        {
          title: "Централизованное создание контента",
          description:
            "Пользователи могут генерировать изображения и тексты публикаций, улучшать результаты и готовить контент к публикации без переключения между несколькими приложениями.",
        },
        {
          title: "Гибкое редактирование контента",
          description:
            "Интерактивные опции редактирования позволяют улучшать сгенерированные тексты и визуальные материалы перед публикацией, уменьшая необходимость создавать контент с нуля.",
        },
        {
          title: "Контент для конкретных платформ",
          description:
            "Workflow автоматически подготавливает изображения в подходящих размерах для Instagram и Facebook, упрощая подготовку визуального контента для разных платформ.",
        },
        {
          title: "Оптимизация затрат",
          description:
            "Переход от OpenAI Image Generation в версии 1 к Pollinations API в версии 2 демонстрирует альтернативный подход к генерации изображений с акцентом на снижение операционных расходов.",
        },
        {
          title: "Контролируемая публикация",
          description:
            "Авторизация администратора и явное подтверждение помогают предотвратить несанкционированную публикацию в настроенном Telegram-канале.",
        },
      ],
      note:
        "Примечание: Workflow протестирован на примерах запросов. Количественные улучшения производительности, среднее время генерации, экономия операционных затрат и финансовый эффект пока не измерялись. Бот публикует контент в Telegram-каналы; прямая публикация в Instagram и Facebook не реализована.",
    },
    nextSteps: {
      eyebrow: "08 · ОГРАНИЧЕНИЯ И ДАЛЬНЕЙШИЕ УЛУЧШЕНИЯ",
      title: "Следующие шаги",
      intro:
        "Текущая реализация создает функциональную основу для дальнейшего развития. Следующие улучшения сосредоточены на надежности данных, контроле доступа, масштабируемости и возможностях интеграции.",
      items: [
        {
          title: "Постоянное хранение данных",
          description:
            "Заменить временные статические данные workflow n8n отдельной базой данных или n8n Data Tables для улучшения сохранения черновиков, восстановления и управления состоянием.",
        },
        {
          title: "Прямая публикация в социальных сетях",
          description:
            "Изучить интеграцию с API Instagram и Facebook, чтобы обеспечить прямую публикацию в аккаунты социальных сетей вместо использования Telegram в качестве конечного места публикации.",
        },
        {
          title: "Управление доступом пользователей",
          description:
            "Внедрить настраиваемые роли пользователей, права доступа и лимиты использования. Сейчас генерация изображений и текста не ограничена для конкретных пользователей, тогда как публикация доступна только авторизованному администратору.",
        },
        {
          title: "Обработка ошибок и надежность",
          description:
            "Расширить мониторинг ошибок и механизмы восстановления для AI-запросов, генерации изображений и доставки через Telegram. Улучшить уведомления пользователей при сбоях операций.",
        },
        {
          title: "Оптимизация производительности и затрат",
          description:
            "Измерять время генерации изображений, оценивать стоимость API и сравнивать альтернативные AI-модели и сервисы генерации изображений, чтобы определить наиболее эффективную конфигурацию.",
        },
        {
          title: "Масштабируемость",
          description:
            "Улучшить обработку одновременных пользователей и внедрить более надежное управление сессиями для поддержки нескольких пользователей и параллельных запросов на генерацию контента.",
        },
      ],
    },
  },
};