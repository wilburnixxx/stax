import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Check, Users, Wrench, BarChart3 } from 'lucide-react';
import type { CaseStudy } from '@/types';

interface CaseDetailModalProps {
  caseStudy: CaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
  onContact: () => void;
}

// Extended case data with more details
const extendedCaseData: Record<string, {
  duration: string;
  fullDescription: string[];
  metrics: { label: string; value: string }[];
  technologies: string[];
  team: { role: string; icon: string }[];
  images: string[];
}> = {
  'case1': {
    duration: '2 месяца',
    fullDescription: [
      'Severstal - вертикально интегрированная горно-металлургическая компания в РФ и за рубежом. Задачей было создать современный и креативный рекламный ролик, который будет конкурировать на международном уровне.',
      'Мы провели брейншторм, анализ рынка и целевой аудитории. На основе полученных данных разработали уникальный сценарий, отражающий технологичность и надежность бренда.',
      'Результатом стал коммерческий рекламный ролик, идеально вписывающийся в tone-of-voice бренда. Запуск сопровождался комплексной рекламной кампанией.'
    ],
    metrics: [
      { label: 'Рост узнаваемости бренда', value: '+240%' },
      { label: 'Увеличение продаж', value: '+180%' },
      { label: 'Рост подписчиков в соцсетях', value: '+120%' },
      { label: 'Снижение стоимости привлечения', value: '-35%' }
    ],
    technologies: ['Figma', 'Blender 3D', 'After Effects', 'Cinema 4D', 'SONY A7 IV'],
    team: [
      { role: 'Арт Директор', icon: '🎨' },
      { role: 'Видеограф', icon: '📸' },
      { role: 'Моушн-дизайнер', icon: '🎬' },
      { role: 'Сценарист', icon: '✍️' },
      { role: 'Project Менеджер', icon: '📋' }
    ],
    images: ['/images/cases/case1-video.mp4', '/images/cases/case1.png', '/images/cases/case2.png']
  },
  'case2': {
    duration: '<1 неделя',
    fullDescription: [
      'FOCUS - офтальмологическая клиника в Алматы. Необходимо было разработать рекламный ролик в 2 форматах для экранов за минимальный бюджет (реально минимальный).',
      'Задачей было показать то, какой дискомфорт доставляет ношение очков в обычном темпе жизни. ',
      'Результат - 2 рекламных ролика в горизонтальном и вертиканом форматах, адаптированные под тех.особенности экранов в городе.'
    ],
    metrics: [
      { label: 'Увеличение посещаемости', value: '+50%' },
      { label: 'Положительных отзывов', value: '94%' },
      { label: 'Рост записей на коррекцию', value: '+44%' },
      { label: 'Узнаваемость бренда', value: '+34%' },
      { label: 'Снижение времени навигации', value: '-40%' }
    ],
    technologies: ['Premiere Pro', 'Figma', 'Fruity Loops', 'SONY A7 III'],
    team: [
      { role: 'Арт Директор', icon: '🎨' },
      { role: 'Видеограф', icon: '📸' },
      { role: 'Project Менеджер', icon: '📋' }
    ],
    images: ['/images/cases/case2.mp4', '/images/cases/case3.png', '/images/cases/case4.png']
  },
  'case3': {
    duration: '3 недели',
    fullDescription: [
      'DUCATI - в представлении не нуждается. Задача состояла в создании элегантного и футуристичного концепта электро-байка.',
      'Мы разработали минималистичный, но при этом впечатляющий дизайн с отсылками на классику бренда.',
      'Клиент получил 3D-модель и рендеры концепта, досконально выражающие видение мотоциелов будущего.'
    ],
    metrics: [
      { label: 'Рост конверсии', value: '+320%' },
      { label: 'Время на сайте', value: '+85%' },
      { label: 'Снижение отказов', value: '-42%' },
      { label: 'Рост онлайн-продаж', value: '+156%' },
      { label: 'Скорость загрузки', value: '0.8s' }
    ],
    technologies: ['AliasAutomotive', 'Blender 3D', 'Cycles', 'Adobe Photoshop'],
    team: [
      { role: 'Графический Дизайнер', icon: '🎨' },
      { role: '3D Дизайнер', icon: '💻' },
      { role: 'Project Менеджер', icon: '📋' },
    ],
    images: ['/images/cases/case32.png', '/images/cases/case33.jpg', '/images/cases/case34.jpg', '/images/cases/case35.jpg']
  },
  'case4': {
    duration: '1 месяц',
    fullDescription: [
      'Almaty Gazablock - крупнейший завод по производству автоклавного газоблока в Казахстане, открытый при поддержке Китая. Нам нужно было придумать серьезный, промышленный, узнаваемый бренд для конкурентного рынка.',
      'Провели бриф с заказчиком, представив более 10 вариантов логотипа и айдентики бренда. Разработали логотип, палитру, шрифтовую пару, tone-of-voice, лендинг, дизайн документов. Полный пакет для запуска.',
      'Результат - компания вышла на рынок УПАКОВАННОЙ, что сразу повысило доверие клиентов к бренду. Качество, надежность, доверие - основные черты Almaty Gazablock в коммерции.'
    ],
    metrics: [
      { label: 'готовность к выходу на рынок', value: 'ПОЛНАЯ' },
      { value: '100%', label: 'Визуальная айдентика'},
      { label: 'Привлечено инвестиций', value: '$700K' },
      { label: 'Изготовление 9м вывески', value: 'BONUS' }
    ],
    technologies: ['Adobe Illustrator', 'Figma', 'Adobe Premiere Pro', 'Jira', 'Miro', 'Notion', 'SONY A7 IV'],
    team: [
      { role: 'Арт Директор', icon: '🎨'},
      { role: 'Brand - стратег', icon: '🧠' },
      { role: 'Графический дизайнер', icon: '✏️' },
      { role: 'UX/UI Дизайнер', icon: '🎨' },
      { role: 'Копирайтер', icon: '✍️' },
      { role: 'Видеограф', icon: '📸' }
    ],
    images: ['/images/cases/case41.png', '/images/cases/case42.png', '/images/cases/case43.png', '/images/cases/case44.png']
  },
  'case5': {
    duration: '1 месяц',
    fullDescription: [
      'Techline занимается строительством быстровозводимых ангаров и сооружений из металлоконструкций. Задача - обновить устаревший бренд, сделать его актуальным для современного рынка, сохранив узнаваемость.',
      'Мы пересмотрели позиционирование, обновили логотип и фирменный стиль, создали новый контент-стратегию для социальных сетей с акцентом на надежность компании.',
      'Переработали tone-of-voice, визуал и показали отличные результаты роста.'
    ],
    metrics: [
      { label: 'Рост подписчиков', value: '+250%' },
      { label: 'Engagement rate', value: '12%' },
      { label: 'Рост заказов', value: '+65%' },
      { label: 'Корпоративных клиентов', value: '6' }
    ],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'NanoBanana Ai', 'Figma'],
    team: [
      { role: 'Графический Дизайнер', icon: '🎨' },
      { role: 'Content Creator', icon: '📸' },
      { role: 'Project Менеджер', icon: '✏️' },
      { role: 'Арт Директор', icon: '🎨' },
      { role: 'Brand - стратег', icon: '🧠' }
    ],
    images: ['/images/cases/case51.jpg', '/images/cases/case52.jpg', '/images/cases/case53.jpg']
  },
  'case6': {
    duration: 'вечно...',
    fullDescription: [
      'Тут собраны заказы по разработке логотипов. Не много, но со вкусом.',
    ],
    metrics: [
      { label: 'К уникльности', value: '+100%' },
      { label: 'К внешнему виду', value: '+1000' },
      { label: 'Доверия', value: '100%' }
    ],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'NanoBanana Ai', 'Figma'],
    team: [
      { role: 'Графический Дизайнер', icon: '🎨' },
      { role: 'Project Менеджер', icon: '✏️' },
      { role: 'Арт Директор', icon: '🎨' },
      { role: 'Brand - стратег', icon: '🧠' }
    ],
    images: ['/images/cases/case61.jpeg', '/images/cases/case62.jpeg', '/images/cases/case63.jpeg', '/images/cases/case64.jpeg', '/images/cases/case65.jpeg', '/images/cases/case66.jpeg', '/images/cases/case67.jpg']
  },
  'case7': {
    duration: '5 месяцев',
    fullDescription: [
      'Turan — автомобильный дилер премиум-класса. Задача — создать узнаваемый визуальный язык, отличающий дилера от конкурентов в премиум-сегменте.',
      'Разработали фотостиль съемки автомобилей, систему графических элементов, шаблоны для всех коммуникаций — от визиток до билбордов.',
      'Создали брендбук с подробными гайдлайнами, позволяющими любому подрядчику работать в едином стиле.'
    ],
    metrics: [
      { label: 'Единство визуала', value: '95%' },
      { label: 'Рост узнаваемости', value: '+170%' },
      { label: 'Увеличение трафика', value: '+120%' },
      { label: 'Рост заявок', value: '+85%' },
      { label: 'Снижение затрат на дизайн', value: '-40%' }
    ],
    technologies: ['Lightroom', 'Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Capture One'],
    team: [
      { role: 'Art Director', icon: '🎨' },
      { role: 'Photographer', icon: '📷' },
      { role: 'Graphic Designer', icon: '✏️' },
      { role: 'Retoucher', icon: '✨' },
      { role: 'Brand Manager', icon: '💼' }
    ],
    images: ['/images/cases/case7.jpg', '/images/cases/case5.jpg', '/images/cases/case8.jpg']
  },
  'case8': {
    duration: '2.5 месяца',
    fullDescription: [
      'Nur — новый бренд натуральной косметики. Запуск с нуля: от разработки концепции до первых продаж через digital-каналы.',
      'Создали бренд с фокусом на натуральность и экологичность. Разработали упаковку, сайт, контент-стратегию для Instagram и запустили рекламные кампании.',
      'Первый месяц после запуска показал отличные результаты — продажи превысили ожидания в 3 раза, бренд быстро набрал лояльную аудиторию.'
    ],
    metrics: [
      { label: 'Продаж за 1-й месяц', value: '+500%' },
      { label: 'Охват кампании', value: '2M+' },
      { label: 'Подписчиков за месяц', value: '50K+' },
      { label: 'Конверсия сайта', value: '6.8%' },
      { label: 'ROI рекламы', value: '+340%' }
    ],
    technologies: ['Figma', 'Shopify', 'Instagram Ads', 'TikTok Ads', 'Klaviyo', 'Canva'],
    team: [
      { role: 'Product Manager', icon: '📦' },
      { role: 'Brand Designer', icon: '✏️' },
      { role: 'E-commerce Specialist', icon: '🛒' },
      { role: 'SMM Manager', icon: '📱' },
      { role: 'Copywriter', icon: '✍️' }
    ],
    images: ['/images/cases/case8.jpg', '/images/cases/case1.jpg', '/images/cases/case3.jpg']
  }
};

