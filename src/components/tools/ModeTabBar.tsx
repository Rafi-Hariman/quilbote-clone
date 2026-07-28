import { useState } from 'react';
import { IconChevronDown } from '@tabler/icons-react';

export interface Mode {
  value: string;
  labelId: string;   // label Bahasa Indonesia
  labelEn: string;   // label English
}

export interface ModeTabBarProps {
  modes: Mode[];
  activeMode: string;
  onModeChange: (value: string) => void;
  lang: 'id' | 'en';
}

const MODES: Mode[] = [
  { value: 'standard', labelId: 'Standar', labelEn: 'Standard' },
  { value: 'fluency', labelId: 'Kelancaran', labelEn: 'Fluency' },
  { value: 'formal', labelId: 'Formal', labelEn: 'Formal' },
  { value: 'academic', labelId: 'Akademik', labelEn: 'Academic' },
  { value: 'creative', labelId: 'Kreatif', labelEn: 'Creative' },
];

const OVERFLOW_MODES: Mode[] = [
  { value: 'shorten', labelId: 'Persingkat', labelEn: 'Shorten' },
  { value: 'expand', labelId: 'Perluas', labelEn: 'Expand' },
];

const ModeTabBar = ({ activeMode, onModeChange, lang }: ModeTabBarProps) => {
  const [isOverflowOpen, setIsOverflowOpen] = useState(false);

  const handleArrowNav = (
    e: React.KeyboardEvent,
    currentIndex: number,
    totalTabs: number
  ) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % totalTabs;
      // Focus the button manually
      const buttons = e.currentTarget.parentElement?.querySelectorAll('button[role="tab"]');
      buttons?.[nextIndex]?.querySelector('button')?.dispatchEvent(new FocusEvent('focus'));
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
    }
    if (e.key === 'Home') {
      e.preventDefault();
    }
    if (e.key === 'End') {
      e.preventDefault();
    }
  };

  const handleModeClick = (modeValue: string) => {
    onModeChange(modeValue);
    setIsOverflowOpen(false);
  };

  const isOverflowModeActive = OVERFLOW_MODES.some(m => m.value === activeMode);

  return (
    <div className="flex items-center">
      {/* Main mode tabs */}
      <div
        role="tablist"
        aria-label={lang === 'id' ? 'Mode parafrase' : 'Paraphrase mode'}
        className="flex-none flex items-center border-b border-slate-200 overflow-x-auto scrollbar-none"
      >
        {MODES.map((mode, index) => (
          <button
            key={mode.value}
            role="tab"
            aria-selected={activeMode === mode.value}
            tabIndex={activeMode === mode.value ? 0 : -1}
            onClick={() => handleModeClick(mode.value)}
            onKeyDown={(e) => handleArrowNav(e, index, MODES.length)}
            className={`relative px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors rounded-t-lg focus-visible:outline-2 focus-visible:outline-indigo-500 focus-visible:outline-offset-[-2px] ${
              activeMode === mode.value
                ? 'text-indigo-600 font-semibold border-indigo-600 bg-white'
                : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-200'
            }`}
          >
            {lang === 'id' ? mode.labelId : mode.labelEn}
          </button>
        ))}
      </div>

      {/* Overflow "Lainnya/More" button */}
      <div className="relative ml-2 flex-none">
        <button
          type="button"
          onClick={() => setIsOverflowOpen(!isOverflowOpen)}
          aria-haspopup="menu"
          aria-expanded={isOverflowOpen}
          aria-label={
            isOverflowModeActive && activeMode
              ? `${lang === 'id' ? 'Mode saat ini' : 'Current mode'}: ${
                  OVERFLOW_MODES.find(m => m.value === activeMode)?.[lang === 'id' ? 'labelId' : 'labelEn']
                }`
              : lang === 'id'
              ? 'Mode lainnya'
              : 'More modes'
          }
          className={`flex items-center gap-1 px-5 py-3 text-sm font-medium border-b-2 transition-colors rounded-t-lg focus-visible:outline-2 focus-visible:outline-indigo-500 focus-visible:outline-offset-[-2px] ${
            isOverflowModeActive
              ? 'text-indigo-600 font-semibold border-indigo-600 bg-white'
              : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-200'
          }`}
        >
          {isOverflowModeActive && activeMode
            ? OVERFLOW_MODES.find(m => m.value === activeMode)?.[lang === 'id' ? 'labelId' : 'labelEn']
            : lang === 'id'
            ? 'Lainnya'
            : 'More'}
          <IconChevronDown size={14} className={`transition-transform ${isOverflowOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>

        {/* Overflow dropdown */}
        {isOverflowOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOverflowOpen(false)}
              aria-hidden="true"
            />
            <div
              role="menu"
              aria-label={lang === 'id' ? 'Mode lainnya' : 'More modes'}
              className="absolute top-full right-0 mt-1 bg-white border border-slate-100 rounded-xl shadow-xl z-50 overflow-hidden py-1 min-w-[130px]"
            >
              {OVERFLOW_MODES.map((mode) => (
                <button
                  key={mode.value}
                  role="menuitem"
                  onClick={() => handleModeClick(mode.value)}
                  className={`block w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 cursor-pointer transition-colors ${
                    activeMode === mode.value ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-700'
                  } focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 focus-visible:outline-none`}
                >
                  {lang === 'id' ? mode.labelId : mode.labelEn}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export { MODES, OVERFLOW_MODES };
export default ModeTabBar;
