import { Check, Clock, X } from 'lucide-react';
import type { Service } from '@/types';

interface ServiceDetailModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
  onContact: () => void;
}

// Extended service data with more details
const extendedServiceData: Record<string, {
  duration: string;
  fullDescription: string[];
  includes: string[];
  process: { step: number; title: string; description: string }[];
  deliverables: { icon: string; title: string }[];
}> = {
  'content-strategy': {
    duration: '3-5 дней',
    fullDescription: [
      'Контент-стратегия — это фундамент успешного присутствия бренда в digital. Мы анализируем вашу аудиторию, конкурентов и рыночные тренды, чтобы создать план, который будет работать.',
      'Наш подход сочетает AI-аналитику для обработки больших данных и human-экспертизу для понимания нюансов вашего бизнеса. Результат — стратегия, которая решает конкретные бизнес-задачи.'
    ],
    includes: [
      'Глубокий анализ целевой аудитории',
      'Исследование конкурентов и рынка',
      'Разработка tone of voice бренда',
      'Создание рубрикатора контента',
      'Контент-план на 3 месяца',
      'Рекомендации по форматам и площадкам',
      'AI-генерация 100+ идей для постов',
      'Консультация по внедрению'
    ],
    process: [
      { step: 1, title: 'Брифинг и погружение', description: 'Изучаем ваш бизнес, продукты, цели и ценности компании' },
      { step: 2, title: 'Анализ аудитории', description: 'AI-анализ ЦА + human-интерпретация потребностей' },
      { step: 3, title: 'Исследование конкурентов', description: 'Анализ стратегий конкурентов и поиск точек дифференциации' },
      { step: 4, title: 'Разработка стратегии', description: 'Создание tone of voice, рубрикатора, контент-плана' },
      { step: 5, title: 'Презентация и доработка', description: 'Презентуем стратегию, вносим правки под ваш фидбек' }
    ],
    deliverables: [
      { icon: '📄', title: 'Документ со стратегией (PDF)' },
      { icon: '📅', title: 'Контент-план на 3 месяца' },
      { icon: '📚', title: 'Рубрикатор с примерами' },
      { icon: '🎨', title: 'Tone of voice гайд' }
    ]
  },
  'copywriting': {
    duration: '2-4 часа',
    fullDescription: [
      'AI-enhanced копирайтинг — это когда искусственный интеллект генерирует десятки вариантов текста за минуты, а наш копирайтер выбирает лучшее и добавляет человечность, эмоции и голос бренда.',
      'Такой подход позволяет получить в 10 раз больше вариантов за время, которое обычно уходит на написание 2-3 текстов. Вы получаете качественный контент в рекордные сроки.'
    ],
    includes: [
      'Анализ целевой аудитории',
      'Изучение конкурентов',
      'AI-генерация 30-50 вариантов',
      'Ручная редактура и адаптация',
      'Добавление tone of voice',
      'Финальная вычитка и правки',
      'До 3 раундов правок'
    ],
    process: [
      { step: 1, title: 'Получение ТЗ', description: 'Собираем информацию о задаче, продукте и желаемом результате' },
      { step: 2, title: 'AI-генерация', description: 'AI создает 30-50 вариантов текста за несколько минут' },
      { step: 3, title: 'Human selection', description: 'Копирайтер выбирает лучшие варианты и дорабатывает' },
      { step: 4, title: 'Редактура', description: 'Добавляем эмоции, голос бренда, проверяем читабельность' },
      { step: 5, title: 'Финализация', description: 'Вносим ваши правки и готовим финальную версию' }
    ],
    deliverables: [
      { icon: '📝', title: 'Готовый текст (docx/PDF)' },
      { icon: '💡', title: '10+ альтернативных вариантов' },
      { icon: '📊', title: 'Анализ эффективности' }
    ]
  },
  'video-production': {
    duration: '5-7 дней',
    fullDescription: [
      'Полный цикл видеопродакшена — от идеи до готового ролика. Мы создаем видеоконтент, который цепляет внимание и доносит ваше сообщение до аудитории.',
      'Используем AI для пре-продакшена (генерация концепций, сценариев) и пост-продакшена (цветокоррекция, стабилизация, улучшение качества). Это позволяет делать больше за меньшее время.'
    ],
    includes: [
      'Разработка концепции ролика',
      'Написание сценария',
      'Съемка (до 4 часов)',
      'Монтаж и цветокоррекция',
      'AI-улучшение качества',
      'Звуковое оформление',
      'Адаптация под разные форматы',
      'До 3 раундов правок'
    ],
    process: [
      { step: 1, title: 'Брифинг', description: 'Обсуждаем задачу, целевую аудиторию, ключевое сообщение' },
      { step: 2, title: 'Креатив', description: 'AI генерирует концепции, мы выбираем лучшую и дорабатываем' },
      { step: 3, title: 'Сценарий', description: 'Пишем детальный сценарий с раскадровкой' },
      { step: 4, title: 'Продакшен', description: 'Организуем съемку с командой профессионалов' },
      { step: 5, title: 'Пост-продакшен', description: 'Монтаж, цветокоррекция, AI-улучшение, звук' }
    ],
    deliverables: [
      { icon: '🎬', title: 'Готовый ролик (4K/FullHD)' },
      { icon: '📱', title: 'Версии для всех площадок' },
      { icon: '📄', title: 'Сценарий и раскадровка' },
      { icon: '🎵', title: 'Музыкальное сопровождение' }
    ]
  },
  'branding': {
    duration: '2-3 недели',
    fullDescription: [
      'Брендинг под ключ — от нейминга до готового брендбука. Мы создаем бренды, которые запоминаются и вызывают эмоции. Наш AI-инструментарий позволяет генерировать сотни вариантов концепций за часы, а не недели.',
      'Каждый элемент айдентики продуман и имеет смысл. Вы получаете не просто красивую картинку, а работающий инструмент для бизнеса.'
    ],
    includes: [
      'Исследование рынка и конкурентов',
      'AI-генерация 500+ концепций',
      'Разработка логотипа',
      'Создание фирменного стиля',
      'Дизайн носителей',
      'Брендбук (30+ страниц)',
      'Гайдлайны по использованию',
      'Исходные файлы'
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Изучаем бизнес, аудиторию, конкурентов, тренды' },
      { step: 2, title: 'Strategy', description: 'Разрабатываем позиционирование и концепцию бренда' },
      { step: 3, title: 'AI Ideation', description: 'AI генерирует 500+ вариантов логотипов и стилей' },
      { step: 4, title: 'Design', description: 'Дизайнеры дорабатывают выбранные концепции' },
      { step: 5, title: 'Delivery', description: 'Создаем брендбук, гайдлайны, передаем файлы' }
    ],
    deliverables: [
      { icon: '🎨', title: 'Логотип (все форматы)' },
      { icon: '📘', title: 'Брендбук (PDF)' },
      { icon: '📁', title: 'Исходные файлы' },
      { icon: '🎯', title: 'Носители бренда' }
    ]
  },
  'web-design': {
    duration: '2-3 недели',
    fullDescription: [
      'Веб-дизайн, ориентированный на конверсию. Мы создаем сайты, которые не просто красиво выглядят, а решают бизнес-задачи — продают, собирают заявки, информируют.',
      'Используем data-driven подход: анализируем лучшие практики в нише, тестируем гипотезы, создаем дизайн на основе реальных данных о поведении пользователей.'
    ],
    includes: [
      'UX-исследование и CJM',
      'Прототипирование (wireframes)',
      'AI-генерация концепций дизайна',
      'UI-дизайн всех страниц',
      'Адаптивные версии (mobile/tablet)',
      'Интерактивный прототип',
      'UI-kit и дизайн-система',
      'Подготовка к разработке'
    ],
    process: [
      { step: 1, title: 'Research', description: 'Анализируем аудиторию, конкурентов, собираем референсы' },
      { step: 2, title: 'UX Design', description: 'Создаем структуру, user flows, wireframes' },
      { step: 3, title: 'Visual Concept', description: 'AI генерирует визуальные концепции, мы выбираем лучшую' },
      { step: 4, title: 'UI Design', description: 'Прорабатываем все экраны в высоком качестве' },
      { step: 5, title: 'Handoff', description: 'Создаем UI-kit, прототип, подготавливаем для разработки' }
    ],
    deliverables: [
      { icon: '🎨', title: 'UI-дизайн всех страниц' },
      { icon: '📱', title: 'Адаптивные версии' },
      { icon: '🔮', title: 'Интерактивный прототип' },
      { icon: '📐', title: 'UI-kit и компоненты' }
    ]
  },
  
  'context-seo': {
    duration: 'Ежемесячно',
    fullDescription: [
      'Комплексное продвижение: контекстная реклама + SEO. AI помогает нам анализировать огромные массивы данных, оптимизировать кампании в реальном времени и находить возможности для роста.',
      'Мы не просто настраиваем рекламу — мы постоянно оптимизируем, тестируем гипотезы и масштабируем то, что работает.'
    ],
    includes: [
      'AI-аудит текущих кампаний',
      'Настройка Яндекс.Директ',
      'Настройка Google Ads',
      'SEO-оптимизация сайта',
      'Ежеднення оптимизация',
      'A/B тестирование',
      'Детальная аналитика',
      'Еженедельные отчеты'
    ],
    process: [
      { step: 1, title: 'Audit', description: 'Анализируем текущие кампании, конкурентов, аудиторию' },
      { step: 2, title: 'Strategy', description: 'Разрабатываем стратегию продвижения и медиаплан' },
      { step: 3, title: 'Setup', description: 'Настраиваем кампании, создаем креативы, запускаем' },
      { step: 4, title: 'Optimization', description: 'AI оптимизирует ставки, аудитории, креативы' },
      { step: 5, title: 'Reporting', description: 'Анализируем результаты, масштабируем успешное' }
    ],
    deliverables: [
      { icon: '📈', title: 'Еженедельные отчеты' },
      { icon: '🎯', title: 'Оптимизированные кампании' },
      { icon: '📊', title: 'Дашборд аналитики' },
      { icon: '💡', title: 'Рекомендации по росту' }
    ]
  },
  'targeting': {
    duration: 'Ежемесячно',
    fullDescription: [
      'Таргетированная реклама в социальных сетях с AI-оптимизацией. Находим вашу идеальную аудиторию и показываем ей правильное сообщение в правильное время.',
      'Наши AI-алгоритмы анализируют поведение аудитории, предсказывают конверсии и автоматически перераспределяют бюджет в пользу лучших сегментов.'
    ],
    includes: [
      'AI-анализ аудитории',
      'Создание креативов (до 10 шт/мес)',
      'Настройка кампаний',
      'A/B тестирование',
      'Ежеднення оптимизация',
      'Ретаргетинг',
      'Look-alike аудитории',
      'Еженедельные отчеты'
    ],
    process: [
      { step: 1, title: 'Analysis', description: 'AI анализирует аудиторию и находит сегменты' },
      { step: 2, title: 'Creatives', description: 'Создаем креативы под разные сегменты аудитории' },
      { step: 3, title: 'Launch', description: 'Запускаем кампании с разными гипотезами' },
      { step: 4, title: 'Optimization', description: 'AI оптимизирует ставки и аудитории 24/7' },
      { step: 5, title: 'Scale', description: 'Масштабируем то, что работает лучше всего' }
    ],
    deliverables: [
      { icon: '🎯', title: 'Запущенные кампании' },
      { icon: '🎨', title: 'Креативы для рекламы' },
      { icon: '📊', title: 'Аналитика и отчеты' },
      { icon: '💡', title: 'Рекомендации по улучшению' }
    ]
  },
  'smm': {
    duration: 'Ежемесячно',
    fullDescription: [
      'Полное ведение социальных сетей: от стратегии до публикаций. AI помогает нам генерировать идеи, анализировать эффективность контента и находить лучшее время для публикаций.',
      'Мы создаем контент, который нравится вашей аудитории и решает бизнес-задачи — будь то продажи, узнаваемость или лояльность.'
    ],
    includes: [
      'Разработка SMM-стратегии',
      'AI-генерация идей контента',
      'Создание визуалов (15+/мес)',
      'Написание текстов',
      'Публикация и планирование',
      'Комьюнити-менеджмент',
      'Мониторинг упоминаний',
      'Ежемесячная аналитика'
    ],
    process: [
      { step: 1, title: 'Strategy', description: 'Разрабатываем контент-стратегию под ваши цели' },
      { step: 2, title: 'Ideation', description: 'AI генерирует идеи, мы выбираем лучшие' },
      { step: 3, title: 'Creation', description: 'Создаем визуалы и тексты для контента' },
      { step: 4, title: 'Publishing', description: 'Публикуем в оптимальное время, отвечаем на комментарии' },
      { step: 5, title: 'Analysis', description: 'Анализируем эффективность, корректируем стратегию' }
    ],
    deliverables: [
      { icon: '📅', title: 'Контент-план' },
      { icon: '📸', title: 'Готовые посты (15+/мес)' },
      { icon: '📊', title: 'Ежемесячный отчет' },
      { icon: '💬', title: 'Ответы на комментарии' }
    ]
  },
  'web-apps': {
    duration: '1-2 месяца',
    fullDescription: [
      'Разработка современных веб-приложений с AI-функционалом. Используем передовые технологии и лучшие практики для создания быстрых, надежных и масштабируемых решений.',
      'От идеи до запуска — полный цикл разработки с прозрачным процессом и регулярными демо.'
    ],
    includes: [
      'Проектирование архитектуры',
      'UI/UX дизайн',
      'Frontend разработка',
      'Backend разработка',
      'AI-интеграция',
      'Тестирование',
      'Деплой и настройка',
      'Документация'
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Собираем требования, проектируем архитектуру' },
      { step: 2, title: 'Design', description: 'Создаем UI/UX дизайн приложения' },
      { step: 3, title: 'Development', description: 'Разрабатываем frontend и backend' },
      { step: 4, title: 'AI Integration', description: 'Внедряем AI-функционал' },
      { step: 5, title: 'Launch', description: 'Тестируем, деплоим, передаем документацию' }
    ],
    deliverables: [
      { icon: '💻', title: 'Готовое веб-приложение' },
      { icon: '📘', title: 'Техническая документация' },
      { icon: '🤖', title: 'AI-функционал' },
      { icon: '🎓', title: 'Обучение команды' }
    ]
  },
  'mobile-apps': {
    duration: '2-3 месяца',
    fullDescription: [
      'Разработка нативных и кроссплатформенных мобильных приложений для iOS и Android. Создаем приложения, которыми приятно пользоваться и которые решают реальные задачи.',
      'Полный цикл: от прототипа до публикации в App Store и Google Play.'
    ],
    includes: [
      'Проектирование и дизайн',
      'Нативная или кроссплатформенная разработка',
      'AI-функционал',
      'Интеграция с backend',
      'Тестирование',
      'Публикация в сторах',
      'Поддержка после запуска',
      'Документация'
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Собираем требования, проектируем архитектуру' },
      { step: 2, title: 'Design', description: 'Создаем UI/UX дизайн приложения' },
      { step: 3, title: 'Development', description: 'Разрабатываем приложение' },
      { step: 4, title: 'AI Features', description: 'Внедряем AI-возможности' },
      { step: 5, title: 'Launch', description: 'Тестируем и публикуем в сторах' }
    ],
    deliverables: [
      { icon: '📱', title: 'Готовое приложение' },
      { icon: '📘', title: 'Техническая документация' },
      { icon: '🤖', title: 'AI-функционал' },
      { icon: '🎓', title: 'Обучение команды' }
    ]
  },
  'chatbots': {
    duration: '1-2 недели',
    fullDescription: [
      'Создание интеллектуальных чат-ботов для автоматизации коммуникаций с клиентами. AI-боты понимают естественный язык, отвечают на вопросы, собирают лиды и помогают в продажах.',
      'Интеграция с Telegram, WhatsApp, сайтом и вашей CRM-системой.'
    ],
    includes: [
      'Проектирование сценариев диалогов',
      'AI-обучение на данных компании',
      'Интеграция с мессенджерами',
      'Подключение к CRM',
      'Тестирование и доработка',
      'Аналитика и отчеты',
      'Поддержка и обучение'
    ],
    process: [
      { step: 1, title: 'Analysis', description: 'Анализируем процессы, проектируем сценарии' },
      { step: 2, title: 'Training', description: 'Обучаем AI на данных вашей компании' },
      { step: 3, title: 'Integration', description: 'Подключаем к мессенджерам и CRM' },
      { step: 4, title: 'Testing', description: 'Тестируем, собираем фидбек, дорабатываем' },
      { step: 5, title: 'Launch', description: 'Запускаем бота, обучаем команду' }
    ],
    deliverables: [
      { icon: '🤖', title: 'Готовый чат-бот' },
      { icon: '💬', title: 'Интеграция с мессенджерами' },
      { icon: '📊', title: 'Дашборд аналитики' },
      { icon: '📘', title: 'Инструкция по использованию' }
    ]
  },
  'automation': {
    duration: '2-4 недели',
    fullDescription: [
      'Автоматизация бизнес-процессов и интеграция систем. Убираем рутину, соединяем разрозненные инструменты в единую экосистему, настраиваем автоматические workflows.',
      'Результат — ваша команда тратит время на важное, а не на копирование данных между системами.'
    ],
    includes: [
      'Аудит текущих процессов',
      'Проектирование автоматизации',
      'Внедрение CRM',
      'Настройка workflows',
      'Интеграция сервисов',
      'Тестирование',
      'Обучение команды',
      'Документация'
    ],
    process: [
      { step: 1, title: 'Audit', description: 'Анализируем текущие процессы и точки боли' },
      { step: 2, title: 'Design', description: 'Проектируем оптимальные процессы и workflows' },
      { step: 3, title: 'Setup', description: 'Внедряем CRM, настраиваем интеграции' },
      { step: 4, title: 'Automation', description: 'Создаем автоматические workflows' },
      { step: 5, title: 'Training', description: 'Обучаем команду, передаем документацию' }
    ],
    deliverables: [
      { icon: '⚙️', title: 'Настроенная CRM' },
      { icon: '🔗', title: 'Интеграции сервисов' },
      { icon: '🤖', title: 'Автоматические workflows' },
      { icon: '📘', title: 'Документация процессов' }
    ]
  },
  'ai-analytics': {
    duration: '2-3 недели',
    fullDescription: [
      'Предиктивная аналитика и ML-модели для вашего бизнеса. AI анализирует данные, находит закономерности и делает прогнозы, помогая принимать обоснованные решения.',
      'Отчеты, которые вы получаете, — это не просто цифры, а actionable insights с конкретными рекомендациями.'
    ],
    includes: [
      'Сбор и подготовка данных',
      'Разработка ML-моделей',
      'Создание дашбордов',
      'Прогнозирование метрик',
      'Автоматические отчеты',
      'Интеграция с системами',
      'Обучение команды'
    ],
    process: [
      { step: 1, title: 'Data Collection', description: 'Собираем данные из всех источников' },
      { step: 2, title: 'Analysis', description: 'Анализируем данные, находим инсайты' },
      { step: 3, title: 'ML Modeling', description: 'Разрабатываем предиктивные модели' },
      { step: 4, title: 'Dashboards', description: 'Создаем интерактивные дашборды' },
      { step: 5, title: 'Delivery', description: 'Настраиваем автоматические отчеты' }
    ],
    deliverables: [
      { icon: '📊', title: 'Интерактивные дашборды' },
      { icon: '🤖', title: 'ML-модели' },
      { icon: '📈', title: 'Прогнозы и отчеты' },
      { icon: '💡', title: 'Рекомендации по росту' }
    ]
  }
};

