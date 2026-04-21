import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  Play, 
  BookOpen, 
  CheckCircle2, 
  XCircle,
  GraduationCap,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---

interface VerbQuestion {
  id: number;
  sentence: string;
  verb: string;
  options: string[];
  correct: string;
  translation: string;
}

// --- Data: 20 simple exercises for Hablar, Comer, Vivir ---

const VERB_DATA: VerbQuestion[] = [
  { id: 1, sentence: "Yo ___ español.", verb: "Hablar", options: ["hablo", "hablas", "habla"], correct: "hablo", translation: "Ես խոսում եմ իսպաներեն:" },
  { id: 2, sentence: "Tú ___ pizza.", verb: "Comer", options: ["comemos", "comes", "comen"], correct: "comes", translation: "Դու պիցցա ես ուտում:" },
  { id: 3, sentence: "Él ___ en Madrid.", verb: "Vivir", options: ["viven", "vive", "vivo"], correct: "vive", translation: "Նա ապրում է Մադրիդում:" },
  { id: 4, sentence: "Nosotros ___ mucho.", verb: "Hablar", options: ["hablamos", "habláis", "hablan"], correct: "hablamos", translation: "Մենք շատ ենք խոսում:" },
  { id: 5, sentence: "Ellas ___ manzanas.", verb: "Comer", options: ["como", "comen", "coméis"], correct: "comen", translation: "Նրանք խնձոր են ուտում:" },
  { id: 6, sentence: "Ella ___ en Armenia.", verb: "Vivir", options: ["vives", "vivís", "vive"], correct: "vive", translation: "Նա ապրում է Հայաստանում:" },
  { id: 7, sentence: "Vosotros ___ inglés.", verb: "Hablar", options: ["hablas", "habláis", "hablamos"], correct: "habláis", translation: "Դուք խոսում եք անգլերեն:" },
  { id: 8, sentence: "Yo ___ ensalada.", verb: "Comer", options: ["como", "come", "comemos"], correct: "como", translation: "Ես աղցան եմ ուտում:" },
  { id: 9, sentence: "Tú ___ aquí.", verb: "Vivir", options: ["vivo", "vives", "viven"], correct: "vives", translation: "Դու այստեղ ես ապրում:" },
  { id: 10, sentence: "Nosotros ___ paella.", verb: "Comer", options: ["comen", "comemos", "comes"], correct: "comemos", translation: "Մենք պաելյա ենք ուտում:" },
  { id: 11, sentence: "Ellos ___ francés.", verb: "Hablar", options: ["hablan", "habla", "hablo"], correct: "hablan", translation: "Նրանք խոսում են ֆրանսերեն:" },
  { id: 12, sentence: "Vosotras ___ en Londres.", verb: "Vivir", options: ["vivimos", "viven", "vivís"], correct: "vivís", translation: "Դուք (իգական) ապրում եք Լոնդոնում:" },
  { id: 13, sentence: "Yo ___ con mi familia.", verb: "Vivir", options: ["vives", "vivo", "vive"], correct: "vivo", translation: "Ես ապրում եմ ընտանիքիս հետ:" },
  { id: 14, sentence: "Tú ___ muy bien.", verb: "Hablar", options: ["hablo", "habla", "hablas"], correct: "hablas", translation: "Դու շատ լավ ես խոսում:" },
  { id: 15, sentence: "Él ___ fruta.", verb: "Comer", options: ["como", "come", "comemos"], correct: "come", translation: "Նա միրգ է ուտում:" },
  { id: 16, sentence: "Nosotros ___ muy lejos.", verb: "Vivir", options: ["vives", "vivimos", "viven"], correct: "vivimos", translation: "Մենք շատ հեռու ենք ապրում:" },
  { id: 17, sentence: "Ellos ___ en el restaurante.", verb: "Comer", options: ["coméis", "comemos", "comen"], correct: "comen", translation: "Նրանք ուտում են ռեստորանում:" },
  { id: 18, sentence: "Vosotros ___ pescado.", verb: "Comer", options: ["comemos", "coméis", "comes"], correct: "coméis", translation: "Դուք ձուկ եք ուտում:" },
  { id: 19, sentence: "Ella ___ por teléfono.", verb: "Hablar", options: ["hablo", "habla", "hablas"], correct: "habla", translation: "Նա խոսում է հեռախոսով:" },
  { id: 20, sentence: "Tú ___ pan.", verb: "Comer", options: ["comes", "comen", "como"], correct: "comes", translation: "Դու հաց ես ուտում:" },
];

