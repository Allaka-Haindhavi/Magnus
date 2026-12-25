import React, { useState } from 'react';
import { X } from 'lucide-react';
import ContentHeader from '../../components/ContentHeader';

const TABS = [
  { id: 'links', label: 'Links' },
  { id: 'labels', label: 'Labels' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'alerts', label: 'Alerts' },
  { id: 'progress', label: 'Progress Bars' },
];

const INITIAL_ALERTS = [
  {
    id: 'success',
    bg: '#00a65a',
    strong: 'Success!',
    text: 'Indicates a successful or positive action.',
  },
  {
    id: 'info',
    bg: '#00c0ef',
    strong: 'Info!',
    text: 'Indicates a neutral informative change or action.',
  },
  {
    id: 'warning',
    bg: '#f39c12',
    strong: 'Warning!',
    text: 'Indicates a warning that might need attention.',
  },
  {
    id: 'danger',
    bg: '#dd4b39',
    strong: 'Danger!',
    text: 'Indicates a dangerous or potentially negative action.',
  },
];

export default function CssPropertiesPage() {
  const [activeTab, setActiveTab] = useState('links');
  const [dismissedAlerts, setDismissedAlerts] = useState([]);

  const visibleAlerts = INITIAL_ALERTS.filter((a) => !dismissedAlerts.includes(a.id));

  const handleDismiss = (id) => {
    setDismissedAlerts((prev) => [...prev, id]);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'alerts' && dismissedAlerts.length === INITIAL_ALERTS.length) {
      setDismissedAlerts([]);
    }
  };

  return (
    <>
      <ContentHeader
        title="CSS Properties"
        breadcrumbs={[{ label: 'More' }, { label: 'CSS Properties' }]}
      />
      <section className="magnus-content">
        <div className="magnus-nav-tabs-custom">
          <ul className="magnus-nav-tabs" role="tablist">
            {TABS.map((tab) => (
              <li
                key={tab.id}
                className={activeTab === tab.id ? 'active' : ''}
                role="presentation"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => handleTabChange(tab.id)}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="magnus-tab-content" role="tabpanel">
            {/* Links */}
            {activeTab === 'links' && (
              <div className="d-flex flex-wrap justify-content-center gap-5 py-5">
                <a
                  href="#blocked"
                  onClick={(e) => e.preventDefault()}
                  className="fw-semibold fs-5"
                  style={{ color: '#dd4b39' }}
                  title="No navigation (blocked link)"
                >
                  Link 1
                </a>
                <a
                  href="https://www.google.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="fw-semibold fs-5"
                  style={{ color: '#3c8dbc' }}
                >
                  Link 2
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="fw-semibold fs-5"
                  style={{ color: '#00a65a' }}
                >
                  Link 3
                </a>
                <a
                  href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Status"
                  target="_blank"
                  rel="noreferrer"
                  className="fw-semibold fs-5"
                  style={{ color: '#f39c12' }}
                >
                  Link 4
                </a>
              </div>
            )}

            {/* Labels */}
            {activeTab === 'labels' && (
              <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 py-5">
                <span className="magnus-label label-default fs-6 px-3 py-2">Default</span>
                <span className="magnus-label label-primary fs-6 px-3 py-2">Primary</span>
                <span className="magnus-label label-success fs-6 px-3 py-2">Success</span>
                <span className="magnus-label label-info fs-6 px-3 py-2">Info</span>
                <span className="magnus-label label-warning fs-6 px-3 py-2">Warning</span>
                <span className="magnus-label label-danger fs-6 px-3 py-2">Danger</span>
              </div>
            )}

            {/* Buttons */}
            {activeTab === 'buttons' && (
              <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 py-5">
                <button type="button" className="btn-magnus btn-magnus-default">
                  Default
                </button>
                <button type="button" className="btn-magnus btn-magnus-primary">
                  Primary
                </button>
                <button type="button" className="btn-magnus btn-magnus-success">
                  Success
                </button>
                <button type="button" className="btn-magnus btn-magnus-info">
                  Info
                </button>
                <button type="button" className="btn-magnus btn-magnus-warning">
                  Warning
                </button>
                <button type="button" className="btn-magnus btn-magnus-danger">
                  Danger
                </button>
              </div>
            )}

            {/* Alerts */}
            {activeTab === 'alerts' && (
              <div className="py-2" style={{ maxWidth: '720px', margin: '0 auto' }}>
                {visibleAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="d-flex align-items-center justify-content-between text-white px-3 py-3 mb-3 rounded-1"
                    style={{ backgroundColor: alert.bg }}
                    role="alert"
                  >
                    <span>
                      <strong>{alert.strong}</strong> {alert.text}
                    </span>
                    <button
                      type="button"
                      aria-label={`Dismiss ${alert.strong} alert`}
                      onClick={() => handleDismiss(alert.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#fff',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        opacity: 0.85,
                      }}
                    >
                      <X size={18} />
                    </button>
                  </div>
                ))}
                {visibleAlerts.length === 0 && (
                  <div className="text-center py-4 text-muted">
                    <p className="mb-3">All alerts have been dismissed.</p>
                    <button
                      type="button"
                      className="btn-magnus btn-magnus-primary btn-magnus-sm"
                      onClick={() => setDismissedAlerts([])}
                    >
                      Restore Alerts
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Progress Bars */}
            {activeTab === 'progress' && (
              <div className="py-2" style={{ maxWidth: '720px', margin: '0 auto' }}>
                <div className="magnus-progress">
                  <div
                    className="magnus-progress-bar bg-success"
                    role="progressbar"
                    style={{ width: '40%' }}
                    aria-valuenow={40}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    40% Complete (success)
                  </div>
                </div>
                <div className="magnus-progress">
                  <div
                    className="magnus-progress-bar bg-info"
                    role="progressbar"
                    style={{ width: '20%' }}
                    aria-valuenow={20}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    20% Complete
                  </div>
                </div>
                <div className="magnus-progress">
                  <div
                    className="magnus-progress-bar bg-warning"
                    role="progressbar"
                    style={{ width: '60%' }}
                    aria-valuenow={60}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    60% Complete (warning)
                  </div>
                </div>
                <div className="magnus-progress">
                  <div
                    className="magnus-progress-bar bg-danger"
                    role="progressbar"
                    style={{ width: '80%' }}
                    aria-valuenow={80}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    80% Complete (danger)
                  </div>
                </div>

                <h6 className="mt-4 mb-2 text-muted fw-semibold">Segmented Progress Bar</h6>
                <div className="magnus-progress mb-0">
                  <div
                    className="magnus-progress-bar bg-success"
                    style={{ width: '35%' }}
                    role="progressbar"
                    aria-label="Free Space"
                  >
                    Free Space
                  </div>
                  <div
                    className="magnus-progress-bar bg-warning"
                    style={{ width: '20%' }}
                    role="progressbar"
                    aria-label="Warning"
                  >
                    Warning
                  </div>
                  <div
                    className="magnus-progress-bar bg-danger"
                    style={{ width: '15%' }}
                    role="progressbar"
                    aria-label="Danger"
                  >
                    Danger
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
