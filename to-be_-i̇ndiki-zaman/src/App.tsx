import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Pencil, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw,
  Sparkles,
  BookOpen,
  HelpCircle
} from 'lucide-react';

type Task = {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

const tasks: Task[] = [
  {
    question: "I ___ a student.",
    options: ["is", "am", "are"],
    correct: 1,
    explanation: "'I' əvəzliyi ilə hər zaman 'am' işlənir."
  },
  {
    question: "She ___ happy today.",
    options: ["am", "are", "is"],
    correct: 2,
    explanation: "Tək sayda olan şəxslər (he, she, it) üçün 'is' istifadə olunur."
  },
  {
    question: "We ___ at school.",
    options: ["are", "is", "am"],
    correct: 0,
    explanation: "Cəm sayda olan şəxslər (we, you, they) üçün 'are' istifadə olunur."
  }
];

export default function App() {
  const [step, setStep] = useState(0);
  const [quizIndex, setQuizIndex] = useState(-1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setQuizIndex(0);
    }
  };

  const handleAnswer = (index: number) => {
    setSelectedOption(index);
    const correct = index === tasks[quizIndex].correct;
    setIsCorrect(correct);
  };

  const nextQuiz = () => {
    if (quizIndex < tasks.length - 1) {
      setQuizIndex(quizIndex + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setStep(4); // Finish
    }
  };

  const reset = () => {
    setStep(0);
    setQuizIndex(-1);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  return (
    <div className="min-h-screen bg-[#fdfaf3] pb-20 font-sans selection:bg-yellow-200">
      {/* SVG Filters for Sketchy Look */}
      <svg className="hidden">
        <filter id="pencilTexture">
          <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
        </filter>
      </svg>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#fdfaf3]/90 backdrop-blur-sm z-50 border-b-2 border-[#333] px-6 py-4">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="sketch-border bg-yellow-200 p-2 -rotate-3">
              <BookOpen size={20} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#333] rotate-1">
              TO-BE: <span className="underline decoration-yellow-400 decoration-4 uppercase">Present Simple</span>
            </h1>
          </div>
          <div className="font-hand text-xl font-bold text-gray-500 -rotate-2">
            Dərs 01
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto pt-32 px-6">
        <AnimatePresence mode="wait">
          {quizIndex === -1 && step === 0 && (
            <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
              <div className="sketch-border p-8 bg-white sketch-shadow rotate-1">
                <h2 className="text-4 font-bold font-hand mb-4 text-4xl">Salam! 👋</h2>
                <p className="text-xl leading-relaxed">
                  Bu gün biz İngilis dilinin ən vacib feli olan <span className="font-bold bg-yellow-100 px-1">"To Be"</span> (olmaq) felini öyrənəcəyik. 
                  Bu fel indiki zamanda 3 formada olur: <span className="font-bold text-blue-600">am</span>, <span className="font-bold text-red-600">is</span>, <span className="font-bold text-green-600">are</span>.
                </p>
              </div>
              <ActionButton onClick={nextStep} label="Başlayaq!" icon={<ArrowRight />} />
            </motion.div>
          )}

          {quizIndex === -1 && step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-8">
              <div className="sketch-border p-8 bg-white sketch-shadow -rotate-1">
                <h2 className="text-3xl font-bold font-hand mb-6 underline decoration-blue-400">1. Təsdiq Forması (Affirmative)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-hand text-2xl">
                  <div className="p-4 sketch-border bg-blue-50">I <span className="text-blue-600 font-bold">am</span> (Mənəm)</div>
                  <div className="p-4 sketch-border bg-red-50">He/She/It <span className="text-red-600 font-bold">is</span> (O-dur)</div>
                  <div className="p-4 sketch-border bg-green-50">We/You/They <span className="text-green-600 font-bold">are</span> (Bizik/Sizsiniz/Onlardır)</div>
                </div>
                <p className="mt-6 italic text-gray-500">Məsələn: I am a teacher. (Mən müəlliməm)</p>
              </div>
              <ActionButton onClick={nextStep} label="Davam edək" icon={<ArrowRight />} />
            </motion.div>
          )}

          {quizIndex === -1 && step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-8">
              <div className="sketch-border p-8 bg-white sketch-shadow rotate-1">
                <h2 className="text-3xl font-bold font-hand mb-6 underline decoration-red-400">2. İnkar Forması (Negative)</h2>
                <p className="text-xl mb-4">İnkar yaratmaq üçün sadəcə <span className="font-bold text-red-500">"not"</span> hissəciyini əlavə edirik.</p>
                <div className="space-y-3 font-hand text-2xl">
                  <div className="p-3 sketch-border bg-gray-50">I am <span className="text-red-500 font-bold">not</span></div>
                  <div className="p-3 sketch-border bg-gray-50">He/She/It is <span className="text-red-500 font-bold">not</span></div>
                  <div className="p-3 sketch-border bg-gray-50">We/You/They are <span className="text-red-500 font-bold">not</span></div>
                </div>
                <p className="mt-6 italic text-gray-500">Məsələn: It is not cold. (Soyuq deyil)</p>
              </div>
              <ActionButton onClick={nextStep} label="Sual formasına baxaq" icon={<ArrowRight />} />
            </motion.div>
          )}

          {quizIndex === -1 && step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-8">
              <div className="sketch-border p-8 bg-white sketch-shadow -rotate-1">
                <h2 className="text-3xl font-bold font-hand mb-6 underline decoration-green-400">3. Sual Forması (Question)</h2>
                <p className="text-xl mb-4">Sual vermək üçün <span className="italic">am, is, are</span> mübtədanın <span className="font-bold underline">önünə</span> keçir.</p>
                <div className="space-y-3 font-hand text-2xl">
                  <div className="p-3 sketch-border bg-yellow-50"><span className="text-blue-600 font-bold">Am</span> I ...?</div>
                  <div className="p-3 sketch-border bg-yellow-50"><span className="text-red-600 font-bold">Is</span> he/she/it ...?</div>
                  <div className="p-3 sketch-border bg-yellow-50"><span className="text-green-600 font-bold">Are</span> we/you/they ...?</div>
                </div>
                <p className="mt-6 italic text-gray-500">Məsələn: Are you ready? (Hazırsan?)</p>
              </div>
              <ActionButton onClick={nextStep} label="Bilikləri yoxlayaq! 📝" icon={<Pencil />} />
            </motion.div>
          )}

          {quizIndex !== -1 && step !== 4 && (
            <motion.div key="quiz" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }} className="space-y-8">
              <div className="sketch-border p-8 bg-white sketch-shadow relative">
                <div className="absolute -top-4 -left-4 bg-yellow-200 sketch-border px-3 py-1 font-hand font-bold rotate-[-5deg]">
                  Tapşırıq {quizIndex + 1}/{tasks.length}
                </div>
                <h2 className="text-3xl font-bold font-hand mb-8 mt-4">{tasks[quizIndex].question}</h2>
                
                <div className="grid gap-4">
                  {tasks[quizIndex].options.map((option, idx) => (
                    <button
                      key={idx}
                      disabled={selectedOption !== null}
                      onClick={() => handleAnswer(idx)}
                      className={`
                        w-full p-4 text-left text-2xl font-hand sketch-border transition-all
                        ${selectedOption === idx ? (isCorrect ? 'bg-green-100 border-green-600' : 'bg-red-100 border-red-600') : 'bg-white hover:bg-gray-50'}
                        ${selectedOption !== null && idx === tasks[quizIndex].correct ? 'bg-green-50 border-green-600' : ''}
                      `}
                    >
                      {option}
                      {selectedOption === idx && (
                        <span className="float-right">
                          {isCorrect ? <CheckCircle2 className="text-green-600" /> : <XCircle className="text-red-600" />}
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {selectedOption !== null && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-6 p-4 bg-blue-50 sketch-border border-dashed">
                      <p className="font-hand text-xl">
                        <span className="font-bold">İzah:</span> {tasks[quizIndex].explanation}
                      </p>
                      <button 
                        onClick={nextQuiz}
                        className="mt-4 w-full py-2 bg-[#333] text-white font-bold sketch-border hover:bg-black transition-colors"
                      >
                        {quizIndex === tasks.length - 1 ? "Nəticəyə bax" : "Növbəti sual"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="finish" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-8">
              <div className="sketch-border p-12 bg-white sketch-shadow rotate-2">
                <Sparkles size={64} className="mx-auto text-yellow-500 mb-6" />
                <h2 className="text-5xl font-bold font-hand mb-4">Təbriklər! 🎉</h2>
                <p className="text-2xl font-hand">Siz "To Be" felinin əsaslarını öyrəndiniz!</p>
              </div>
              <button 
                onClick={reset}
                className="flex items-center gap-2 mx-auto px-8 py-4 sketch-border bg-yellow-200 hover:bg-yellow-300 font-bold text-xl transition-all -rotate-1"
              >
                <RotateCcw size={24} /> Yenidən başla
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#fdfaf3]/80 backdrop-blur-sm border-t-2 border-[#333]">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <div className="flex-1 h-4 sketch-border bg-white overflow-hidden">
            <motion.div 
              className="h-full bg-yellow-400"
              initial={{ width: 0 }}
              animate={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <span className="font-hand font-bold text-xl">{Math.round((step / 4) * 100)}%</span>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ onClick, label, icon }: { onClick: () => void, label: string, icon: ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-3 px-8 py-4 sketch-border bg-yellow-200 hover:bg-yellow-300 transition-all font-bold text-2xl -rotate-1 hover:rotate-0 active:scale-95 sketch-shadow"
    >
      {label}
      <motion.span
        animate={{ x: [0, 5, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        {icon}
      </motion.span>
    </button>
  );
}
