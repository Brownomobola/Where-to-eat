import React, { useState } from 'react';
import confetti from 'canvas-confetti';

const slices = [
  { id: 1, text: "Jaja", bg: "#8b5cf6", textCol: "#FFFFFF" },
  { id: 2, text: "New Hall\nAmala", bg: "#ec4899", textCol: "#FFFFFF" },
  { id: 3, text: "Korede\nSpaghetti", bg: "#3b82f6", textCol: "#FFFFFF" },
  { id: 4, text: "Faculty\nof Arts", bg: "#10b981", textCol: "#FFFFFF" },
  { id: 5, text: "Cook\nIndomie", bg: "#f59e0b", textCol: "#FFFFFF" }
];

export default function App() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<{ id: number; text: string; bg: string; textCol: string } | null>(null);

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWinner(null);

    const targetIndex = Math.floor(Math.random() * slices.length);
    const sliceAngle = 360 / slices.length;
    const targetAngle = 360 - (targetIndex * sliceAngle);
    
    // Slight offset to not always land on the exact center of a slice
    const maxOffset = sliceAngle * 0.4;
    const randomOffset = (Math.random() * maxOffset * 2) - maxOffset;

    const spins = 8;
    const baseRotation = Math.ceil(rotation / 360) * 360;
    const newRotation = baseRotation + (spins * 360) + targetAngle + randomOffset;

    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setWinner(slices[targetIndex]);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93'],
        zIndex: 100
      });
    }, 5000);
  };

  const gradient = `conic-gradient(from -36deg, ${slices.map((slice, i) =>
    `${slice.bg} ${i * 72}deg ${(i + 1) * 72}deg`
  ).join(', ')})`;

  return (
    <div className="min-h-screen bg-zinc-900 text-slate-100 flex flex-col items-center justify-center font-sans overflow-hidden p-6 relative">
      <div className="fixed inset-0 z-[-1] bg-[#0f172a]" style={{ background: 'radial-gradient(circle at 10% 20%, rgba(139,92,246,0.4) 0%, transparent 50%), radial-gradient(circle at 90% 80%, rgba(236,72,153,0.4) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(59,130,246,0.3) 0%, transparent 50%)', backgroundColor: '#0f172a' }}></div>
      
      <div className="w-full max-w-[900px] min-h-[650px] bg-white/5 backdrop-blur-[24px] border border-white/15 rounded-[32px] grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] z-10 relative overflow-hidden">
        
        {/* Wheel Section */}
        <div className="relative flex items-center justify-center p-8 lg:p-0">
          {/* Pointer Triangle */}
          <div className="absolute top-2 lg:top-8 z-30 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.5)]">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#ffffff" stroke="transparent" className="transform rotate-180">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 22h20L12 2z" />
            </svg>
          </div>

          {/* Wheel container with border and shadow */}
          <div className="rounded-full shadow-[0_0_0_4px_rgba(255,255,255,0.05),_0_0_30px_rgba(139,92,246,0.2)] border-8 border-white/10 relative z-20">
            <div
              className="w-[280px] h-[280px] md:w-[350px] md:h-[350px] rounded-full relative overflow-hidden transition-transform ease-[cubic-bezier(0.1,0,0.1,1)]"
              style={{
                transform: `rotate(${rotation}deg)`,
                background: gradient,
                transitionDuration: '4000ms'
              }}
            >
              {slices.map((slice, i) => (
                <div
                  key={slice.id}
                  className="absolute top-1/2 left-1/2 origin-left w-1/2 text-right px-4 pr-10 md:pr-14 flex items-center justify-end font-bold text-sm md:text-base leading-tight whitespace-pre-line select-none"
                  style={{
                    transform: `translate(0, -50%) rotate(${i * 72 - 90}deg)`,
                    color: slice.textCol
                  }}
                >
                  <span className="drop-shadow-sm">{slice.text}</span>
                </div>
              ))}
              
              {/* Center Hub */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 bg-white rounded-full shadow-[inset_0_0_10px_rgba(0,0,0,0.2)] z-10"></div>
            </div>
          </div>
        </div>

        {/* Control Section */}
        <div className="p-8 lg:p-12 flex flex-col justify-center text-white">
          <p className="text-[#8b5cf6] font-bold tracking-[3px] text-xs uppercase mb-3">Campus Hub</p>
          <h1 className="text-[40px] lg:text-[48px] font-black leading-none mb-6">
            UNILAG<br/>LUNCH<br/>PICKER
          </h1>
          <p className="text-white/60 mb-8 leading-[1.6]">
            Can't decide where to eat today? Let the wheel take control of your hunger. High stakes, delicious rewards.
          </p>
          
          <button
            onClick={spinWheel}
            disabled={isSpinning}
            className="w-max bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] border-none py-[18px] px-10 rounded-2xl text-[20px] lg:text-[22px] font-bold text-white uppercase tracking-[2px] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(139,92,246,0.3)] active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSpinning ? 'SPINNING...' : 'Spin the Wheel'}
          </button>
        </div>
      </div>

      {/* Winner Modal */}
      {winner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white/[0.95] rounded-[24px] px-[60px] py-[40px] max-w-sm w-full mx-auto text-center shadow-2xl animate-in zoom-in-95 duration-300 text-[#1e293b]">
            <div className="text-[14px] uppercase tracking-[2px] text-[#64748b] mb-[8px]">
              The verdict is in
            </div>
            <div className="text-[36px] font-extrabold text-[#1e293b] mb-[24px]">
              {winner.text.replace(/\n/g, ' ')}
            </div>
            <p className="text-[#64748b] mb-[24px]">
              Enjoy your meal! Better get there before the queue starts.
            </p>
            <button
              onClick={() => setWinner(null)}
              className="bg-[#1e293b] text-white border-none py-[12px] px-[24px] rounded-[8px] font-semibold cursor-pointer w-full hover:bg-[#334155] transition-colors"
            >
              Spin Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
