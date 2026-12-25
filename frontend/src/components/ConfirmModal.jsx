import React from 'react';
import { X } from 'lucide-react';

export default function ConfirmModal({
  isOpen,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmVariant = 'danger',
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      role="dialog"
      style={{ backgroundColor: 'rgba(0,0,0,0.48)', zIndex: 1080 }}
      onClick={onCancel}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        role="document"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content" style={{ borderRadius: '3px', border: 'none' }}>
          <div
            className="modal-header text-white py-2 px-3"
            style={{
              backgroundColor: confirmVariant === 'danger' ? '#dd4b39' : '#3c8dbc',
              borderTopLeftRadius: '3px',
              borderTopRightRadius: '3px',
            }}
          >
            <h5 className="modal-title fs-6 mb-0">{title}</h5>
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                display: 'inline-flex',
              }}
            >
              <X size={18} />
            </button>
          </div>
          <div className="modal-body py-3 px-3">
            <p className="mb-0">{message}</p>
          </div>
          <div className="modal-footer py-2 px-3">
            <button type="button" className="btn-magnus btn-magnus-default" onClick={onCancel}>
              {cancelText}
            </button>
            <button
              type="button"
              className={`btn-magnus btn-magnus-${confirmVariant}`}
              onClick={onConfirm}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