export function CaseDetailModal({ caseStudy, isOpen, onClose, onContact }: CaseDetailModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen || !caseStudy) return null;

  const extendedData = extendedCaseData[caseStudy.id] || {
    duration: '3 месяца',
    fullDescription: [caseStudy.description],
    metrics: caseStudy.metrics,
    technologies: caseStudy.technologies,
    team: caseStudy.team.map(t => ({ role: t, icon: '👤' })),
    images: [caseStudy.image]
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % extendedData.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + extendedData.images.length) % extendedData.images.length);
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
            
            {/* HEADER BLOCK */}
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {caseStudy.title}
              </h1>
              <div className="flex flex-wrap gap-3">
                <span 
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{ background: 'linear-gradient(135deg, #8B5CF6, #A78BFA)', color: 'white' }}
                >
                  {caseStudy.category}
                </span>
                <span 
                  className="px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2"
                  style={{ background: 'rgba(45, 94, 255, 0.2)', color: '#60A5FA', border: '1px solid rgba(45, 94, 255, 0.3)' }}
                >
                  ⏱️ {extendedData.duration}
                </span>
              </div>
            </div>

            {/* HERO IMAGE CAROUSEL */}
<div className="relative mb-10 rounded-2xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
  {/* Проверка: если файл заканчивается на .mp4, рендерим видео, иначе — картинку */}
  {extendedData.images[currentImageIndex].toLowerCase().endsWith('.mp4') ? (
    <video
      key={extendedData.images[currentImageIndex]} // key нужен, чтобы видео перезагружалось при смене слайда
      src={extendedData.images[currentImageIndex]}
      autoPlay
      loop
      muted
      playsInline
      controls // Добавим контроллеры, чтобы в модалке можно было поставить на паузу
      className="w-full h-full object-cover"
    />
  ) : (
    <img
      src={extendedData.images[currentImageIndex]}
      alt={caseStudy.title}
      className="w-full h-full object-cover transition-transform duration-500"
    />
  )}
  
  {/* Navigation Arrows */}
  {extendedData.images.length > 1 && (
    <>
      <button
        onClick={prevImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 z-10"
        style={{ background: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(8px)' }}
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 z-10"
        style={{ background: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(8px)' }}
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>
      
      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {extendedData.images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentImageIndex(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              idx === currentImageIndex 
                ? 'bg-white w-8' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </>
  )}
</div>

            {/* MAIN DESCRIPTION */}
            <div className="mb-10 space-y-4">
              {extendedData.fullDescription.map((paragraph, idx) => (
                <p key={idx} className="text-white/70 text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* RESULTS SECTION */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="w-6 h-6 text-emerald-400" />
                <h2 className="text-2xl font-bold text-white">Результаты</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Column - Metrics Cards */}
                <div className="space-y-3">
                  {extendedData.metrics.map((metric, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-4 p-4 rounded-xl"
                      style={{ 
                        background: 'rgba(16, 185, 129, 0.1)', 
                        border: '1px solid rgba(16, 185, 129, 0.2)' 
                      }}
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(16, 185, 129, 0.2)' }}
                      >
                        <Check className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <span className="text-emerald-400 font-bold text-lg">{metric.value}</span>
                        <p className="text-white/60 text-sm">{metric.label}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right Column - Technologies & Team */}
                <div className="space-y-6">
                  {/* Technologies */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Wrench className="w-5 h-5 text-blue-400" />
                      <h3 className="text-lg font-semibold text-white">Технологии</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {extendedData.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 rounded-lg text-sm"
                          style={{ 
                            background: 'rgba(45, 94, 255, 0.15)', 
                            color: '#93C5FD',
                            border: '1px solid rgba(45, 94, 255, 0.25)' 
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Team */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Users className="w-5 h-5 text-purple-400" />
                      <h3 className="text-lg font-semibold text-white">Команда проекта</h3>
                    </div>
                    <div className="space-y-2">
                      {extendedData.team.map((member, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center gap-3 p-2 rounded-lg"
                          style={{ background: 'rgba(255, 255, 255, 0.03)' }}
                        >
                          <span className="text-xl">{member.icon}</span>
                          <span className="text-white/70">{member.role}</span>
                        </div>
                      ))}
                    </div>
                  </div>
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
              Хочу так же
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
