
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FontState } from '../types';
import { Activity, Target, ZoomIn, CheckCircle2, ArrowRight } from 'lucide-react';

interface MethodVisualizerProps {
  method: 'TRACY' | 'SOUSA';
  font: FontState | null;
}

export const MethodVisualizer: React.FC<MethodVisualizerProps> = ({ method, font }) => {
  const steps = method === 'TRACY' ? TRACY_GUIDE : SOUSA_GUIDE;

  return (
    <div className="w-full bg-slate-950/30 rounded-2xl border border-slate-800/50 overflow-hidden mb-8">
      {/* Tutorial Fixed Header */}
      <div className="bg-slate-900/80 backdrop-blur-md p-4 border-b border-slate-800/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <Activity className="w-4 h-4 text-blue-500" />
           <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Manual Metrológico: {method === 'TRACY' ? 'Tracy' : 'Sousa'}</span>
        </div>
        <div className="flex items-center gap-1">
           <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
           <span className="text-[8px] font-bold text-slate-500 uppercase tracking-tighter">Guia Visual</span>
        </div>
      </div>

      {/* Scrollable Tutorial Area */}
      <div className="h-[450px] md:h-[600px] overflow-y-auto custom-scrollbar p-4 md:p-6 space-y-8 md:space-y-12 pb-20">
        {steps.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="flex flex-col gap-4 md:gap-6"
          >
            {/* Explanatory Text */}
            <div className="flex items-start gap-3 md:gap-4">
               <div className="shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] md:text-[11px] font-black text-blue-400 shadow-xl">
                 {idx + 1}
               </div>
               <div className="space-y-1">
                 <h5 className="text-[11px] md:text-[12px] font-black text-white uppercase tracking-tight">{step.title}</h5>
                 <p className="text-[10px] md:text-[11px] text-slate-400 font-medium leading-relaxed max-w-full">
                   {step.description}
                 </p>
               </div>
            </div>

            {/* Concept Visualization */}
            <div className="h-40 md:h-48 bg-slate-900/40 rounded-2xl border border-slate-800/30 relative flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 bg-grid-pattern opacity-20" />
               <div className="scale-[0.8] md:scale-100 transform origin-center transition-transform">
                 {method === 'TRACY' ? (
                   <TracyAnimation idx={idx} fontFamily={font?.fullFontFamily} />
                 ) : (
                   <SousaAnimation idx={idx} fontFamily={font?.fullFontFamily} />
                 )}
               </div>
            </div>
          </motion.div>
        ))}

        <div className="pt-10 flex flex-col items-center gap-3">
           <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
           </div>
           <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Conceitos Absorvidos</p>
        </div>
      </div>
    </div>
  );
};

const TRACY_GUIDE = [
  {
    title: "Caracteres Mestres: H, O, n, o",
    description: "Walter Tracy define o 'H' e 'O' (Maiúsculas) e 'n' e 'o' (minúsculas) como os pilares. O sistema começa identificando a contraforma desses glifos."
  },
  {
    title: "Geometria da Contraforma",
    description: "Medimos o espaço interno. Para letras retas (H, n), o side-bearing lateral deve ser ~50% da contraforma. Para redondas (O, o), o valor é reduzido para compensar a ilusão de ótica."
  },
  {
    title: "Equilíbrio Óptico",
    description: "Ajustamos o LSB e RSB para que o glifo pareça centralizado visualmente. Letras redondas exigem menos espaço lateral que as retas devido ao menor ponto de contato."
  },
  {
    title: "Propagação do Ritmo",
    description: "O valor calculado no mestre é propagado para seus 'herdeiros'. O LSB do 'H' é aplicado a todos os glifos com forma basica quadricular (B, D, E, F...)."
  }
];