export function ServiceDetailModal({ service, isOpen, onClose, onContact }: ServiceDetailModalProps) {
  if (!isOpen || !service) return null;

  const extendedData = extendedServiceData[service.id] || {
    duration: '2-4 недели',
    fullDescription: [service.description],
    includes: service.details.includes,
    process: service.details.process.map((p, i) => ({ step: i + 1, title: p.step, description: p.description })),
    deliverables: service.details.results.map(r => ({ icon: '📄', title: r }))
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-lg"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div 
        className="relative w-full max-w-[900px] max-h-[90vh] overflow-hidden rounded-[2rem]"
        style={{ 
          background: 'linear-gradient(135deg, rgba(25, 28, 38, 0.95), rgba(17, 19, 26, 0.98))',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.6)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:bg-white/10"
          style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
        >
          <X className="w-5 h-5 text-white/70" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          <div className="p-10 md:p-14">
            
            {/* HEADER */}
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {service.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-3xl font-bold text-blue-400">
                  {service.price}
                </span>
                <span className="flex items-center gap-2 text-white/50">
                  <Clock className="w-5 h-5" />
                  {extendedData.duration}
                </span>
              </div>
            </div>

            {/* MAIN DESCRIPTION */}
            <div className="mb-10 space-y-4">
              {extendedData.fullDescription.map((paragraph, idx) => (
                <p key={idx} className="text-white/70 text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* WHAT'S INCLUDED SECTION */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(16, 185, 129, 0.2)' }}>
                  <Check className="w-5 h-5 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Что входит</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {extendedData.includes.map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-3 p-4 rounded-xl"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.03)', 
                      border: '1px solid rgba(255, 255, 255, 0.08)' 
                    }}
                  >
                    <div 
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(16, 185, 129, 0.2)' }}
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <span className="text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* PROCESS SECTION */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(45, 94, 255, 0.2)' }}>
                  <span className="text-xl">⚙️</span>
                </div>
                <h2 className="text-2xl font-bold text-white">Процесс работы</h2>
              </div>
              
              <div className="space-y-4">
                {extendedData.process.map((step, idx) => (
                  <div 
                    key={idx}
                    className="flex gap-4 p-5 rounded-xl transition-all hover:bg-white/5"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.03)', 
                      border: '1px solid rgba(255, 255, 255, 0.08)' 
                    }}
                  >
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white"
                      style={{ 
                        background: 'linear-gradient(135deg, #2D5EFF, #8B5CF6)',
                        boxShadow: '0 4px 15px rgba(45, 94, 255, 0.3)'
                      }}
                    >
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                      <p className="text-white/60">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RESULTS SECTION */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(139, 92, 246, 0.2)' }}>
                  <span className="text-xl">📈</span>
                </div>
                <h2 className="text-2xl font-bold text-white">Результаты</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {extendedData.deliverables.map((deliverable, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{ 
                      background: 'rgba(45, 94, 255, 0.08)', 
                      border: '1px solid rgba(45, 94, 255, 0.2)' 
                    }}
                  >
                    <span className="text-3xl">{deliverable.icon}</span>
                    <span className="text-white/90 font-medium">{deliverable.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FOOTER CTA */}
            <button
              onClick={() => {
                onClose();
                onContact();
              }}
              className="w-full py-5 rounded-2xl font-bold text-lg text-white transition-all hover:scale-[1.02] hover:shadow-2xl"
              style={{ 
                background: 'linear-gradient(135deg, #2D5EFF, #8B5CF6)',
                boxShadow: '0 12px 40px rgba(45, 94, 255, 0.4)'
              }}
            >
              Обсудить проект
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
