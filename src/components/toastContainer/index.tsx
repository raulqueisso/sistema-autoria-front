// components/ToastContainer.tsx
'use client'

import { useToast } from '@/lib/contexts/ToastContext';
import { useEffect } from 'react'
import styles from './toast.module.css'

type ToastType = 'success' | 'error' | 'warning' | 'info'
interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}
export function ToastContainer() {
  const { toasts, removeToast } = useToast()

  return (
    <div className={styles.toastContainer}>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  )
}

function ToastItem({ toast, onClose }: { toast: Toast, onClose: () => void }) {
  useEffect(() => {
    if (toast.duration) {
      const timer = setTimeout(onClose, toast.duration)
      return () => clearTimeout(timer)
    }
  }, [toast.duration, onClose])

  return (
    <div className={`${styles.toast} ${styles[toast.type]}`}>
      <div className={styles.message}>{toast.message}</div>
      <button className={styles.closeButton} onClick={onClose} aria-label="Fechar">
        &times;
      </button>
    </div>
  )
}