const SOUSA_GUIDE = [
  {
    title: "Três Grandes Grupos",
    description: "O método divide as letras em três categorias: 1º Grupo (totalmente relacionado a outros glifos), 2º Grupo (um lado relacionado, outro visual) e 3º Grupo (totalmente visual)."
  },
  {
    title: "Herança de Mestres (l e o)",
    description: "Espaços laterais são herdados por semelhança: o lado redondo de 'd' ou 'q' herda de 'o'. Hastes retas como 'h' ou 'b' herdam o valor de 'l' (em nosso sistema, usamos 'n' como referência de haste)."
  },
  {
    title: "Ajuste Híbrido (Grupo 2)",
    description: "Glifos como 'r' possuem um lado relacional (haste esquerda herda de 'l') e um lado único (arco direito) que deve ser calculado e ajustado puramente pelo olhar do designer."
  },
  {
    title: "Expansão para Caixa-Alta",
    description: "Aplicamos a lógica de Fernando Mello: G1 (BDEFHINOQ - Relacional), G2 (CGJKLPR - Híbrido) e G3 (AMSTUVWXYZ - Visual), garantindo método mesmo sem regras matemáticas fechadas."
  }
];

const TracyAnimation: React.FC<{ idx: number; fontFamily?: string }> = ({ idx, fontFamily }) => {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <div className="relative flex flex-col items-center w-full">
           <div className="flex items-center justify-center w-full gap-12">
              <div className="relative">
                 {idx === 0 || idx === 1 || idx === 3 ? (
                    <div className="flex gap-12 items-center">
                       {/* H */}
                       <div 
                         style={{ fontFamily: fontFamily || 'serif' }}
                         className="text-7xl text-white font-black relative flex items-center justify-center"
                       >
                          H
                          {idx === 1 && (
                            <motion.div 
                              animate={{ backgroundColor: ['rgba(59, 130, 246, 0)', 'rgba(59, 130, 246, 0.4)', 'rgba(59, 130, 246, 0)'] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute inset-y-2 w-[40%] bg-blue-500/40 rounded-sm"
                            />
                          )}
                       </div>
                       {/* O */}
                       <div 
                         style={{ fontFamily: fontFamily || 'serif' }}
                         className="text-7xl text-white font-black opacity-80"
                       >
                          O
                       </div>
                    </div>
                 ) : (
                    /* Equilíbrio de um mestre com slider simulado */
                    <div className="relative flex items-center justify-center px-20 py-10 w-full min-w-[240px]">
                       <div 
                         style={{ fontFamily: fontFamily || 'serif' }}
                         className="text-8xl text-white font-black relative"
                       >
                          n
                          {/* Side Bearing Lines with pulse animation imitating manual adjustment */}
                          <motion.div 
                            animate={{ x: [-20, -40, -20] }}
                            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                            className="absolute inset-y-0 left-[-15px] w-0.5 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                          >
                             <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-400" />
                          </motion.div>
                          
                          <motion.div 
                            animate={{ x: [20, 40, 20] }}
                            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                            className="absolute inset-y-0 right-[-15px] w-0.5 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                          >
                             <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-400" />
                          </motion.div>

                          {/* Simulated Slider Control */}
                          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full">
                             <motion.div 
                               animate={{ left: ['20%', '80%', '20%'] }}
                               transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                               className="absolute -top-1.5 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-blue-500"
                             />
                          </div>
                       </div>
                    </div>
                 )}
              </div>
           </div>

           <AnimatePresence>
              {idx === 1 && (
                <motion.div 
                   initial={{ opacity: 0 }} 
                   animate={{ opacity: 1 }}
                   className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                   <div className="w-16 h-16 rounded-full border border-blue-400 animate-ping opacity-10" />
                   <div className="absolute top-[25%] left-[20%] px-2 py-1 bg-blue-500 text-[8px] font-black italic rounded text-white shadow-lg tracking-widest uppercase">Análise de Contraforma</div>
                </motion.div>
              )}
           </AnimatePresence>

           {idx === 3 && (
              <motion.div 
                 initial={{ opacity: 0 }} 
                 animate={{ opacity: 1 }}
                 className="flex gap-2 mt-6"
              >
                 {['H', 'B', 'D', 'E', 'F', 'L'].map((char, i) => (
                   <motion.div 
                    key={char} 
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ delay: i * 0.15, repeat: Infinity, duration: 2 }}
                    style={{ fontFamily: fontFamily || 'serif' }}
                    className="text-xl text-slate-400 font-bold"
                   >
                     {char}
                   </motion.div>
                 ))}
              </motion.div>
           )}
        </div>
    </div>
  );
};

