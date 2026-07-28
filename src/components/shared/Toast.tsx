import { Icon } from '@iconify/react';
import { useApp } from 'src/context/AppContext';

// ===========================|| Floating Toast ||=========================== //
// Bottom-right toast. Reads global toast state from AppContext.
// Renders nothing when invisible so it never occupies layout.

const Toast = () => {
  const { toast, hideToast } = useApp();

  if (!toast.visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white border border-gray-100 rounded-xl p-4 shadow-xl flex items-center justify-between gap-4 min-w-[320px] transition-all duration-300">
      <div className="flex items-center gap-3">
        <Icon
          icon="solar:check-circle-linear"
          className="text-emerald-500"
          height={22}
        />
        <span className="text-sm font-medium text-gray-800">
          {toast.message}
        </span>
      </div>
      <button
        type="button"
        onClick={hideToast}
        aria-label="Close notification"
        className="text-gray-400 hover:text-gray-600 transition-colors"
      >
        <Icon icon="solar:close-circle-linear" height={20} />
      </button>
    </div>
  );
};

export default Toast;
