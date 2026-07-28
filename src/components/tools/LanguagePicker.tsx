import { useState, useEffect, useRef } from 'react';
import { IconLanguage, IconChevronDown, IconCheck } from '@tabler/icons-react';

export interface LanguagePickerProps {
  value: 'id' | 'en';
  onChange: (lang: 'id' | 'en') => void;
}

const LANGUAGES = [
  { value: 'id', label: 'Bahasa Indonesia' },
  { value: 'en', label: 'English' },
] as const;

const LanguagePicker = ({ value, onChange }: LanguagePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const currentLabel = LANGUAGES.find((lang) => lang.value === value)?.label || '';

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen]);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        const panel = document.querySelector('[role="dialog"][aria-label="Pilih bahasa"]');
        if (panel && !panel.contains(e.target as Node)) {
          setIsOpen(false);
        }
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleSelect = (langValue: 'id' | 'en') => {
    onChange(langValue);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Trigger button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={`Pilih bahasa — saat ini ${currentLabel}`}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-100 transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 focus-visible:outline-none"
      >
        <IconLanguage size={14} aria-hidden="true" />
        {currentLabel}
        <IconChevronDown size={12} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {/* Picker panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-label="Pilih bahasa"
            aria-modal="true"
            className="absolute top-[calc(100%+4px)] right-0 bg-white shadow-2xl border border-slate-200 rounded-xl z-50 p-4 min-w-[240px]"
          >
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              {value === 'id' ? 'Bahasa tersedia' : 'Available languages'}
            </p>
            <div role="listbox" aria-label="Pilih bahasa" className="flex flex-col gap-1">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.value}
                  role="option"
                  aria-selected={value === lang.value}
                  onClick={() => handleSelect(lang.value as 'id' | 'en')}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors text-left w-full focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 focus-visible:outline-none ${
                    value === lang.value
                      ? 'bg-indigo-50 text-indigo-700 font-medium'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {lang.label}
                  {value === lang.value && <IconCheck size={14} className="text-indigo-500" aria-hidden="true" />}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 italic mt-3 pt-3 border-t border-slate-100">
              {value === 'id' ? 'Bahasa lain akan segera tersedia.' : 'More languages coming soon.'}
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguagePicker;
