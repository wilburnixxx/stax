import { useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const phrases = {
  default: ["Давай по делу", "SIX SEEEEEVEN", "А мы работаем...", "База кормит", "Че каво?"],
  button: ["Жми, не бойся", "Нажимай уже", "Это платная кнопка (шутка)", "Опа, конверсия!"],
  input: ["Только не ''Данил Колбасенко''", "Пиши красиво", "А я знаю что ты напишешь"],
  image: ["Нравится?", "Это картинка", "Глаза не сломай", "Давай зарабатывать уже..."]
};

export function SarcasticCursor() {
  const [text, setText] = useState("");
  const [type, setType] = useState<keyof typeof phrases>("default");

  // Координаты мыши
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Плавное следование за курсором
  const springConfig = { damping: 20, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX + 15); // Смещение вправо
      mouseY.set(e.clientY + 15); // Смещение вниз

      // Проверяем, на что навели
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.closest('button')) {
        setType("button");
      } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        setType("input");
      } else if (target.tagName === 'IMG') {
        setType("image");
      } else {
        setType("default");
      }
    };

    // Рандомная смена фразы раз в 3 секунды
    const interval = setInterval(() => {
      const currentPhrases = phrases[type];
      const randomPhrase = currentPhrases[Math.floor(Math.random() * currentPhrases.length)];
      setText(randomPhrase);
    }, 3000);

    window.addEventListener('mousemove', moveMouse);
    return () => {
      window.removeEventListener('mousemove', moveMouse);
      clearInterval(interval);
    };
  }, [type]);

  return (
    <motion.div
      style={{ x, y }}
      className="fixed top-0 left-0 z-[9999] pointer-events-none select-none hidden md:block"
    >
      <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full shadow-2xl">
        <p className="text-[10px] text-white font-medium whitespace-nowrap tracking-tight italic">
          {text || "Че каво?"}
        </p>
      </div>
      {/* Маленький хвостик облачка */}
      <div className="w-2 h-2 bg-white/10 border-l border-t border-white/20 rotate-[-45deg] -translate-y-[5px] translate-x-[10px]" />
    </motion.div>
  );
}