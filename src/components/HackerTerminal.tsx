import { useState, useEffect } from 'react';
import { X, Terminal as TerminalIcon } from 'lucide-react';

export function HackerTerminal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [logs, setLogs] = useState<string[]>([]);
  
  const terminalLines = [
    "root@stax:~$ access_granted --bypass-firewall",
    "Initializing STAX neural interface...",
    "Decrypting agency proprietary assets...",
    "Scanning for high-conversion patterns...",
    "Loading design system v2.0.4...",
    "Connection established. Encryption: AES-256",
    "------------------------------------------",
    "SYSTEM: Welcome, Agent. You've accessed the hidden core.",
    "STATUS: All systems operational.",
    "COMMAND: Type 'exit' or click X to return to reality."
  ];

  useEffect(() => {
    if (isOpen) {
      setLogs([]);
      let i = 0;
      const interval = setInterval(() => {
        if (i < terminalLines.length) {
          setLogs(prev => [...prev, terminalLines[i]]);
          i++;
        } else {
          clearInterval(interval);
        }
      }, 150); // Скорость печати строк
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-3xl h-[60vh] border border-[#4d7aff]/50 shadow-[0_0_50px_rgba(77,122,255,0.2)] bg-black flex flex-col rounded-lg overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-3 bg-[#4d7aff]/10 border-b border-[#4d7aff]/30">
          <div className="flex items-center gap-2 text-[#4d7aff]">
            <TerminalIcon size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">STAX_CORE_CONSOLE</span>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        
        {/* Output */}
        <div className="p-6 overflow-y-auto flex-1 text-blue-400">
          {logs.map((log, i) => (
            <div key={i} className="mb-1.5 flex gap-3">
              <span className="opacity-30 text-xs">[{new Date().toLocaleTimeString()}]</span>
              <span className="leading-relaxed tracking-tight">{log}</span>
            </div>
          ))}
          <div className="w-2 h-5 bg-[#4d7aff] animate-pulse inline-block ml-2" />
        </div>
      </div>
    </div>
  );
}