import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ImageOff, ImagePlus, Link2, Plus, Trash2, X } from 'lucide-react';
import { masterChapters } from '../data/curriculum';
import { EXAM_PACKAGES } from '../data/examPackages';
import { api, type QuestionPayload } from '../services/api';
import type {
  AuthSession,
  ChapterTarget,
  KategoriStatement,
  QuestionType,
  QuizQuestion,
} from '../types';
import { normalizeChapterTarget, sanitizeImageUrl } from '../utils/gasHelpers';
import { compressImageFile } from '../utils/imageCompression';

interface QuestionEditorModalProps {
  session?: AuthSession;
  initialQuestion?: QuizQuestion | null;
  defaultChapterId: ChapterTarget;
  onClose: () => void;
  onSaved: (message: string) => Promise<void>;
}

export function QuestionEditorModal({
  session,
  initialQuestion,
  defaultChapterId,
  onClose,
  onSaved,
}: QuestionEditorModalProps) {
  const isEditing = Boolean(initialQuestion);

  const [chapterId, setChapterId] = useState<string>(
    initialQuestion
      ? String(initialQuestion.chapterId)
      : String(defaultChapterId)
  );
  const [questionType, setQuestionType] = useState<QuestionType>(
    initialQuestion?.type ?? 'pg'
  );
  const [cognitive, setCognitive] = useState(
    initialQuestion?.cognitive ?? 'C4 (Menganalisis)'
  );
  const [indicator, setIndicator] = useState(initialQuestion?.indicator ?? '');
  const [questionText, setQuestionText] = useState(initialQuestion?.question ?? '');
  const [imageUrl, setImageUrl] = useState<string | null>(initialQuestion?.imageUrl ?? null);
  const [manualImageInput, setManualImageInput] = useState(initialQuestion?.imageUrl ?? '');
  const [imageLoadError, setImageLoadError] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // PG & MCMA options
  const [options, setOptions] = useState<string[]>(() => {
    if (initialQuestion?.options && initialQuestion.options.length >= 2) {
      return [...initialQuestion.options];
    }
    return ['', '', '', ''];
  });
  const [pgKey, setPgKey] = useState<number>(initialQuestion?.key ?? 0);
  const [mcmaKeys, setMcmaKeys] = useState<number[]>(
    initialQuestion?.keys && initialQuestion.keys.length > 0 ? [...initialQuestion.keys] : [0, 1]
  );

  // Kategori state
  const [categories, setCategories] = useState<[string, string]>(
    initialQuestion?.categories ?? ['Benar', 'Salah']
  );
  const [statements, setStatements] = useState<KategoriStatement[]>(() => {
    if (initialQuestion?.statements && initialQuestion.statements.length >= 2) {
      return initialQuestion.statements.map((s) => ({ ...s }));
    }
    return [
      { text: '', answer: 0 },
      { text: '', answer: 1 },
      { text: '', answer: 0 },
    ];
  });

  const [explanation, setExplanation] = useState(initialQuestion?.explanation ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleImageFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setImageLoadError(false);

    if (!file.type.startsWith('image/')) {
      setError('File yang dipilih harus berupa gambar (PNG, JPG, atau WEBP).');
      return;
    }

    setUploadingImage(true);
    try {
      const compressed = await compressImageFile(file, 1024, 0.85);
      const res = await api.uploadImage(
        {
          base64: compressed.base64,
          fileName: compressed.fileName,
          mimeType: compressed.mimeType,
        },
        session
      );
      setImageUrl(res.imageUrl);
      setManualImageInput(res.imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengunggah gambar soal.');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleApplyManualUrl = () => {
    setError(null);
    setImageLoadError(false);
    const trimmed = manualImageInput.trim();
    if (!trimmed) {
      setImageUrl(null);
      return;
    }
    const safe = sanitizeImageUrl(trimmed);
    if (!safe) {
      setError('URL gambar harus diawali dengan https:// atau http://.');
      return;
    }
    setImageUrl(safe);
  };

  const toggleMcmaKey = (idx: number) => {
    setMcmaKeys((prev) =>
      prev.includes(idx) ? prev.filter((k) => k !== idx) : [...prev, idx].sort((a, b) => a - b)
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedChapterId: ChapterTarget = normalizeChapterTarget(chapterId) ?? 1;

    let resolvedImageUrl = imageUrl;
    if (manualImageInput.trim() && manualImageInput.trim() !== (imageUrl ?? '')) {
      const safe = sanitizeImageUrl(manualImageInput.trim());
      if (!safe) {
        setError('URL gambar harus diawali dengan https:// atau http://.');
        return;
      }
      resolvedImageUrl = safe;
    }

    const payload: QuestionPayload = {
      id: initialQuestion?.id,
      chapterId: parsedChapterId,
      type: questionType,
      indicator: indicator.trim(),
      cognitive,
      question: questionText.trim(),
      imageUrl: resolvedImageUrl,
      explanation: explanation.trim(),
    };

    if (questionType === 'pg') {
      payload.options = options.map((o) => o.trim());
      payload.key = pgKey;
    } else if (questionType === 'mcma') {
      payload.options = options.map((o) => o.trim());
      payload.keys = mcmaKeys.filter((k) => k >= 0 && k < options.length);
      if (payload.keys.length < 1) {
        setError('Pilih minimal 1 jawaban benar pada soal MCMA.');
        return;
      }
    } else {
      payload.categories = [categories[0].trim(), categories[1].trim()];
      payload.statements = statements.map((s) => ({
        text: s.text.trim(),
        answer: s.answer,
      }));
    }

    setSaving(true);
    try {
      await api.upsertQuestion(payload, session);
      await onSaved(
        isEditing
          ? 'Perubahan soal berhasil disimpan.'
          : 'Soal baru berhasil ditambahkan ke bank soal.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan soal.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? 'Edit Soal Bank Soal' : 'Tambah Soal ke Bank Soal'}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Sticky Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {isEditing ? 'Edit Soal' : 'Tambah Soal ke Bank Soal'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal soal"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <form id="question-editor-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium"
            >
              {error}
            </div>
          )}

          {/* Question Type Selector */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Jenis Soal
            </span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setQuestionType('pg')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  questionType === 'pg'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Pilihan Ganda
              </button>
              <button
                type="button"
                onClick={() => setQuestionType('mcma')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  questionType === 'mcma'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                MCMA (Multi Jawaban)
              </button>
              <button
                type="button"
                onClick={() => setQuestionType('kategori')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  questionType === 'kategori'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Kategori (Benar/Salah)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="q-chapter" className="block text-xs font-semibold mb-1">
                Tujuan Bab / Evaluasi
              </label>
              <select
                id="q-chapter"
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
              >
                <optgroup label="Paket Ujian TKAD">
                  {EXAM_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.title}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={`Materi per Bab (${masterChapters.length} Bab)`}>
                  {masterChapters.map((ch) => (
                    <option key={ch.id} value={String(ch.id)}>
                      Bab {ch.id}: {ch.title}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
            <div>
              <label htmlFor="q-cognitive" className="block text-xs font-semibold mb-1">
                Level Kognitif
              </label>
              <select
                id="q-cognitive"
                value={cognitive}
                onChange={(e) => setCognitive(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
              >
                <option value="C1 (Mengingat)">C1 (Mengingat)</option>
                <option value="C2 (Memahami)">C2 (Memahami)</option>
                <option value="C3 (Menerapkan)">C3 (Menerapkan)</option>
                <option value="C4 (Menganalisis)">C4 (Menganalisis)</option>
                <option value="C5 (Mengevaluasi)">C5 (Mengevaluasi)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="q-indicator" className="block text-xs font-semibold mb-1">
              Indikator Soal
            </label>
            <input
              id="q-indicator"
              type="text"
              required
              value={indicator}
              onChange={(e) => setIndicator(e.target.value)}
              placeholder="contoh: Rantai makanan sawah"
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
            />
          </div>

          <div>
            <label htmlFor="q-text" className="block text-xs font-semibold mb-1">
              Teks Pertanyaan
            </label>
            <textarea
              id="q-text"
              rows={3}
              required
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Tuliskan soal literasi sains..."
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
            />
          </div>

          {/* Image Upload & Manual URL Section */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 block">
                  Gambar Soal (Opsional)
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Gambar dikompresi otomatis (maks. lebar 1024px) sebelum disimpan.
                </span>
              </div>

              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap">
                <ImagePlus className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>
                  {uploadingImage
                    ? 'Mengompresi & Mengunggah...'
                    : imageUrl
                    ? 'Ganti Gambar'
                    : 'Upload Gambar'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingImage}
                  onChange={handleImageFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Link2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="url"
                  aria-label="URL gambar soal manual"
                  value={manualImageInput}
                  onChange={(e) => setManualImageInput(e.target.value)}
                  placeholder="Atau tempel URL gambar soal (https://...)"
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyManualUrl}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Terapkan URL
              </button>
            </div>

            {imageUrl && (
              <div className="flex flex-wrap items-start gap-3 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                {imageLoadError ? (
                  <div className="h-28 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center gap-2 text-xs text-slate-500">
                    <ImageOff className="w-4 h-4 text-slate-400" />
                    <span>Pratinjau gambar tidak dapat dimuat di browser.</span>
                  </div>
                ) : (
                  <img
                    src={imageUrl}
                    alt="Pratinjau gambar soal"
                    referrerPolicy="no-referrer"
                    onError={() => setImageLoadError(true)}
                    className="max-h-36 w-auto rounded-lg border border-slate-200 dark:border-slate-700 object-contain bg-white"
                  />
                )}
                <button
                  type="button"
                  onClick={() => {
                    setImageUrl(null);
                    setManualImageInput('');
                    setImageLoadError(false);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus Gambar</span>
                </button>
              </div>
            )}
          </div>

          {/* Dynamic Options / Statements based on Question Type */}
          {questionType === 'pg' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Pilihan Jawaban &amp; Kunci Benar (Pilih 1)
                </span>
              </div>
              <div className="space-y-2">
                {options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="pg-key"
                      id={`pg-key-${idx}`}
                      checked={pgKey === idx}
                      onChange={() => setPgKey(idx)}
                      aria-label={`Jadikan pilihan ${String.fromCharCode(65 + idx)} sebagai kunci benar`}
                      className="w-4 h-4 text-sky-600"
                    />
                    <span className="w-6 text-xs font-bold text-slate-500">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <input
                      type="text"
                      required
                      aria-label={`Pilihan ${String.fromCharCode(65 + idx)}`}
                      value={opt}
                      onChange={(e) => {
                        const val = e.target.value;
                        setOptions((prev) => prev.map((o, i) => (i === idx ? val : o)));
                      }}
                      placeholder={`Tulis pilihan ${String.fromCharCode(65 + idx)}`}
                      className="flex-1 px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {questionType === 'mcma' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Pilihan Jawaban MCMA (Centang semua jawaban benar)
                </span>
                {options.length < 5 && (
                  <button
                    type="button"
                    onClick={() => setOptions((prev) => [...prev, ''])}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Pilihan</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {options.map((opt, idx) => {
                  const isChecked = mcmaKeys.includes(idx);
                  return (
                    <div key={idx} className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleMcmaKey(idx)}
                        aria-label={`Tandai pilihan ${String.fromCharCode(65 + idx)} benar`}
                        className="w-4 h-4 rounded text-sky-600"
                      />
                      <span className="w-6 text-xs font-bold text-slate-500">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <input
                        type="text"
                        required
                        aria-label={`Pilihan ${String.fromCharCode(65 + idx)}`}
                        value={opt}
                        onChange={(e) => {
                          const val = e.target.value;
                          setOptions((prev) => prev.map((o, i) => (i === idx ? val : o)));
                        }}
                        placeholder={`Tulis pilihan ${String.fromCharCode(65 + idx)}`}
                        className="flex-1 px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                      />
                      {options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => {
                            setOptions((prev) => prev.filter((_, i) => i !== idx));
                            setMcmaKeys((prev) =>
                              prev
                                .filter((k) => k !== idx)
                                .map((k) => (k > idx ? k - 1 : k))
                            );
                          }}
                          aria-label={`Hapus pilihan ${String.fromCharCode(65 + idx)}`}
                          className="p-1.5 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {questionType === 'kategori' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Pengaturan Kolom &amp; Pernyataan Kategori
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setCategories(['Benar', 'Salah'])}
                    className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium whitespace-nowrap"
                  >
                    Benar / Salah
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategories(['Sesuai', 'Tidak Sesuai'])}
                    className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium whitespace-nowrap"
                  >
                    Sesuai / Tidak Sesuai
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cat-0" className="block text-[11px] font-semibold mb-1">
                    Label Kategori 1
                  </label>
                  <input
                    id="cat-0"
                    type="text"
                    required
                    value={categories[0]}
                    onChange={(e) => setCategories([e.target.value, categories[1]])}
                    className="w-full px-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label htmlFor="cat-1" className="block text-[11px] font-semibold mb-1">
                    Label Kategori 2
                  </label>
                  <input
                    id="cat-1"
                    type="text"
                    required
                    value={categories[1]}
                    onChange={(e) => setCategories([categories[0], e.target.value])}
                    className="w-full px-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-2">
                {statements.map((stmt, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">
                        Pernyataan {idx + 1}
                      </span>
                      {statements.length > 2 && (
                        <button
                          type="button"
                          onClick={() =>
                            setStatements((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Hapus pernyataan ${idx + 1}`}
                          className="text-rose-500 hover:text-rose-600 text-xs"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      required
                      aria-label={`Teks pernyataan ${idx + 1}`}
                      value={stmt.text}
                      onChange={(e) => {
                        const val = e.target.value;
                        setStatements((prev) =>
                          prev.map((s, i) => (i === idx ? { ...s, text: val } : s))
                        );
                      }}
                      placeholder={`Tuliskan pernyataan ${idx + 1}...`}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                    <div className="flex items-center gap-2 pt-0.5">
                      <span className="text-[11px] text-slate-500">Kunci:</span>
                      {[0, 1].map((catIdx) => (
                        <button
                          key={catIdx}
                          type="button"
                          onClick={() =>
                            setStatements((prev) =>
                              prev.map((s, i) =>
                                i === idx ? { ...s, answer: catIdx as 0 | 1 } : s
                              )
                            )
                          }
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                            stmt.answer === catIdx
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {categories[catIdx] || `Kategori ${catIdx + 1}`}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {statements.length < 6 && (
                  <button
                    type="button"
                    onClick={() =>
                      setStatements((prev) => [...prev, { text: '', answer: 0 }])
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Pernyataan</span>
                  </button>
                )}
              </div>
            </div>
          )}

          <div>
            <label htmlFor="q-explanation" className="block text-xs font-semibold mb-1">
              Pembahasan Singkat
            </label>
            <textarea
              id="q-explanation"
              rows={2}
              required
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Jelaskan alasan jawaban benar..."
              className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
            />
          </div>
        </form>

        {/* Sticky Footer */}
        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2 shrink-0 bg-white dark:bg-slate-900">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
          >
            Batal
          </button>
          <button
            type="submit"
            form="question-editor-form"
            disabled={saving || uploadingImage}
            className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-xs font-bold whitespace-nowrap"
          >
            {saving ? 'Menyimpan...' : isEditing ? 'Simpan Perubahan' : 'Simpan Soal'}
          </button>
        </div>
      </div>
    </div>
  );
}
