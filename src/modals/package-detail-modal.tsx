import { Check, X, Clock, Sparkles, Zap, Target, Rocket } from 'lucide-react';
import type { Package } from '@/types';

interface PackageDetailModalProps {
  package: Package | null;
  isOpen: boolean;
  onClose: () => void;
  onContact: () => void;
}

// Extended package data with more details
const extendedPackageData: Record<string, {
  duration: string;
  fullDescription: string[];
  features: string[];
  benefits: string[];
  idealFor: string[];
  icon: string;
}> = {
  'commercial-launch': {
    duration: '1-2 месяца',
    fullDescription: [
      'Комплексное решение для запуска нового продукта на рынок. Мы берем на себя все аспекты digital-запуска: от создания бренда до первых продаж.',
      'Этот пакет идеально подходит для стартапов и компаний, выводящих новый продукт. Вы получаете готовый к работе digital-фундамент и стратегию масштабирования.'
    ],
    features: [
      'Разработка бренда и логотипа',
      'Создание фирменного стиля',
      'Дизайн и разработка landing page',
      'Контент-стратегия на 3 месяца',
      'Настройка рекламных кампаний',
      'SMM-продвижение (3 месяца)',
      'AI-аналитика и отчетность',
      'Поддержка после запуска'
    ],
    benefits: [
      'Быстрый выход на рынок',
      'Единый стиль всех коммуникаций',
      'Готовая система привлечения клиентов',
      'Прозрачная аналитика результатов'
    ],
    idealFor: [
      'Стартапы на ранней стадии',
      'Новые продуктовые линейки',
      'Компании, выходящие на новый рынок'
    ],
    icon: '🚀'
  },
  'full-stack': {
    duration: 'Ежемесячно',
    fullDescription: [
      'Полное digital-сопровождение вашего бизнеса. Мы становимся вашим outsourced marketing department, беря на себя все задачи по присутствию в digital.',
      'Регулярная работа над всеми направлениями: от сайта до социальных сетей, от рекламы до аналитики. Предсказуемый бюджет и измеримые результаты.'
    ],
    features: [
      'Веб-дизайн и разработка',
      'Ежемесячное SMM-ведение (20+ постов)',
      'Контекстная реклама (Яндекс + Google)',
      'SEO-оптимизация и продвижение',
      'Контент-маркетинг',
      'Email-маркетинг',
      'Ежемесячная аналитика',
      'Персональный менеджер'
    ],
    benefits: [
      'Предсказуемый marketing budget',
      'Комплексный подход ко всем каналам',
      'Постоянное улучшение метрик',
      'Экономия на in-house команде'
    ],
    idealFor: [
      'Малый и средний бизнес',
      'Компании без собственного маркетинга',
      'Те, кто хочет предсказуемых результатов'
    ],
    icon: '⚡'
  },
  'tech-startup': {
    duration: '2-3 месяца',
    fullDescription: [
      'Полный цикл запуска технологического стартапа. От MVP до презентации инвесторам — мы создаем все необходимое для успешного старта.',
      'Пакет включает разработку продукта, создание бренда, подготовку инвестиционных материалов и стратегию масштабирования.'
    ],
    features: [
      'Разработка MVP',
      'UI/UX дизайн продукта',
      'Frontend и backend разработка',
      'AI-интеграции',
      'Брендинг стартапа',
      'Продуктовый сайт',
      'Pitch deck для инвесторов',
      'Стратегия масштабирования'
    ],
    benefits: [
      'Готовый продукт за 2-3 месяца',
      'Профессиональные материалы для инвесторов',
      'Современный tech stack',
      'Масштабируемая архитектура'
    ],
    idealFor: [
      'Технологические стартапы',
      'Основатели, ищущие инвестиции',
      'Команды с идеей, но без продукта'
    ],
    icon: '💡'
  },
  'smart-automation': {
    duration: '1-2 месяца',
    fullDescription: [
      'Автоматизация бизнес-процессов с использованием AI. Мы анализируем ваши процессы, находим точки для автоматизации и внедряем решения.',
      'Результат — ваша команда тратит время на важное, а рутинные задачи выполняются автоматически. Интеграция CRM, чат-боты, автоматические workflows.'
    ],
    features: [
      'Аудит текущих бизнес-процессов',
      'Внедрение CRM-системы',
      'Разработка чат-ботов',
      'AI-ассистенты для команды',
      'Автоматизация маркетинга',
      'Интеграция всех сервисов',
      'Настройка workflows',
      'Обучение команды'
    ],
    benefits: [
      'Экономия 20+ часов в неделю',
      'Снижение ошибок на 90%',
      'Увеличение скорости работы',
      'Прозрачность всех процессов'
    ],
    idealFor: [
      'Компании с рутинными процессами',
      'Бизнесы с разрозненными системами',
      'Те, кто хочет масштабироваться'
    ],
    icon: '🤖'
  },
  'custom': {
    duration: 'По договоренности',
    fullDescription: [
      'Не нашли подходящий пакет? Мы создадим индивидуальное решение под ваши конкретные задачи и бюджет.',
      'Проведем бесплатную консультацию, проанализируем ваши потребности и предложим оптимальное решение с прозрачной сметой.'
    ],
    features: [
      'Бесплатная консультация',
      'Глубокий аудит потребностей',
      'Индивидуальное предложение',
      'Гибкие сроки реализации',
      'Персональный менеджер проекта',
      'Приоритетная поддержка',
      'Масштабируемое решение',
      'Прозрачное ценообразование'
    ],
    benefits: [
      'Решение под ваши задачи',
      'Гибкость в сроках и бюджете',
      'Персональный подход',
      'Возможность масштабирования'
    ],
    idealFor: [
      'Нестандартные проекты',
      'Крупные компании',
      'Те, кто ценит гибкость'
    ],
    icon: '✨'
  }
};

