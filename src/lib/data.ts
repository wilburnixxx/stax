import type { Service, Package, CaseStudy, TeamMember } from '@/types';
import clockIcon from '../assets/icons/clock.png';
import roiIcon from '../assets/icons/roi.png';
import targetIcon from '../assets/icons/target.png';
import projectsIcon from '../assets/icons/projects.png';

export const services: Service[] = [
  // Content
  
  {
    id: 'copywriting',
    title: 'Копирайтинг (AI-enhanced)',
    price: 'от 20.000₸',
    description: 'Создание продающих текстов с использованием AI и human редактурой',
    category: 'content',
    details: {
      includes: [
        'Анализ ЦА и конкурентов',
        'AI-генерация 30-50 вариантов',
        'Ручная редактура и адаптация',
        'Финальная вычитка'
      ],
      process: [
        { step: '🤖 AI', description: 'Анализирует ЦА, генерирует 50 вариантов текста' },
        { step: '👤 HUMAN', description: 'Выбирает лучшее, добавляет голос бренда, эмоции' }
      ],
      results: [
        'Готово за 2-4 часа',
        '50 вариантов вместо 3-5',
        'Прогноз вовлечённости до публикации'
      ]
    }
  },
  {
    id: 'video-production',
    title: 'Видеопродакшн под ключ',
    price: 'от 80.000₸',
    description: 'Полный цикл создания видеоконтента от идеи до финального ролика',
    category: 'content',
    details: {
      includes: [
        'Разработка концепции и сценария',
        'Съемка и монтаж',
        'AI-улучшение качества',
        'Цветокоррекция и звук',
        'Адаптация для разных площадок'
      ],
      process: [
        { step: '🤖 AI Pre-Production', description: 'AI анализирует тренды и генерирует концепции' },
        { step: '👤 Creative Direction', description: 'Креативная команда разрабатывает сценарий' },
        { step: '🎬 Production', description: 'Профессиональная съемка' },
        { step: '🤖 AI Post-Production', description: 'AI-улучшение, стабилизация, цветокоррекция' }
      ],
      results: [
        'Ролик за 5-7 дней',
        'Готовые форматы для всех площадок',
        'Повышение вовлеченности на 150%'
      ]
    }
  },
  // Design
  {
    id: 'branding',
    title: 'Брендинг под ключ',
    price: 'от 450.000₸',
    description: 'Создание уникальной айдентики бренда с AI-генерацией концепций',
    category: 'content',
    details: {
      includes: [
        'Исследование рынка и конкурентов',
        'AI-генерация 500+ концепций логотипа',
        'Разработка фирменного стиля',
        'Создание брендбука',
        'Носители бренда'
      ],
      process: [
        { step: '🤖 AI Research', description: 'Анализ конкурентов и трендов дизайна' },
        { step: '🤖 AI Ideation', description: 'Генерация 500+ вариантов логотипов' },
        { step: '👤 Human Selection', description: 'Выбор лучших концепций дизайнерами' },
        { step: '👤 Refinement', description: 'Доработка и создание фирменного стиля' }
      ],
      results: [
        'Готовый бренд за 2-3 недели',
        '500+ вариантов на старте',
        'Полный брендбук'
      ]
    }
  },
  {
    id: 'web-design',
    title: 'Веб-дизайн',
    price: 'от 500.000₸',
    description: 'Современный дизайн сайтов с фокусом на конверсию и UX',
    category: 'content',
    details: {
      includes: [
        'UX-исследование и прототипирование',
        'AI-генерация вариантов дизайна',
        'UI-дизайн всех страниц',
        'Адаптивные версии',
        'Интерактивный прототип'
      ],
      process: [
        { step: '🤖 AI Analysis', description: 'Анализ лучших практик в нише' },
        { step: '👤 UX Research', description: 'Исследование пользователей' },
        { step: '🤖 AI Concepts', description: 'Генерация дизайн-концепций' },
        { step: '👤 UI Design', description: 'Проработка всех экранов' }
      ],
      results: [
        'Дизайн за 2-3 недели',
        'Повышение конверсии на 80%',
        'Готовый прототип для разработки'
      ]
    }
  },
  
  // Advertising
  {
    id: 'context-seo',
    title: 'Контекстная реклама + SEO',
    price: 'от 450.000₸',
    description: 'Комплексное продвижение с AI-оптимизацией кампаний',
    category: 'content',
    details: {
      includes: [
        'AI-аудит текущих кампаний',
        'Настройка Яндекс.Директ и Google Ads',
        'SEO-оптимизация сайта',
        'Ежемесячная оптимизация',
        'Детальная аналитика'
      ],
      process: [
        { step: '🤖 AI Audit', description: 'Анализ текущих кампаний и конкурентов' },
        { step: '👤 Strategy', description: 'Разработка стратегии продвижения' },
        { step: '🤖 AI Optimization', description: 'Автоматическая оптимизация ставок' },
        { step: '👤 Analysis', description: 'Анализ результатов и корректировки' }
      ],
      results: [
        'Рост трафика на 200%',
        'Снижение стоимости лида на 40%',
        'ROI +187%'
      ]
    }
  },
  {
    id: 'targeting',
    title: 'Таргетированная реклама',
    price: 'от 130.000₸',
    description: 'Эффективные кампании в социальных сетях с AI-таргетингом',
    category: 'content',
    details: {
      includes: [
        'AI-анализ аудитории',
        'Создание креативов',
        'Настройка кампаний',
        'A/B тестирование',
        'Ежеднення оптимизация'
      ],
      process: [
        { step: '🤖 AI Analysis', description: 'Анализ аудитории и конкурентов' },
        { step: '👤 Creatives', description: 'Создание рекламных материалов' },
        { step: '🤖 AI Targeting', description: 'AI подбор сегментов аудитории' },
        { step: '🤖 Auto-optimization', description: 'Автоматическая оптимизация кампаний' }
      ],
      results: [
        'Первые лиды через 24 часа',
        'Снижение CPL на 50%',
        'Точность таргетинга 91%'
      ]
    }
  },
  
  // AI & IT
  {
    id: 'web-apps',
    title: 'Разработка веб-приложений',
    price: 'от 800.000₸',
    description: 'Современные веб-приложения с AI-функционалом',
    category: 'ai-it',
    details: {
      includes: [
        'Проектирование архитектуры',
        'UI/UX дизайн',
        'Full-stack разработка',
        'AI-интеграция',
        'Тестирование и запуск'
      ],
      process: [
        { step: '👤 Discovery', description: 'Изучение требований и проектирование' },
        { step: '👤 Design', description: 'Создание UI/UX' },
        { step: '💻 Development', description: 'Разработка frontend и backend' },
        { step: '🤖 AI Integration', description: 'Внедрение AI-функционала' }
      ],
      results: [
        'Запуск за 1-2 месяца',
        'Современный tech stack',
        'Масштабируемая архитектура'
      ]
    }
  },
 
  {
    id: 'chatbots',
    title: 'Чат-боты и AI-ассистенты',
    price: 'от 150.000₸',
    description: 'Интеллектуальные чат-боты для автоматизации коммуникаций',
    category: 'ai-it',
    details: {
      includes: [
        'Проектирование сценариев',
        'AI-обучение на данных',
        'Интеграция с мессенджерами',
        'Подключение к CRM',
        'Аналитика и оптимизация'
      ],
      process: [
        { step: '👤 Scenario', description: 'Проектирование диалоговых сценариев' },
        { step: '🤖 AI Training', description: 'Обучение AI на данных компании' },
        { step: '🔌 Integration', description: 'Подключение к Telegram, WhatsApp, сайту' },
        { step: '📊 Optimization', description: 'Анализ и улучшение работы бота' }
      ],
      results: [
        'Запуск за 1-2 недели',
        'Автоматизация 80% запросов',
        'Экономия на поддержке'
      ]
    }
  },
  {
    id: 'automation',
    title: 'Автоматизация и интеграции',
    price: 'от 300.000₸',
    description: 'Автоматизация бизнес-процессов и интеграция систем',
    category: 'ai-it',
    details: {
      includes: [
        'Аудит текущих процессов',
        'Проектирование автоматизации',
        'Интеграция сервисов',
        'Настройка workflows',
        'Обучение команды'
      ],
      process: [
        { step: '👤 Audit', description: 'Анализ текущих процессов' },
        { step: '🤖 AI Analysis', description: 'Выявление точек автоматизации' },
        { step: '🔧 Implementation', description: 'Настройка интеграций и workflows' },
        { step: '👤 Training', description: 'Обучение команды работе с системой' }
      ],
      results: [
        'Экономия 20+ часов в неделю',
        'Снижение ошибок на 90%',
        'Рост производительности'
      ]
    }
  },
  {
    id: 'ai-analytics',
    title: 'AI-аналитика и прогнозирование',
    price: 'от 350.000₸',
    description: 'Предиктивная аналитика и ML-модели для бизнеса',
    category: 'ai-it',
    details: {
      includes: [
        'Сбор и подготовка данных',
        'Разработка ML-моделей',
        'Создание дашбордов',
        'Прогнозирование метрик',
        'Регулярные отчеты'
      ],
      process: [
        { step: '📊 Data Collection', description: 'Сбор данных из всех источников' },
        { step: '🤖 ML Modeling', description: 'Разработка предиктивных моделей' },
        { step: '📈 Dashboards', description: 'Создание интерактивных дашбордов' },
        { step: '🤖 Predictions', description: 'Автоматическое прогнозирование' }
      ],
      results: [
        'Точность прогнозов 91%',
        'Принятие решений на основе данных',
        'Рост эффективности на 60%'
      ]
    }
  }
];

