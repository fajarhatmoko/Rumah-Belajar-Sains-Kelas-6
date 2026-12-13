import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ImageOff,
  Lightbulb,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import { generateQuestionsForChapter, masterChapters } from '../data/curriculum';
import { getExamPackageMeta } from '../data/examPackages';
import type { QuizSubmissionPayload } from '../services/api';
import type { ChapterTarget, QuizAnswerDetail, QuizAnswerValue, QuizQuestion } from '../types';
import {
  calculateQuizResult,
  isExamTarget,
  isQuestionAnswered,
  isQuestionCorrect,
} from '../utils/learningLogic';

interface QuizRunnerProps {
  chapterId: ChapterTarget;
  bankQuestions: QuizQuestion[];
  passingScore?: number;
  onFinishQuiz: (submission: QuizSubmissionPayload) => Promise<void>;
  onExit: () => void;
}

function getInitialAnswerForQuestion(q: QuizQuestion): QuizAnswerValue {
  if (q.type === 'mcma') return [];
  if (q.type === 'kategori') {
    return new Array(q.statements?.length ?? 0).fill(null);
  }
  return null;
}

function QuestionImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <ImageOff className="w-4 h-4" />
        <span>Ilustrasi soal tidak dapat dimuat ({alt}).</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="max-h-80 sm:max-h-96 w-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-700 object-contain bg-white"
    />
  );
}

