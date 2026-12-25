import React from 'react';
import { X } from 'lucide-react';

export default function AlertBanner({ type = 'success', message, onClose }) {
  if (!message) return null;

  const classMap = {
    success: 'alert-success',
    error: 'alert-danger',
    danger: 'alert-danger',
    info: 'alert-info',
    warning: 'alert-warning',
  };

  return (
    <div
      className={`alert ${classMap[type] || 'alert-info'} d-flex align-items-center justify-content-between py-2 px-3 mb-3`}
      role="alert"
      style={{ borderRadius: '3px' }}
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'inherit',
            opacity: 0.75,
            cursor: 'pointer',
            padding: '0 0 0 12px',
            display: 'inline-flex',
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