const SousaAnimation: React.FC<{ idx: number; fontFamily?: string }> = ({ idx, fontFamily }) => {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
        {idx === 0 && (
          <div className="flex flex-col items-center gap-4">
             <div className="flex gap-4">
                <div 
                  style={{ fontFamily: fontFamily || 'serif' }}
                  className="p-3 rounded-lg bg-slate-900 border border-slate-700 text-white flex flex-col items-center"
                >
                   <span className="text-2xl">H I</span>
                   <span className="text-[7px] text-slate-500 mt-1 uppercase font-black tracking-widest">Retas</span>
                </div>
                <div 
                  style={{ fontFamily: fontFamily || 'serif' }}
                  className="p-3 rounded-lg bg-slate-900 border border-indigo-500/50 text-white flex flex-col items-center"
                >
                   <span className="text-2xl">O C</span>
                   <span className="text-[7px] text-indigo-400 mt-1 uppercase font-black tracking-widest">Curvas</span>
                </div>
                <div 
                  style={{ fontFamily: fontFamily || 'serif' }}
                  className="p-3 rounded-lg bg-slate-900 border border-slate-700 text-white flex flex-col items-center"
                >
                   <span className="text-2xl">A V</span>
                   <span className="text-[7px] text-slate-500 mt-1 uppercase font-black tracking-widest">Diagonais</span>
                </div>
             </div>
          </div>
        )}

        {idx === 1 && (
          <div className="flex items-center gap-4 relative">
             <div style={{ fontFamily: fontFamily || 'serif' }} className="text-5xl text-white opacity-20">n</div>
             <div style={{ fontFamily: fontFamily || 'serif' }} className="text-8xl text-white font-black relative">
                o
                <motion.div 
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 border-4 border-indigo-500 rounded-full -m-2"
                />
             </div>
             <div style={{ fontFamily: fontFamily || 'serif' }} className="text-5xl text-white opacity-20">n</div>
             
             {/* Simulated Adjustment Slider for Sousa */}
             <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-24 h-1 bg-slate-800 rounded-full">
                <motion.div 
                  animate={{ left: ['10%', '90%', '10%'] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute -top-1 w-3 h-3 bg-indigo-500 rounded-full shadow-lg"
                />
             </div>
          </div>
        )}

        {idx === 2 && (
          <div className="flex items-center gap-6">
             <div className="relative">
                <div 
                  style={{ fontFamily: fontFamily || 'serif' }}
                  className="w-20 h-20 rounded-full border-4 border-indigo-500 flex items-center justify-center text-4xl font-black text-white"
                >
                  o
                </div>
                <motion.div 
                   animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                   transition={{ repeat: Infinity }}
                   className="absolute -inset-4 border border-indigo-500/30 rounded-full"
                />
             </div>
             <ArrowRight className="w-8 h-8 text-indigo-400" />
             <div className="flex gap-3">
                <div style={{ fontFamily: fontFamily || 'serif' }} className="w-12 h-12 rounded-lg bg-slate-900 border border-indigo-900 flex items-center justify-center text-white text-xl">c</div>
                <div style={{ fontFamily: fontFamily || 'serif' }} className="text-white text-4xl opacity-50">...</div>
                <div style={{ fontFamily: fontFamily || 'serif' }} className="w-12 h-12 rounded-lg bg-slate-900 border border-indigo-900 flex items-center justify-center text-white text-xl">e</div>
             </div>
          </div>
        )}

        {idx === 3 && (
          <div className="w-full max-w-[280px] space-y-3 relative p-4 bg-slate-900/50 rounded-xl border border-slate-800">
             <div className="flex items-center gap-1 justify-center">
                {Array.from({length: 12}).map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ height: [12, 16, 12] }}
                    transition={{ delay: i * 0.1, repeat: Infinity }}
                    className="w-2 bg-indigo-500/30 rounded-full" 
                  />
                ))}
             </div>
             <p className="text-[10px] text-center text-slate-500 font-black uppercase tracking-widest">Harmonia da Mancha</p>
          </div>
        )}
    </div>
  );
};
