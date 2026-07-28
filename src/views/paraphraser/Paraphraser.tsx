import { useState, useEffect, useRef } from 'react';
import {
  IconCopy,
  IconDownload,
  IconRefresh,
  IconTrash,
  IconLoader2,
  IconRotateClockwise,
  IconSparkles,
} from '@tabler/icons-react';
import ModeTabBar, { MODES, OVERFLOW_MODES } from 'src/components/tools/ModeTabBar';
import LanguagePicker from 'src/components/tools/LanguagePicker';

type LangCode = 'id' | 'en';

const SLIDER_LABELS: Record<LangCode, Record<number, string>> = {
  id: { 1: 'Rendah', 2: 'Rendah', 3: 'Sedang', 4: 'Tinggi', 5: 'Tinggi' },
  en: { 1: 'Low', 2: 'Low', 3: 'Medium', 4: 'High', 5: 'High' },
};

interface OutputSegment {
  text: string;
  isHighlighted: boolean;
}

const Paraphraser = () => {
  // State
  const [lang, setLang] = useState<LangCode>('id');
  const [mode, setMode] = useState('standard');
  const [synonymLevel, setSynonymLevel] = useState(3);
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [srAnnouncement, setSrAnnouncement] = useState('');
  const [outputSegments, setOutputSegments] = useState<OutputSegment[]>([]);
  const outputRef = useRef<HTMLDivElement>(null);

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const outputWordCount = outputText.trim() ? outputText.trim().split(/\s+/).length : 0;

  // Keyboard shortcut: Ctrl+Enter
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (inputText.trim() && !isLoading) {
          handleParaphrase();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [inputText, isLoading]);

  // Update document lang
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Paraphrase handler
  const handleParaphrase = () => {
    if (!inputText.trim() || isLoading) return;
    setIsLoading(true);
    setSrAnnouncement('');

    // ponytail: placeholder API, wire real service when available
    setTimeout(() => {
      const mockSegments: OutputSegment[] = inputText
        .split(' ')
        .map((word, i) => ({
          text: word + ' ',
          isHighlighted: i % 3 === 0, // Highlight every 3rd word for demo
        }));
      setOutputSegments(mockSegments);
      setOutputText(inputText);
      setIsLoading(false);
      setSrAnnouncement(lang === 'id' ? 'Parafrase selesai.' : 'Paraphrase complete.');
      outputRef.current?.focus();
    }, 400);
  };

  // Copy output
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
    } catch {
      // Silently fail
    }
  };

  // Clear output
  const handleClearOutput = () => {
    setOutputText('');
    setOutputSegments([]);
  };

  // Handle word click (for synonym suggestions)
  const handleWordClick = (word: string, index: number) => {
    // ponytail: placeholder for synonym panel, implement when API wired
    console.log('Word clicked:', word, 'at index:', index);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Skip link */}
      <a
        href="#paraphraser-input"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:shadow-lg"
      >
        {lang === 'id' ? 'Langsung ke area input' : 'Skip to input'}
      </a>

      {/* SR announcement */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {srAnnouncement}
      </div>

      {/* 1. GLOBAL WRAPPER */}
      <div className="flex flex-col h-full overflow-hidden">

        {/* 2. TOP ACTION BAR (Sticky) */}
        <div className="flex-none bg-white border-b border-slate-200">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Mode Tabs */}
            <div className="flex items-center">
              <ModeTabBar
                modes={[...MODES, ...OVERFLOW_MODES]}
                activeMode={mode}
                onModeChange={setMode}
                lang={lang}
              />
            </div>

            {/* Language Selector */}
            <div className="flex-shrink-0 relative">
              <LanguagePicker value={lang} onChange={setLang} />
            </div>
          </div>
        </div>

        {/* 3. SPLIT-SCREEN CANVAS */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 overflow-hidden">

          {/* INPUT CARD */}
          <div className="flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm h-full">
            {/* 4. INTERNAL SCROLLING TEXT AREA */}
            <div className="flex-1 overflow-y-auto p-5 min-h-0">
              <textarea
                id="paraphraser-input"
                lang={lang}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  lang === 'id' ? 'Ketik atau tempel teks di sini...' : 'Type or paste your text here...'
                }
                className="w-full h-full min-h-[500px] resize-none outline-none text-slate-800 text-lg leading-relaxed border-none bg-transparent placeholder:text-slate-500 focus:outline-none focus:ring-0 focus:ring-offset-0 focus:shadow-none"
                aria-label={lang === 'id' ? 'Area input teks' : 'Text input area'}
                aria-multiline="true"
                style={{ boxShadow: 'none' }}
              />
            </div>

            {/* 6. STICKY FOOTER - INPUT */}
            <div className="flex-none flex items-center justify-between p-4 border-t border-slate-100 bg-white">
              {/* Left: Word count */}
              <div className="flex items-center gap-4">
                <span
                  className={`text-slate-600 text-sm font-medium tabular-nums ${
                    wordCount > 1000 ? 'text-rose-600' : wordCount > 800 ? 'text-amber-600' : ''
                  }`}
                  aria-live="polite"
                  aria-label={`${wordCount} ${lang === 'id' ? 'kata' : 'words'}`}
                >
                  {wordCount} {lang === 'id' ? 'kata' : 'words'}
                </span>

                {/* Creativity slider */}
                <div className="flex items-center gap-2" aria-label={lang === 'id' ? 'Perubahan kata' : 'Word changes'}>
                  <span className="text-xs text-slate-600 font-medium">
                    {lang === 'id' ? 'Perubahan:' : 'Changes:'}
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={synonymLevel}
                    onChange={(e) => setSynonymLevel(Number(e.target.value))}
                    className="w-24 accent-indigo-600 cursor-pointer hover:ring-4 hover:ring-indigo-100/50 cursor-grab active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 focus-visible:outline-none"
                    aria-label={lang === 'id' ? 'Tingkat perubahan kata' : 'Word change level'}
                    aria-valuemin={1}
                    aria-valuemax={5}
                    aria-valuenow={synonymLevel}
                    aria-valuetext={SLIDER_LABELS[lang][synonymLevel]}
                  />
                  <span className="text-xs font-semibold text-slate-700 min-w-[45px]" aria-live="polite">
                    {SLIDER_LABELS[lang][synonymLevel]}
                  </span>
                </div>
              </div>

              {/* Right: Primary Paraphrase Button */}
              <button
                type="button"
                onClick={handleParaphrase}
                disabled={!inputText.trim() || isLoading}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none"
                aria-label={lang === 'id' ? 'Mulai parafrase (Ctrl+Enter)' : 'Start paraphrase (Ctrl+Enter)'}
                aria-busy={isLoading}
              >
                {isLoading ? (
                  <>
                    <IconLoader2 size={16} className="animate-spin" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Memproses...' : 'Processing...'}</span>
                  </>
                ) : (
                  <>
                    <IconRotateClockwise size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{lang === 'id' ? 'Parafrase' : 'Paraphrase'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* OUTPUT CARD */}
          <div className="flex flex-col bg-white border-x border-b border-slate-200 rounded-b-2xl shadow-sm h-full">
            {/* Output Header */}
            <div className="flex-none flex items-center justify-between px-5 py-3 border-b border-slate-200 rounded-t-2xl bg-white">
              <div className="flex items-center gap-2">
                <IconSparkles size={16} className="text-teal-600" strokeWidth={2} aria-hidden="true" />
                <span className="text-sm font-semibold text-slate-800">
                  {lang === 'id' ? 'Hasil Parafrase' : 'Paraphrase Result'}
                </span>
              </div>
              {outputText && (
                <span className="text-xs font-semibold text-slate-600 tabular-nums" aria-live="polite">
                  {outputWordCount} {lang === 'id' ? 'kata' : 'words'}
                </span>
              )}
            </div>

            {/* 4. INTERNAL SCROLLING OUTPUT AREA */}
            <div className="flex-1 overflow-y-auto p-5 min-h-0" ref={outputRef} tabIndex={-1}>
              {/* STATE 1: empty */}
              {!outputText && !isLoading && (
                <div
                  className="flex flex-col items-center justify-center h-full min-h-[500px] gap-3 text-center"
                  role="status"
                  aria-label={lang === 'id' ? 'Belum ada hasil' : 'No output yet'}
                >
                  <IconSparkles size={32} className="text-slate-200" strokeWidth={1} aria-hidden="true" />
                  <p className="text-sm text-slate-500">
                    {lang === 'id' ? 'Hasil parafrase akan muncul di sini' : 'Your paraphrased text will appear here'}
                  </p>
                </div>
              )}

              {/* STATE 2: loading skeleton */}
              {isLoading && (
                <div
                  className="space-y-3 pt-1 animate-pulse"
                  aria-busy="true"
                  aria-label={lang === 'id' ? 'Memproses' : 'Processing'}
                >
                  {[100, 88, 94, 76, 82, 90, 60].map((w, i) => (
                    <div key={i} className="h-4 bg-slate-100 rounded-lg" style={{ width: `${w}%` }} />
                  ))}
                </div>
              )}

              {/* STATE 3: has output */}
              {outputText && !isLoading && (
                <div
                  lang={lang}
                  className="text-lg text-slate-800 leading-relaxed"
                  aria-live="polite"
                  aria-atomic="false"
                >
                  {outputSegments.map((segment, i) =>
                    segment.isHighlighted ? (
                      <span
                        key={i}
                        role="button"
                        tabIndex={0}
                        aria-haspopup="listbox"
                        aria-label={`${segment.text} — ${lang === 'id' ? 'klik untuk sinonim lain' : 'click for synonyms'}`}
                        className="bg-teal-100 text-slate-900 border-b-2 border-dashed border-teal-500 rounded px-1 cursor-pointer hover:bg-teal-200 transition-colors focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-1 focus-visible:rounded"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleWordClick(segment.text, i);
                          }
                        }}
                        onClick={() => handleWordClick(segment.text, i)}
                      >
                        {segment.text}
                      </span>
                    ) : (
                      <span key={i}>{segment.text}</span>
                    )
                  )}
                </div>
              )}
            </div>

            {/* 6. STICKY FOOTER - OUTPUT */}
            {outputText && !isLoading && (
              <div className="flex-none flex items-center justify-between p-4 border-t border-slate-100 bg-white">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-1 focus-visible:outline-none"
                    aria-label={lang === 'id' ? 'Salin hasil' : 'Copy result'}
                  >
                    <IconCopy size={14} aria-hidden="true" />
                    {lang === 'id' ? 'Salin' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={handleParaphrase}
                    className="text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-1 focus-visible:outline-none"
                    aria-label={lang === 'id' ? 'Coba ulang' : 'Retry'}
                  >
                    <IconRefresh size={14} aria-hidden="true" />
                    {lang === 'id' ? 'Ulang' : 'Retry'}
                  </button>
                  <button
                    type="button"
                    onClick={handleClearOutput}
                    className="text-slate-600 hover:text-rose-600 hover:bg-rose-50 p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-1 focus-visible:outline-none"
                    aria-label={lang === 'id' ? 'Hapus hasil' : 'Clear output'}
                  >
                    <IconTrash size={14} aria-hidden="true" />
                    {lang === 'id' ? 'Hapus' : 'Clear'}
                  </button>
                </div>
                <button
                  type="button"
                  className="text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-1 focus-visible:outline-none"
                  aria-label={lang === 'id' ? 'Ekspor hasil' : 'Export result'}
                >
                  <IconDownload size={14} aria-hidden="true" />
                  {lang === 'id' ? 'Ekspor' : 'Export'}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Paraphraser;
