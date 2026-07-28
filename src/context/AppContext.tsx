import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  ReactNode,
} from 'react';

// ===========================|| App Context ||=========================== //
// Global state framework for AI-Rewrite Pro.
// Currently owns:
//   - Toast notifications (showToast / hideToast) with auto-dismiss.
//   - Paraphraser input/output text (plumbing for the next phase tool UI).
// Add future cross-tool state (e.g. documents, credits) here.

export interface ToastState {
  message: string;
  visible: boolean;
}

export interface AppContextValue {
  // Toast
  toast: ToastState;
  showToast: (message: string) => void;
  hideToast: () => void;
  // Paraphraser (next-phase integration)
  inputText: string;
  setInputText: (value: string) => void;
  outputText: string;
  setOutputText: (value: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const TOAST_AUTO_DISMISS_MS = 4000;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [toast, setToast] = useState<ToastState>({
    message: '',
    visible: false,
  });
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');

  // Keep a ref to the pending timeout so we can clear it on re-show / unmount.
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hideToast = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  const showToast = useCallback(
    (message: string) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setToast({ message, visible: true });
      timeoutRef.current = setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
        timeoutRef.current = null;
      }, TOAST_AUTO_DISMISS_MS);
    },
    [],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      toast,
      showToast,
      hideToast,
      inputText,
      setInputText,
      outputText,
      setOutputText,
    }),
    [toast, showToast, hideToast, inputText, outputText],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
};

export default AppContext;