export function PackageDetailModal({ package: pkg, isOpen, onClose, onContact }: PackageDetailModalProps) {
  if (!isOpen || !pkg) return null;

  const extendedData = extendedPackageData[pkg.id] || {
    duration: 'По договоренности',
    fullDescription: [pkg.description],
    features: pkg.features,
    benefits: ['Индивидуальный подход', 'Прозрачное ценообразование'],
    idealFor: ['Любой бизнес'],
    icon: '📦'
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
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">{extendedData.icon}</span>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {pkg.title}
                  </h1>
                  <div className="flex items-center gap-4">
                    <span className="text-3xl font-bold text-blue-400">
                      {pkg.price}
                    </span>
                    <span className="flex items-center gap-2 text-white/50">
                      <Clock className="w-5 h-5" />
                      {extendedData.duration}
                    </span>
                  </div>
                </div>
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

            {/* FEATURES SECTION */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(16, 185, 129, 0.2)' }}>
                  <Check className="w-5 h-5 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Что входит в пакет</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {extendedData.features.map((feature, idx) => (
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
                    <span className="text-white/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* BENEFITS & IDEAL FOR */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {/* Benefits */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(45, 94, 255, 0.2)' }}>
                    <Sparkles className="w-5 h-5 text-blue-400" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Преимущества</h2>
                </div>
                
                <div className="space-y-2">
                  {extendedData.benefits.map((benefit, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-lg"
                      style={{ background: 'rgba(45, 94, 255, 0.08)' }}
                    >
                      <Zap className="w-4 h-4 text-blue-400 flex-shrink-0" />
                      <span className="text-white/80 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal For */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(139, 92, 246, 0.2)' }}>
                    <Target className="w-5 h-5 text-purple-400" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Идеально для</h2>
                </div>
                
                <div className="space-y-2">
                  {extendedData.idealFor.map((item, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-lg"
                      style={{ background: 'rgba(139, 92, 246, 0.08)' }}
                    >
                      <Rocket className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span className="text-white/80 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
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
