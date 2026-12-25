import React, { useState } from 'react';
import ContentHeader from '../../components/ContentHeader';

const TABS = [
  { id: 'working', label: 'Working Links' },
  { id: 'broken', label: 'Broken Links' },
  { id: 'images', label: 'Image Links' },
  { id: 'status', label: 'Status Codes' },
];

const STATUS_CODES = [
  {
    code: '200',
    color: '#00a65a',
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/200',
  },
  {
    code: '301',
    color: '#3c8dbc',
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/301',
  },
  {
    code: '404',
    color: '#f39c12',
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/404',
  },
  {
    code: '500',
    color: '#dd4b39',
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/500',
  },
];

function GoogleBadge() {
  return (
    <svg viewBox="0 0 180 64" width="160" height="58" role="img" aria-label="Google">
      <rect width="180" height="64" rx="6" fill="#fff" stroke="#d2d6de" />
      <text x="90" y="42" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="700">
        <tspan fill="#4285F4">G</tspan>
        <tspan fill="#EA4335">o</tspan>
        <tspan fill="#FBBC05">o</tspan>
        <tspan fill="#4285F4">g</tspan>
        <tspan fill="#34A853">l</tspan>
        <tspan fill="#EA4335">e</tspan>
      </text>
    </svg>
  );
}

function LinkedInBadge() {
  return (
    <svg viewBox="0 0 180 64" width="160" height="58" role="img" aria-label="LinkedIn">
      <rect width="180" height="64" rx="6" fill="#0A66C2" />
      <text x="90" y="41" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="26" fontWeight="700" fill="#ffffff">
        Linked
        <tspan fontWeight="800">in</tspan>
      </text>
    </svg>
  );
}

function JalaBadge() {
  return (
    <svg viewBox="0 0 210 64" width="186" height="58" role="img" aria-label="JALA Technologies">
      <rect width="210" height="64" rx="6" fill="#3c8dbc" />
      <text x="105" y="31" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="700" fill="#ffffff">
        JALA
      </text>
      <text x="105" y="49" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="400" fill="#e8f4fb">
        Technologies
      </text>
    </svg>
  );
}

export default function LinksPage() {
  const [activeTab, setActiveTab] = useState('working');

  return (
    <>
      <ContentHeader
        title="Links"
        breadcrumbs={[{ label: 'More' }, { label: 'Links' }]}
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
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="magnus-tab-content text-center py-5" role="tabpanel">
            {activeTab === 'working' && (
              <div className="d-flex flex-wrap justify-content-center gap-5">
                <a
                  href="/api/links/broken/unavailable"
                  target="_blank"
                  rel="noreferrer"
                  className="fw-semibold fs-5"
                  style={{ color: '#dd4b39' }}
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
                  href="https://jalatechnologies.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="fw-semibold fs-5"
                  style={{ color: '#00a65a' }}
                >
                  Link 3
                </a>
              </div>
            )}

            {activeTab === 'broken' && (
              <div className="d-flex flex-wrap justify-content-center gap-5">
                <a
                  href="/api/links/broken/1"
                  target="_blank"
                  rel="noreferrer"
                  className="fw-semibold fs-5"
                  style={{ color: '#dd4b39' }}
                >
                  Link 1
                </a>
                <a
                  href="/api/links/broken/2"
                  target="_blank"
                  rel="noreferrer"
                  className="fw-semibold fs-5"
                  style={{ color: '#3c8dbc' }}
                >
                  Link 2
                </a>
                <a
                  href="/api/links/broken/3"
                  target="_blank"
                  rel="noreferrer"
                  className="fw-semibold fs-5"
                  style={{ color: '#00a65a' }}
                >
                  Link 3
                </a>
              </div>
            )}

            {activeTab === 'images' && (
              <div className="d-flex flex-wrap justify-content-center align-items-center gap-4">
                <a
                  href="https://www.google.com/"
                  target="_blank"
                  rel="noreferrer"
                  title="Open Google"
                  className="d-inline-block"
                >
                  <GoogleBadge />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  title="Open LinkedIn"
                  className="d-inline-block"
                >
                  <LinkedInBadge />
                </a>
                <a
                  href="https://jalatechnologies.com/"
                  target="_blank"
                  rel="noreferrer"
                  title="Open JALA Technologies"
                  className="d-inline-block"
                >
                  <JalaBadge />
                </a>
              </div>
            )}

            {activeTab === 'status' && (
              <div className="d-flex flex-wrap justify-content-center gap-5">
                {STATUS_CODES.map((item) => (
                  <a
                    key={item.code}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="fw-bold fs-4 text-decoration-underline"
                    style={{ color: item.color }}
                  >
                    {item.code}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
