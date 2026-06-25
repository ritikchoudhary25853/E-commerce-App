import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import ToastContainer from '../components/common/ToastContainer.jsx';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, message, type = 'success' }) => {
      const id = crypto.randomUUID();

      setToasts((currentToasts) => [...currentToasts, { id, title, message, type }]);
      window.setTimeout(() => removeToast(id), 3800);
    },
    [removeToast],
  );

  const value = useMemo(() => ({ showToast, removeToast }), [removeToast, showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }

  return context;
}
