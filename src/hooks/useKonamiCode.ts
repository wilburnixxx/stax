import { useState, useEffect } from 'react';

export function useKonamiCode(targetWord: string) {
  const [input, setInput] = useState('');
  const [isTriggered, setIsTriggered] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Игнорируем нажатия, если фокус в поле ввода (в форме, например)
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const newInput = (input + e.key.toLowerCase()).slice(-targetWord.length);
      setInput(newInput);
      
      if (newInput === targetWord) {
        setIsTriggered(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input, targetWord]);

  return { isTriggered, setIsTriggered };
}