export default function VerbMaster() {
  const [view, setView] = useState<'intro' | 'play' | 'result'>('intro');
  const [score, setScore] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [gameState, setGameState] = useState<'answering' | 'feedback'>('answering');
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const startTraining = () => {
    setScore(0);
    setCurrentIdx(0);
    setView('play');
    setGameState('answering');
    setSelected(null);
  };

  const handleAnswer = (option: string) => {
    if (gameState !== 'answering') return;
    
    setSelected(option);
    const correct = VERB_DATA[currentIdx].correct;
    const right = option === correct;
    setIsCorrect(right);
    setGameState('feedback');

    if (right) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentIdx < VERB_DATA.length - 1) {
        setCurrentIdx(prev => prev + 1);
        setGameState('answering');
        setSelected(null);
        setIsCorrect(null);
      } else {
        setView('result');
        if (score + (right ? 1 : 0) > 16) {
          confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
        }
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-rose-500/10 overflow-hidden flex flex-col">
      
      {/* Soft Background Gradients */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-rose-200/50 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] left-[-20%] w-[60%] h-[60%] bg-blue-200/50 blur-[150px] rounded-full" />
      </div>

      <nav className="p-8 flex justify-between items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setView('intro')}
        >
          <div className="w-12 h-12 bg-rose-500 rounded-2xl flex items-center justify-center shadow-lg shadow-rose-200">
            <BookOpen size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter uppercase leading-none">Verb <span className="text-rose-500">Conjugator</span></h1>
            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Master Regular Verbs</p>
          </div>
        </motion.div>

        {view === 'play' && (
          <div className="flex items-center gap-4">
             <div className="px-4 py-2 bg-white rounded-full border border-stone-200 shadow-sm flex items-center gap-2">
                <span className="text-[10px] font-black uppercase text-stone-400">Step</span>
                <span className="text-lg font-black">{currentIdx + 1}/20</span>
             </div>
             <div className="px-4 py-2 bg-rose-500 text-white rounded-full shadow-lg shadow-rose-200 flex items-center gap-2">
                <Sparkles size={14} />
                <span className="text-lg font-black">{score}</span>
             </div>
          </div>
        )}
      </nav>

      <main className="flex-1 relative z-10 flex flex-col items-center justify-center px-6 pb-20">
        <AnimatePresence mode="wait">
          
          {view === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-md w-full text-center space-y-12"
            >
              <div className="space-y-6">
                 <div className="w-40 h-40 bg-white rounded-[45px] border-4 border-stone-100 flex items-center justify-center mx-auto shadow-2xl relative">
                    <GraduationCap size={80} className="text-rose-500" />
                    <motion.div 
                       animate={{ rotate: 360 }}
                       transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                       className="absolute -inset-4 border-2 border-dashed border-rose-200 rounded-[50px]"
                    />
                 </div>
                 <div className="space-y-4">
                    <h2 className="text-5xl font-black uppercase tracking-tight leading-[0.9]">Hablar, Comer <br/> <span className="text-rose-500">& Vivir</span></h2>
                    <p className="text-stone-500 font-medium">Սովորեք կանոնավոր բայերի խոնարհումը ամենապարզ նախադասություններով:</p>
                 </div>
              </div>

              <button 
                onClick={startTraining}
                className="w-full relative py-6 bg-rose-500 text-white rounded-[32px] font-black uppercase text-xl shadow-2xl shadow-rose-200 hover:bg-rose-600 active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                Սկսել Մարզումը <Play fill="white" size={24} />
              </button>
            </motion.div>
          )}

          {view === 'play' && (
            <motion.div 
              key="play"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-4xl flex flex-col items-center gap-12"
            >
              {/* Question Header */}
              <div className="text-center space-y-6">
                 <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 rounded-full text-[10px] font-black uppercase tracking-widest text-stone-400">
                    Verb: {VERB_DATA[currentIdx].verb}
                 </div>
                 <h3 className="text-4xl md:text-7xl font-black tracking-tight leading-tight">
                    {VERB_DATA[currentIdx].sentence.split('___').map((part, i, arr) => (
                      <React.Fragment key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <span className={`inline-block min-w-[120px] border-b-8 mx-2 ${selected ? (isCorrect ? 'text-rose-500 border-rose-500' : 'text-stone-300 border-stone-300') : 'border-stone-200'}`}>
                            {selected || "..."}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                 </h3>
                 <p className="text-xl font-bold text-stone-400 italic">{VERB_DATA[currentIdx].translation}</p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-2xl">
                 {VERB_DATA[currentIdx].options.map((option) => (
                   <motion.button
                     key={option}
                     whileHover={{ scale: 1.02 }}
                     whileTap={{ scale: 0.98 }}
                     onClick={() => handleAnswer(option)}
                     disabled={!!selected}
                     className={`
                        py-8 rounded-[30px] text-3xl font-black border-4 transition-all
                        ${selected === option 
                           ? (isCorrect ? 'bg-rose-500 border-rose-700 text-white shadow-xl shadow-rose-200' : 'bg-stone-200 border-stone-300 text-stone-400')
                           : (selected && option === VERB_DATA[currentIdx].correct ? 'bg-rose-100 border-rose-300 text-rose-700' : 'bg-white border-stone-100 text-stone-800 hover:border-rose-300')
                        }
                     `}
                   >
                     {option}
                   </motion.button>
                 ))}
              </div>

              {/* Feedback Line */}
              <div className="h-12 flex items-center justify-center">
                 <AnimatePresence>
                   {selected && (
                     <motion.div 
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       className={`flex items-center gap-2 font-black uppercase tracking-widest text-sm ${isCorrect ? 'text-emerald-600' : 'text-rose-500'}`}
                     >
                       {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                       {isCorrect ? "Excellent!" : `Correct: ${VERB_DATA[currentIdx].correct}`}
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md w-full text-center space-y-10 bg-white p-12 rounded-[50px] shadow-2xl border border-stone-100"
            >
              <div className="space-y-4">
                 <Trophy size={100} className="text-rose-500 mx-auto" />
                 <h2 className="text-5xl font-black uppercase tracking-tight">Well Done!</h2>
                 <p className="text-xl font-bold text-stone-400">Դուք յուրացրեցիք խոնարհումները</p>
              </div>

              <div className="space-y-2">
                 <div className="text-7xl font-black text-rose-500">{score}/20</div>
                 <div className="w-full bg-stone-100 h-4 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(score/20) * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="bg-rose-500 h-full"
                    />
                 </div>
              </div>

              <button 
                onClick={() => setView('intro')}
                className="w-full py-6 bg-stone-900 text-white rounded-[32px] text-xl font-black uppercase tracking-tight active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                Retry Journey <RotateCcw size={20} />
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

    </div>
  );
}