export function QuizRunner({
  chapterId,
  bankQuestions,
  passingScore = 70,
  onFinishQuiz,
  onExit,
}: QuizRunnerProps) {
  const isExam = isExamTarget(chapterId);
  const examMeta = isExam ? getExamPackageMeta(chapterId) : null;
  const chapter = isExam
    ? null
    : masterChapters.find((c) => c.id === chapterId) ?? masterChapters[0];

  const quizTitle = examMeta
    ? examMeta.title
    : `Kuis Bab ${chapter?.id}: ${chapter?.title}`;

  const questions = useMemo(
    () =>
      generateQuestionsForChapter(
        chapterId,
        examMeta ? examMeta.title : chapter ? chapter.title : 'Evaluasi TKAD',
        bankQuestions
      ),
    [chapterId, examMeta, chapter, bankQuestions]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswerValue[]>(() =>
    questions.map(getInitialAnswerForQuestion)
  );
  const [submitted, setSubmitted] = useState(false);
  const [validationNotice, setValidationNotice] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const currentQuestion = questions[currentIndex];
  const result = useMemo(
    () => calculateQuizResult(questions, answers, passingScore),
    [questions, answers, passingScore]
  );

  const handleSelectPgOption = (optIndex: number) => {
    setValidationNotice(null);
    setAnswers((prev) => prev.map((a, i) => (i === currentIndex ? optIndex : a)));
  };

  const handleToggleMcmaOption = (optIndex: number) => {
    setValidationNotice(null);
    setAnswers((prev) =>
      prev.map((a, i) => {
        if (i !== currentIndex) return a;
        const currentArr = Array.isArray(a) ? (a as number[]) : [];
        return currentArr.includes(optIndex)
          ? currentArr.filter((v) => v !== optIndex)
          : [...currentArr, optIndex].sort((x, y) => x - y);
      })
    );
  };

  const handleSelectKategoriOption = (statementIndex: number, catIndex: 0 | 1) => {
    setValidationNotice(null);
    setAnswers((prev) =>
      prev.map((a, i) => {
        if (i !== currentIndex) return a;
        const stmtCount = currentQuestion.statements?.length ?? 0;
        const nextArr: Array<0 | 1 | null> = Array.isArray(a)
          ? ([...a] as Array<0 | 1 | null>)
          : new Array(stmtCount).fill(null);
        nextArr[statementIndex] = catIndex;
        return nextArr;
      })
    );
  };

  const handleSubmit = async () => {
    setSubmitError(null);
    const firstIncomplete = questions.findIndex(
      (q, idx) => !isQuestionAnswered(q, answers[idx] ?? null)
    );
    if (firstIncomplete !== -1) {
      setValidationNotice(
        `Soal nomor ${firstIncomplete + 1} belum dijawab lengkap. Lengkapi jawaban terlebih dahulu.`
      );
      setCurrentIndex(firstIncomplete);
      return;
    }

    const details: QuizAnswerDetail[] = questions.map((q, idx) => {
      const answer = answers[idx] ?? null;
      return {
        questionId: q.id,
        type: q.type,
        indicator: q.indicator,
        answer,
        correct: isQuestionCorrect(q, answer),
      };
    });

    setSaving(true);
    try {
      await onFinishQuiz({
        chapterId,
        chapterTitle: quizTitle,
        score: result.score,
        correctCount: result.correctCount,
        wrongCount: result.wrongCount,
        totalQuestions: questions.length,
        details,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Gagal mengirim hasil kuis ke Google Sheets. Silakan coba lagi.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRetry = () => {
    setAnswers(questions.map(getInitialAnswerForQuestion));
    setCurrentIndex(0);
    setSubmitted(false);
    setValidationNotice(null);
    setSubmitError(null);
  };

  if (!currentQuestion) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Belum ada soal pada bab ini.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="mt-4 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold"
        >
          Kembali
        </button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 text-center">
          <div
            className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center ${
              result.isPass
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400'
                : 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400'
            }`}
          >
            <Star className="w-8 h-8 fill-current" />
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-4">
            {result.isPass
              ? 'Kerja Bagus! Nilai Kamu Memuaskan'
              : 'Terus Berlatih, Kamu Pasti Bisa!'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {quizTitle} · KKM {passingScore}
          </p>

          <div className="mt-5 text-5xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {result.score}
          </div>

          <div className="mt-5 flex items-center justify-center gap-6 text-sm tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>{result.correctCount} Benar</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-rose-600 dark:text-rose-400">
              <XCircle className="w-4 h-4" />
              <span>{result.wrongCount} Salah</span>
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>{isExam ? 'Kembali ke Pilihan Paket' : 'Kembali ke Daftar Bab'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Review List */}
        <section className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Kunci Jawaban &amp; Pembahasan
          </h2>
          {questions.map((q, idx) => {
            const userAnswer = answers[idx] ?? null;
            const isCorrect = isQuestionCorrect(q, userAnswer);
            const typeText =
              q.type === 'mcma'
                ? 'MCMA'
                : q.type === 'kategori'
                ? 'Kategori'
                : 'Pilihan Ganda';

            return (
              <article
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-nums font-semibold text-slate-500 dark:text-slate-400">
                    Soal {idx + 1} · {typeText} · {q.indicator}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-bold ${
                      isCorrect
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Kurang Tepat</span>
                      </>
                    )}
                  </span>
                </div>

                {q.imageUrl && (
                  <QuestionImage key={q.imageUrl} src={q.imageUrl} alt={`Gambar soal ${idx + 1}`} />
                )}

                <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
                  {q.question}
                </p>

                {q.type === 'pg' && q.options && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                    <p>
                      <span className="text-slate-500 dark:text-slate-400">Jawabanmu: </span>
                      <span
                        className={`font-semibold ${
                          isCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {typeof userAnswer === 'number'
                          ? q.options[userAnswer]
                          : 'Belum dijawab'}
                      </span>
                    </p>
                    {!isCorrect && typeof q.key === 'number' && (
                      <p>
                        <span className="text-slate-500 dark:text-slate-400">Jawaban Benar: </span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {q.options[q.key]}
                        </span>
                      </p>
                    )}
                  </div>
                )}

                {q.type === 'mcma' && q.options && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                    <p>
                      <span className="text-slate-500 dark:text-slate-400">Pilihanmu: </span>
                      <span
                        className={`font-semibold ${
                          isCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {Array.isArray(userAnswer) && userAnswer.length > 0
                          ? (userAnswer as number[]).map((i) => q.options![i]).join('; ')
                          : 'Belum dijawab'}
                      </span>
                    </p>
                    {!isCorrect && q.keys && (
                      <p>
                        <span className="text-slate-500 dark:text-slate-400">Kunci Jawaban Benar: </span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {q.keys.map((i) => q.options![i]).join('; ')}
                        </span>
                      </p>
                    )}
                  </div>
                )}

                {q.type === 'kategori' && q.statements && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                    {q.statements.map((stmt, sIdx) => {
                      const stuAns = Array.isArray(userAnswer) ? userAnswer[sIdx] : null;
                      const stmtOk = stuAns === stmt.answer;
                      const cat0 = q.categories?.[0] ?? 'Benar';
                      const cat1 = q.categories?.[1] ?? 'Salah';
                      return (
                        <div key={sIdx} className="flex flex-wrap items-center justify-between gap-2 py-1">
                          <span className="text-slate-700 dark:text-slate-200">
                            {sIdx + 1}. {stmt.text}
                          </span>
                          <span
                            className={`font-semibold ${
                              stmtOk
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            Jawab: {stuAns === 0 ? cat0 : stuAns === 1 ? cat1 : '-'} (Kunci:{' '}
                            {stmt.answer === 0 ? cat0 : cat1})
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{q.explanation}</p>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  const currentAnswer = answers[currentIndex] ?? null;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Quiz Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isExam ? 'Pilih Paket' : 'Keluar Kuis'}</span>
        </button>

        <div className="flex-1 max-w-md bg-slate-200 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-emerald-500 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <span className="text-xs font-bold font-mono-nums text-slate-600 dark:text-slate-300">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      {validationNotice && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-medium"
        >
          {validationNotice}
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium"
        >
          {submitError}
        </div>
      )}

      {/* Question Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {quizTitle} ·{' '}
          {currentQuestion.type === 'mcma'
            ? 'MCMA (Pilih lebih dari satu)'
            : currentQuestion.type === 'kategori'
            ? 'Kategori (Tabel Pernyataan)'
            : 'Pilihan Ganda'}{' '}
          · {currentQuestion.indicator} · {currentQuestion.cognitive}
        </div>

        {currentQuestion.imageUrl && (
          <div className="mt-4">
            <QuestionImage
              key={currentQuestion.imageUrl}
              src={currentQuestion.imageUrl}
              alt={`Ilustrasi soal ${currentIndex + 1}`}
            />
          </div>
        )}

        <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-3 leading-relaxed whitespace-pre-line">
          {currentQuestion.question}
        </h1>

        {/* Type 1: Pilihan Ganda */}
        {currentQuestion.type === 'pg' && currentQuestion.options && (
          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Pilihan jawaban">
            {currentQuestion.options.map((opt, optIdx) => {
              const isSelected = currentAnswer === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectPgOption(optIdx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-500 text-sky-900 dark:text-sky-100'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="text-sm font-medium leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Type 2: MCMA (Multiple Choice Multiple Answer) */}
        {currentQuestion.type === 'mcma' && currentQuestion.options && (
          <div className="mt-6 space-y-3" role="group" aria-label="Pilihan jawaban ganda">
            <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
              Petunjuk: Pilih semua jawaban yang benar (bisa lebih dari satu).
            </p>
            {currentQuestion.options.map((opt, optIdx) => {
              const isSelected =
                Array.isArray(currentAnswer) && (currentAnswer as number[]).includes(optIdx);
              return (
                <button
                  key={optIdx}
                  type="button"
                  role="checkbox"
                  aria-checked={isSelected}
                  onClick={() => handleToggleMcmaOption(optIdx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-500 text-sky-900 dark:text-sky-100'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {isSelected ? <Check className="w-4 h-4" /> : String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="text-sm font-medium leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Type 3: Kategori */}
        {currentQuestion.type === 'kategori' && currentQuestion.statements && (
          <div className="mt-6 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="grid grid-cols-[minmax(0,1fr)_5.5rem_5.5rem] sm:grid-cols-[minmax(0,1fr)_8rem_8rem] gap-2 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
              <div>Pernyataan</div>
              <div className="text-center">
                {currentQuestion.categories?.[0] ?? 'Benar'}
              </div>
              <div className="text-center">
                {currentQuestion.categories?.[1] ?? 'Salah'}
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentQuestion.statements.map((stmt, sIdx) => {
                const selectedCat = Array.isArray(currentAnswer) ? currentAnswer[sIdx] : null;
                const cat0Label = currentQuestion.categories?.[0] ?? 'Benar';
                const cat1Label = currentQuestion.categories?.[1] ?? 'Salah';

                return (
                  <div
                    key={sIdx}
                    className="grid grid-cols-[minmax(0,1fr)_5.5rem_5.5rem] sm:grid-cols-[minmax(0,1fr)_8rem_8rem] px-4 py-3.5 items-center gap-2 text-xs sm:text-sm"
                  >
                    <div className="font-medium text-slate-800 dark:text-slate-100">
                      {stmt.text}
                    </div>
                    <div className="flex justify-center">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={selectedCat === 0}
                        aria-label={`${stmt.text} - ${cat0Label}`}
                        onClick={() => handleSelectKategoriOption(sIdx, 0)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                          selectedCat === 0
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {cat0Label}
                      </button>
                    </div>
                    <div className="flex justify-center">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={selectedCat === 1}
                        aria-label={`${stmt.text} - ${cat1Label}`}
                        onClick={() => handleSelectKategoriOption(sIdx, 1)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                          selectedCat === 1
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {cat1Label}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold whitespace-nowrap"
            >
              <span>Berikutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{saving ? 'Mengirim ke Sheets...' : 'Selesai & Nilai'}</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
