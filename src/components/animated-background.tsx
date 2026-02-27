import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Выбираем все наши шары
    const orbs = document.querySelectorAll('.gradient-orb');
    
    // Функция слежения за мышью
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      // Вычисляем отклонение от центра экрана в диапазоне от -0.5 до 0.5
      const xPos = (clientX / window.innerWidth - 0.5);
      const yPos = (clientY / window.innerHeight - 0.5);

      orbs.forEach((orb, index) => {
        // У каждого шара своя интенсивность движения
        // Индекс + 1 дает разную скорость: первый шар (0) — 40px, второй — 80px и т.д.
        const intensity = (index + 1) * 40; 

        gsap.to(orb, {
          x: xPos * intensity,
          y: yPos * intensity,
          duration: 1.5, // Делаем движение плавным и "тягучим"
          ease: "power2.out",
          overwrite: "auto" // Чтобы новые движения прерывали старые без лагов
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Очистка события при размонтировании компонента
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="animated-bg">
      {/* Важно: в CSS для .gradient-orb теперь лучше оставить только rotate и scale,
          а движение (translate) мы контролируем здесь.
      */}
      <div className="gradient-orb gradient-orb-1" />
      <div className="gradient-orb gradient-orb-2" />
      <div className="gradient-orb gradient-orb-3" />
    </div>
  );
}