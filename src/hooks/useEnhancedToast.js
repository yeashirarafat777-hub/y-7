// Create src/hooks/useEnhancedToast.js
import toast from 'react-hot-toast'

export const useEnhancedToast = () => {
  const success = (message) => {
    toast.success(message, {
      style: {
        background: '#10B981',
        color: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      },
      iconTheme: {
        primary: '#fff',
        secondary: '#10B981',
      },
    })
  }

  const error = (message) => {
    toast.error(message, {
      style: {
        background: '#EF4444',
        color: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      },
      iconTheme: {
        primary: '#fff',
        secondary: '#EF4444',
      },
    })
  }

  const loading = (message) => {
    return toast.loading(message, {
      style: {
        background: '#3B82F6',
        color: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      },
    })
  }

  const dismiss = (toastId) => {
    toast.dismiss(toastId)
  }

  return { success, error, loading, dismiss }
}