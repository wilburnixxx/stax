import { useState } from 'react';
import { X, Loader2 } from 'lucide-react'; // Добавил лоадер для красоты
import type { ContactFormData } from '@/types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    description: '',
    budget: ''
  });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isSending, setIsSending] = useState(false); // Состояние загрузки
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  // Данные для телеграма
  const TG_TOKEN = "8481474914:AAH-7ZqTqVp5lZyG4WSy09Y0YtIkDQfaqn8";
  const TG_CHAT_ID = "707682330";

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Введите имя';
    if (!formData.phone.trim()) newErrors.phone = 'Введите телефон';
    if (!formData.email.trim()) {
      newErrors.email = 'Введите email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Неверный формат email';
    }
    if (!formData.description.trim()) newErrors.description = 'Опишите ваш проект';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSending(true);

    // Формируем текст сообщения
    const message = `
🚀 **НОВАЯ ЗАЯВКА STAX**
──────────────────
👤 **Имя:** ${formData.name}
📞 **Тел:** ${formData.phone}
📧 **Email:** ${formData.email}
💰 **Бюджет:** ${formData.budget || 'Не указан'}
📝 **Проект:** ${formData.description}
    `.trim();

    try {
      const response = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TG_CHAT_ID,
          text: message,
          parse_mode: 'Markdown'
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          onClose();
          setSubmitted(false);
          setFormData({ name: '', phone: '', email: '', description: '', budget: '' });
        }, 3000);
      } else {
        alert("Ошибка при отправке. Попробуйте еще раз.");
      }
    } catch (error) {
      alert("Сервер недоступен. Проверьте соединение.");
    } finally {
      setIsSending(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={e => e.stopPropagation()}
        style={{ background: 'rgba(11, 12, 16, 0.98)', border: '1px solid rgba(67, 111, 255, 0.2)' }}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Обсудить проект</h2>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {submitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">✅</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Заявка принята!</h3>
              <p className="text-gray-400">Мы свяжемся с вами в ближайшее время.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Поле Имя */}
              <div>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSending}
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10'} text-white focus:outline-none focus:border-[var(--stax-accent)] transition-all`}
                  placeholder="Ваше имя"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Поле Телефон */}
              <div>
                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isSending}
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.phone ? 'border-red-500' : 'border-white/10'} text-white focus:outline-none focus:border-[var(--stax-accent)] transition-all`}
                  placeholder="Телефон / Telegram"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Поле Email */}
              <div>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSending}
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} text-white focus:outline-none focus:border-[var(--stax-accent)] transition-all`}
                  placeholder="Email"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Поле Описание */}
              <div>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  disabled={isSending}
                  rows={3}
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.description ? 'border-red-500' : 'border-white/10'} text-white focus:outline-none focus:border-[var(--stax-accent)] transition-all resize-none`}
                  placeholder="Коротко о проекте"
                />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>

              {/* Поле Бюджет */}
              <input
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                disabled={isSending}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[var(--stax-accent)] transition-all"
                placeholder="Примерный бюджет (₸)"
              />

              <button
                type="submit"
                disabled={isSending}
                className="btn-primary w-full mt-2 flex items-center justify-center gap-2"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  'Отправить заявку'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}