export const packages: Package[] = [
  {
    id: 'commercial-launch',
    title: 'Коммерческий запуск продукта',
    price: 'от 1.000.000₸',
    description: 'Полный цикл запуска продукта на рынок',
    features: [
      'Брендинг и айдентика',
      'Landing page',
      'Контент-стратегия',
      'Рекламная кампания (1 месяц)',
      'SMM-продвижение (1 месяц)',
      'AI-аналитика результатов'
    ]
  },
  {
    id: 'full-stack',
    title: 'FULL STACK сопровождение',
    price: 'от 1.500.000₸',
    description: 'Комплексное digital-сопровождение бизнеса',
    features: [
      'Веб-дизайн и разработка',
      'Ежемесячный SMM',
      'Контекстная реклама',
      'SEO-оптимизация',
      'Контент-поддержка',
      'Ежемесячная отчетность'
    ]
  },
  {
    id: 'tech-startup',
    title: 'Tech Startup Launch',
    price: 'от 3.000.000₸',
    description: 'Запуск технологического стартапа под ключ',
    features: [
      'MVP разработка',
      'Брендинг стартапа',
      'Продуктовый сайт',
      'AI-интеграции',
      'Презентации для инвесторов',
      'Стратегия масштабирования'
    ]
  },
  {
    id: 'smart-automation',
    title: 'Smart Business Automation',
    price: 'от 1.800.000₸',
    description: 'Автоматизация бизнес-процессов с AI',
    features: [
      'Аудит процессов',
      'Внедрение CRM',
      'Чат-боты и AI-ассистенты',
      'Автоматизация маркетинга',
      'Интеграция систем',
      'Обучение команды'
    ]
  },
  {
    id: 'custom',
    title: 'Индивидуальный пакет',
    price: 'Цена по запросу',
    description: 'Кастомное решение под ваши задачи',
    features: [
      'Персональная консультация',
      'Аудит текущих процессов',
      'Разработка индивидуального решения',
      'Гибкие сроки',
      'Персональный менеджер',
      'Приоритетная поддержка'
    ]
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'case1',
    title: 'Severstal Promo',
    client: 'Северсталь',
    description: 'Производство рекламного ролика',
    image: '/images/cases/case1prev.png',
    category: 'Видеопродакшн',
    technologies: ['Sony A7 IV', 'Figma', 'After Effects', 'Blender 3D'],
    metrics: [
      { label: 'Рост узнаваемости', value: '+170%' },
      { label: 'Новых клиентов', value: '+70%' }
    ],
    team: ['Дизайнер', 'Стратег', 'Копирайтер']
  },
  {
    id: 'case2',
    title: 'FOCUS Офтальмология',
    client: 'FOCUS Офтальмология',
    description: 'Производство серии рекламных роликов',
    image: '/images/cases/case2prev.png',
    category: 'Видеопродакшн',
    technologies: ['Brand Design', 'Wayfinding', '3D'],
    metrics: [
      { label: 'Увеличение посещаемости', value: '+150%' },
      { label: 'Положительных отзывов', value: '94%' }
    ],
    team: ['Архитектор', 'Дизайнер', 'Проект-менеджер']
  },
  {
    id: 'case3',
    title: 'DUCATI Hypergale',
    client: 'DUCATI',
    description: 'Дизайн и визуализация',
    image: '/images/cases/case31.png',
    category: 'Дизайн',
    technologies: ['React', 'GSAP', 'AI Content'],
    metrics: [
      { label: 'Рост конверсии', value: '+320%' },
      { label: 'Время на сайте', value: '+85%' }
    ],
    team: ['Web-дизайнер', 'Разработчик', 'Копирайтер']
  },
  {
    id: 'case4',
    title: 'Almaty Gazablock',
    client: 'Almaty Gazablock',
    description: 'Коммерческий запуск продукта',
    image: '/images/cases/case4.png',
    category: 'Пакет',
    technologies: ['Brand Strategy', 'Naming', 'Identity'],
    metrics: [
      { label: 'Запоминаемость названия', value: '87%' },
      { label: 'Рост упоминаний', value: '+200%' }
    ],
    team: ['Стратег', 'Дизайнер', 'Копирайтер']
  },
  {
    id: 'case5',
    title: 'Techline',
    client: 'Techline',
    description: 'Ребрендинг и фирменный стиль',
    image: '/images/cases/case53.jpg',
    category: 'Брендинг',
    technologies: ['Rebranding', 'SMM', 'Content'],
    metrics: [
      { label: 'Рост подписчиков', value: '+400%' },
      { label: 'Engagement rate', value: '12%' }
    ],
    team: ['SMM-менеджер', 'Дизайнер', 'Копирайтер']
  },
  {
    id: 'case6',
    title: 'Наши Лого',
    client: 'Bereke',
    description: 'Разработка логотипов',
    image: '/images/cases/case63.jpeg',
    category: 'Дизайн',
    technologies: ['Targeting', 'Landing', 'Analytics'],
    metrics: [
      { label: 'ROI кампании', value: '+280%' },
      { label: 'Стоимость лида', value: '-45%' }
    ],
    team: ['Таргетолог', 'Дизайнер', 'Аналитик']
  },
  
];

