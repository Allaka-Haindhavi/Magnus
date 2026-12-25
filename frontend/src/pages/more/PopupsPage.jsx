import React, { useState } from 'react';
import { X } from 'lucide-react';
import ContentHeader from '../../components/ContentHeader';
import AlertBanner from '../../components/AlertBanner';

export default function PopupsPage() {
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });
  const [showInWindowModal, setShowInWindowModal] = useState(false);

  const openPopupWindow = (url, name, width = 760, height = 520) => {
    const left = Math.max(0, window.screenX + (window.outerWidth - width) / 2);
    const top = Math.max(0, window.screenY + (window.outerHeight - height) / 2);
    const features = `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`;
    const popup = window.open(url, name, features);
    if (!popup || popup.closed || typeof popup.closed === 'undefined') {
      setStatusMessage({
        type: 'warning',
        text: 'Popup was blocked by your browser. Please allow popups for localhost and try again.',
      });
      return null;
    }
    popup.focus();
    return popup;
  };

  const handlePopupOne = () => {
    const win = openPopupWindow('https://www.google.com', 'MagnusPopupOne');
    if (win) {
      setStatusMessage({ type: 'info', text: 'Opened Popup One (Google) in a popup window.' });
    }
  };

  const handlePopupTwo = () => {
    const win = openPopupWindow('https://www.tutorialspoint.com', 'MagnusPopupTwo');
    if (win) {
      setStatusMessage({
        type: 'info',
        text: 'Opened Popup Two (TutorialsPoint) in a popup window.',
      });
    }
  };

  const handlePopupThree = () => {
    const win = openPopupWindow('https://www.tutorialsteacher.com', 'MagnusPopupThree');
    if (win) {
      setStatusMessage({
        type: 'info',
        text: 'Opened Popup Three (TutorialTeacher) in a popup window.',
      });
    }
  };

  const handlePopupDuplicate = () => {
    const uniqueSuffix = Date.now();
    const w1 = openPopupWindow('https://www.tutorialspoint.com', `PopupDupA_${uniqueSuffix}`, 620, 440);
    const w2 = openPopupWindow('https://www.tutorialsteacher.com', `PopupDupB_${uniqueSuffix}`, 620, 440);
    if (w1 || w2) {
      setStatusMessage({
        type: 'info',
        text: 'Opened duplicate popup windows. If only one appeared, check your browser popup blocker.',
      });
    }
  };

  const handleDuplicateTab = () => {
    const newTab = window.open(window.location.href, '_blank');
    if (!newTab) {
      setStatusMessage({
        type: 'warning',
        text: 'New tab was blocked by your browser. Please allow popups/tabs for this site.',
      });
    } else {
      newTab.opener = null;
      setStatusMessage({ type: 'info', text: 'Opened current page in a new browser tab.' });
    }
  };

  const handleAlertBox = () => {
    window.alert('This is an alert Box!');
    setStatusMessage({ type: 'info', text: 'Alert Box was displayed and acknowledged.' });
  };

  const handleConfirmBox = () => {
    const confirmed = window.confirm('Confirm Message Box');
    setStatusMessage({
      type: confirmed ? 'success' : 'warning',
      text: confirmed
        ? 'Confirm Box result: You clicked OK.'
        : 'Confirm Box result: You clicked Cancel.',
    });
  };

  const handlePromptBox = () => {
    const input = window.prompt('Enter your name', 'JALA Academy- A Place to Find your Dream Job');
    if (input === null) {
      setStatusMessage({ type: 'warning', text: 'Prompt Box cancelled by user.' });
    } else {
      setStatusMessage({
        type: 'success',
        text: `Prompt Box input received: "${input || '(empty)'}"`,
      });
    }
  };

  const buttons = [
    { label: 'Popup One', onClick: handlePopupOne },
    { label: 'Popup Two', onClick: handlePopupTwo },
    { label: 'Popup Three', onClick: handlePopupThree },
    { label: 'Popup Duplicate', onClick: handlePopupDuplicate },
    { label: 'Duplicate Tab', onClick: handleDuplicateTab },
    { label: 'In Window Popup', onClick: () => setShowInWindowModal(true) },
    { label: 'Alert Box', onClick: handleAlertBox },
    { label: 'Confirm Box', onClick: handleConfirmBox },
    { label: 'Prompt Box', onClick: handlePromptBox },
  ];

  return (
    <>
      <ContentHeader
        title="Popup"
        breadcrumbs={[{ label: 'More' }, { label: 'Popups' }]}
      />
      <section className="magnus-content">
        <div className="magnus-nav-tabs-custom">
          <ul className="magnus-nav-tabs">
            <li className="active">
              <button type="button">Popups</button>
            </li>
          </ul>
          <div className="magnus-tab-content">
            <AlertBanner
              type={statusMessage.type}
              message={statusMessage.text}
              onClose={() => setStatusMessage({ type: '', text: '' })}
            />

            <div className="row g-3 mt-1">
              {buttons.map((btn) => (
                <div key={btn.label} className="col-12 col-sm-6 col-md-4">
                  <button
                    type="button"
                    className="btn-magnus btn-magnus-primary w-100 py-2"
                    onClick={btn.onClick}
                  >
                    {btn.label}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* In-Window Modal Popup */}
      {showInWindowModal && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: 'rgba(0,0,0,0.48)', zIndex: 1080 }}
          onClick={() => setShowInWindowModal(false)}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            role="document"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content" style={{ borderRadius: '3px', border: 'none' }}>
              <div
                className="modal-header text-white py-2 px-3"
                style={{ backgroundColor: '#3c8dbc' }}
              >
                <h5 className="modal-title fs-6 mb-0">Popup One</h5>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setShowInWindowModal(false)}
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
              <div className="modal-body p-3">
                <p className="mb-2 fw-semibold">
                  Popup One: Welcome to the In-Window Modal Popup!
                </p>
                <p className="text-muted mb-0">
                  Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac
                  facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac,
                  vestibulum at eros.
                </p>
              </div>
              <div className="modal-footer py-2 px-3">
                <button
                  type="button"
                  className="btn-magnus btn-magnus-danger"
                  onClick={() => setShowInWindowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
