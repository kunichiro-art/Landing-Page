
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Camera, Layers, AlertCircle, CheckCircle, Sparkles, Filter } from 'lucide-react';

// --- PIXEL MATRIX DIAGRAM (VFX THEME) ---
export const PixelMatrixDiagram: React.FC = () => {
  const [activePixels, setActivePixels] = useState<number[]>([]);
  
  const togglePixel = (id: number) => {
    setActivePixels(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
  };

  return (
    <motion.div 
      className="flex flex-col items-center p-6 md:p-10 rounded-3xl shadow-2xl bg-white/5 border border-white/10 backdrop-blur-xl my-8 overflow-hidden relative w-full max-w-lg"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Layers size={80} className="text-nobel-gold" />
      </div>
      
      <h3 className="font-serif text-2xl md:text-3xl mb-2 text-white italic text-center">Tương tác: VFX Compositing</h3>
      <p className="text-xs md:text-sm text-stone-500 mb-8 text-center max-w-md font-light">
        Kích hoạt các lớp để mô phỏng tính toán render thời gian thực.
      </p>
      
      <div className="relative w-full max-w-[280px] md:max-w-[320px] aspect-square bg-black/40 rounded-2xl border border-white/5 p-4 md:p-6 grid grid-cols-5 gap-3 md:gap-4">
         {/* Background Grid Lines */}
         <div className="absolute inset-0 pointer-events-none opacity-5">
            <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
         </div>

         {/* Matrix Nodes */}
         {Array.from({ length: 25 }).map((_, i) => (
             <motion.button
                key={`pixel-${i}`}
                onClick={() => togglePixel(i)}
                whileHover={{ scale: 1.15, zIndex: 30 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                    backgroundColor: activePixels.includes(i) ? '#C5A059' : 'rgba(255,255,255,0.03)',
                    borderColor: activePixels.includes(i) ? '#C5A059' : 'rgba(255,255,255,0.1)',
                    boxShadow: activePixels.includes(i) ? '0px 0px 15px rgba(197, 160, 89, 0.4)' : 'none'
                }}
                className={`w-full aspect-square rounded-md border flex items-center justify-center transition-colors focus:outline-none`}
                aria-label={`Toggle pixel ${i}`}
             >
                {activePixels.includes(i) && <Sparkles size={10} className="text-black" />}
             </motion.button>
         ))}

         {/* Connective Overlay */}
         <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            {activePixels.length > 1 && activePixels.map((p, idx) => {
                if (idx === 0) return null;
                const prev = activePixels[idx-1];
                const x1 = (prev % 5) * 20 + 10 + '%';
                const y1 = Math.floor(prev / 5) * 20 + 10 + '%';
                const x2 = (p % 5) * 20 + 10 + '%';
                const y2 = Math.floor(p / 5) * 20 + 10 + '%';
                return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C5A059" strokeWidth="1" />;
            })}
         </svg>
      </div>

      <div className="mt-8 flex items-center gap-4 md:gap-6 text-[8px] md:text-[9px] font-bold tracking-widest text-stone-500 uppercase">
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-nobel-gold"></div> Đã Render</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-white/10"></div> Chờ Xử Lý</div>
      </div>
    </motion.div>
  );
};

// --- CREATIVE PIPELINE (TRANSFORMER THEME) ---
export const CreativePipelineDiagram: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setStep(s => (s + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const variants = {
    inactive: { opacity: 0.3, scale: 1, filter: 'grayscale(100%)' },
    active: { opacity: 1, scale: 1.05, filter: 'grayscale(0%)', boxShadow: '0 0 30px rgba(197, 160, 89, 0.2)' }
  };

  return (
    <div className="flex flex-col items-center p-6 md:p-10 bg-white/5 border border-white/10 rounded-3xl my-8 relative overflow-hidden w-full max-w-lg">
      <h3 className="font-serif text-2xl md:text-3xl mb-2 text-white italic text-center">Quy Trình: Từ Thô Đến Điện Ảnh</h3>
      <p className="text-xs md:text-sm text-stone-500 mb-10 text-center max-w-sm font-light">
        Quá trình tinh lọc liên tục đảm bảo chất lượng hình ảnh tối thượng.
      </p>

      <div className="relative w-full h-48 md:h-64 bg-black/60 rounded-2xl shadow-2xl overflow-hidden mb-8 border border-white/5 flex items-center justify-around px-2 md:px-4">
        
        {/* Stages */}
        <div className="flex flex-col items-center gap-3 md:gap-4 z-10">
            <motion.div 
                animate={step === 0 ? "active" : "inactive"}
                variants={variants}
                className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-nobel-onyx border-2 border-nobel-gold/20 flex items-center justify-center"
            >
                 <Camera size={20} className="text-nobel-gold" />
            </motion.div>
            <span className="text-[7px] md:text-[8px] uppercase font-bold tracking-widest text-stone-500 text-center">Ghi Hình</span>
        </div>

        <motion.div animate={{ opacity: step === 1 ? 1 : 0.2 }} className="text-white/20 text-xs md:text-base">▶</motion.div>

        <div className="flex flex-col items-center gap-3 md:gap-4 z-10">
             <motion.div 
                animate={step === 1 || step === 2 ? "active" : "inactive"}
                variants={variants}
                className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-nobel-onyx border-2 border-nobel-gold/20 flex items-center justify-center relative"
             >
                <Filter size={24} className="text-nobel-gold" />
                {(step === 1 || step === 2) && (
                    <motion.div 
                        initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-2 border-dashed border-nobel-gold/40 rounded-full scale-110"
                    />
                )}
             </motion.div>
             <span className="text-[7px] md:text-[8px] uppercase font-bold tracking-widest text-stone-500 text-center">Hậu Kỳ</span>
        </div>

        <motion.div animate={{ opacity: step === 3 ? 1 : 0.2 }} className="text-white/20 text-xs md:text-base">▶</motion.div>

        <div className="flex flex-col items-center gap-3 md:gap-4 z-10">
            <motion.div 
                animate={step === 3 ? "active" : "inactive"}
                variants={variants}
                className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-nobel-onyx border-2 border-nobel-gold/20 flex items-center justify-center"
            >
                 <CheckCircle size={20} className="text-green-500" />
            </motion.div>
            <span className="text-[7px] md:text-[8px] uppercase font-bold tracking-widest text-stone-500 text-center">Hoàn Thiện</span>
        </div>

      </div>

      <div className="flex gap-3 md:gap-4">
          {[0, 1, 2, 3].map(s => (
              <motion.div 
                key={s} 
                animate={{ width: step === s ? 24 : 6, backgroundColor: step === s ? '#C5A059' : 'rgba(255,255,255,0.1)' }}
                className="h-1 rounded-full transition-all"
              />
          ))}
      </div>
    </div>
  );
};

// --- CREATIVE STATS (PERFORMANCE THEME) ---
export const CreativeStatsDiagram: React.FC = () => {
    const [view, setView] = useState<'VFX' | 'Photo' | 'Hậu Kỳ'>('VFX');
    
    const stats = {
        VFX: { complexity: 95, speed: 70, precision: 98 },
        Photo: { complexity: 60, speed: 90, precision: 85 },
        'Hậu Kỳ': { complexity: 80, speed: 85, precision: 92 } 
    };

    const current = stats[view];

    return (
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center p-8 md:p-12 bg-white/5 text-stone-300 rounded-3xl my-8 border border-white/10 shadow-3xl w-full">
            <div className="flex-1 w-full text-center md:text-left">
                <h3 className="font-serif text-3xl md:text-4xl mb-4 text-white">Chỉ Số Năng Lực</h3>
                <p className="text-stone-500 text-sm mb-8 leading-relaxed font-light">
                    Phân tích định lượng về hiệu suất chuyên môn. Mỗi dự án đòi hỏi sự cân bằng duy nhất giữa tốc độ và độ chính xác.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                    {(['VFX', 'Photo', 'Hậu Kỳ'] as const).map((v) => (
                        <button 
                            key={v}
                            onClick={() => setView(v)} 
                            className={`px-5 md:px-6 py-2 rounded-full text-[8px] md:text-[9px] font-bold uppercase tracking-widest transition-all border ${view === v ? 'bg-nobel-gold text-black border-nobel-gold' : 'bg-transparent text-stone-500 border-white/10 hover:border-white/30'}`}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="w-full md:w-64 space-y-6 md:space-y-8 bg-black/40 p-6 md:p-8 rounded-2xl border border-white/5">
                {[
                    { label: 'Độ Phức Tạp', value: current.complexity },
                    { label: 'Tốc Độ', value: current.speed },
                    { label: 'Chính Xác', value: current.precision },
                ].map((stat, i) => (
                    <div key={i}>
                        <div className="flex justify-between text-[8px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-3">
                            <span>{stat.label}</span>
                            <span className="text-nobel-gold">{stat.value}%</span>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${stat.value}%` }}
                                transition={{ type: "spring", stiffness: 50, damping: 20 }}
                                className="h-full bg-nobel-gold"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