export const teamMembers: TeamMember[] = [
  // Creative
  {
    id: 't2',
    name: 'Никита Пирогов',
    role: 'Web-дизайнер, Founder',
    category: 'creative',
    avatar: '/images/team/team2.jpg',
    description: 'UI/UX, цифровой дизайн'
  },
  {
    id: 't1',
    name: 'Никита Числов',
    role: 'Дизайнер, Арт-директор',
    category: 'creative',
    avatar: '/images/team/team1.png',
    description: 'Брендинг и визуальная айдентика'
  },
  
  {
    id: 't3',
    name: 'Тимур Албаев',
    role: 'Видеограф',
    category: 'creative',
    avatar: '/images/team/team0.jpg',
    description: 'Видеопродакшн и монтаж'
  },
  // Marketing
  {
    id: 't4',
    name: 'Милана Мамедова',
    role: 'SMM-менеджер и контекстолог',
    category: 'marketing',
    avatar: '/images/team/team0.jpg',
    description: 'Стратегия и контент'
  },
  {
    id: 't5',
    name: 'Ли Вячеслав',
    role: 'Маркетолог',
    category: 'marketing',
    avatar: '/images/team/team0.jpg',
    description: 'Реклама и аналитика'
  },
  
  // Tech
  {
    id: 't7',
    name: 'Андрей (просто Андрей)',
    role: 'AI/ML специалист',
    category: 'tech',
    avatar: '/images/team/team0.jpg',
    description: 'Машинное обучение'
  },
  {
    id: 't8',
    name: 'Ставр Плаксин',
    role: 'Full-stack разработчик',
    category: 'tech',
    avatar: '/images/team/team0.jpg',
    description: 'Веб и мобильная разработка'
  },
  {
    id: 't9',
    name: 'Жантемир Енбек',
    role: 'Data Analyst',
    category: 'tech',
    avatar: '/images/team/team0.jpg',
    description: 'Аналитика и прогнозирование'
  },
  // Management
  {
    id: 't10',
    name: 'Ляйсян Кабаева',
    role: 'Project Manager',
    category: 'management',
    avatar: '/images/team/team0.jpg',
    description: 'Управление проектами'
  },
  {
    id: 't11',
    name: 'Нурсултан Батыркулов',
    role: 'Юрист',
    category: 'management',
    avatar: '/images/team/team0.jpg',
    description: 'Документация и защита прав'
  },
  {
    id: 't12',
    name: 'Наталья Огневая',
    role: 'Sales-менеджер',
    category: 'management',
    avatar: '/images/team/team0.jpg',
    description: 'Работа с клиентами'
  }
];

export const stats = [
  { icon: clockIcon, value: '3x', label: 'В 3 раза быстрее' },
  { icon: roiIcon, value: '+187%', label: 'ROI' },
  { icon: targetIcon, value: '91%', label: 'Точность прогнозов' },
  { icon: projectsIcon, value: '47', label: 'Проектов' }
];

export const techBadges = [
  { label: 'AI-Powered' },
  { label: 'Tech-Driven' },
  { label: 'Data Analytics' }
];

export const whyStaxPoints = [
  { icon: '🏆', title: 'Первые в Казахстане', description: 'Пионеры AI-native подхода в digital' },
  { icon: '🤖', title: 'Собственные AI-разработки', description: 'Уникальные инструменты на базе искусственного интеллекта' },
  { icon: '📈', title: 'Доказанная эффективность', description: 'Средний ROI наших клиентов +187%' },
  { icon: '⚡', title: 'В 3 раза быстрее', description: 'AI-автоматизация ускоряет процессы' }
  
];
