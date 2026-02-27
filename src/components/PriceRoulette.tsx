import { useState } from 'react'; // Убрали useEffect
import { motion, useAnimationControls } from 'framer-motion';

const priceOptions = [
  "DDR5 2x32Gb 5600Mhz",
  "Как почка",
  "За респект",
  "Дорого. Мега-дорого.",
  "По настроению менеджера",
  "Одна пицца",
  "Договоримся",
];

const reelOptions = [...priceOptions, ...priceOptions, ...priceOptions, ...priceOptions];

export function PriceRoulette({ isOpen, onClose }: { isOpen: boolean, onClose: () => void, onFinal: () => void }) {
  const [isSpinning, setIsSpinning] = useState(false);
  // Убрали стейт finalResult, так как результат мы видим прямо на ленте
  const controls = useAnimationControls();

  const spin = async () => {
    if (isSpinning) return;
    setIsSpinning(true);

    const randomIndex = Math.floor(Math.random() * priceOptions.length);
    
    const itemHeight = 80; 
    const targetY = (reelOptions.length - priceOptions.length + randomIndex) * itemHeight;

    await controls.set({ y: 0 });

    await controls.start({
      y: -targetY,
      transition: {
        duration: 3, 
        ease: [0.45, 0.05, 0.55, 0.95], 
      }
    });

    setIsSpinning(false);


  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#0a0a0a] border border-white/10 p-10 rounded-[40px] max-w-sm w-full text-center relative overflow-hidden shadow-2xl"
      >
        <h3 className="text-cyan/40 text-[15px] uppercase tracking-[0.3em] mb-8 font-black">
          Stax Price Slot Machine
        </h3>
        <h3 className="text-white/40 text-[10px] uppercase tracking-[0.3em] mb-8 font-black">
          Определи цену сам...
        </h3>

        <div className="relative h-20 bg-white/5 rounded-2xl border border-white/10 overflow-hidden mb-8 shadow-inner">
          <div className="absolute inset-0 z-20 pointer-events-none shadow-[inset_0_20px_20px_#0a0a0a,inset_0_-20px_20px_#0a0a0a]" />
          
          <motion.div
            animate={controls}
            className="flex flex-col items-center"
            style={{ filter: isSpinning ? 'blur(2px)' : 'blur(0px)' }}
          >
            {reelOptions.map((opt, i) => (
              <div key={i} className="h-20 flex items-center justify-center shrink-0">
                <span className="text-xl font-bold text-white tracking-tighter uppercase px-4 text-center">
                  {opt}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <button
          onClick={spin}
          disabled={isSpinning}
          className="relative w-full group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#4d7aff] to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative px-7 py-4 bg-black rounded-2xl border border-white/10 text-white font-bold uppercase tracking-widest leading-none flex items-center justify-center">
            {isSpinning ? 'Крутим...' : 'Испытать удачу'}
          </div>
        </button>

        <button 
          onClick={onClose} 
          disabled={isSpinning}
          className="mt-6 text-cyan/20 text-[10px] mb-8 uppercase hover:text-white transition-colors tracking-widest"
        >
          Закрыть от греха подальше
        </button>
        <h3 className="text-white/40 text-[5px] uppercase tracking-[0.3em] mb-15 font-black">
          *не является публичной офертой
        </h3>
      </motion.div>
    </div>
  );
}