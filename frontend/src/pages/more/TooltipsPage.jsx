import React, { useState } from 'react';
import { HelpCircle, Info } from 'lucide-react';
import ContentHeader from '../../components/ContentHeader';
import TooltipWrapper from '../../components/TooltipWrapper';

export default function TooltipsPage() {
  const [clicked, setClicked] = useState(false);

  const mainButtonTooltip = clicked
    ? 'Thank you for being here!'
    : 'You have not clicked this BUTTON yet. Please Click me and check the tooltip';

  return (
    <>
      <ContentHeader
        title="Tooltips"
        breadcrumbs={[{ label: 'More' }, { label: 'Tooltips' }]}
      />
      <section className="magnus-content">
        <div className="magnus-nav-tabs-custom">
          <ul className="magnus-nav-tabs">
            <li className="active">
              <button type="button">Tooltips</button>
            </li>
          </ul>
          <div className="magnus-tab-content">
            {/* Primary Magnus Tooltip Button */}
            <div className="text-center py-4 mb-4 border-bottom">
              <p className="text-muted mb-3">
                Hover over the button below, then click it and hover again to see the updated tooltip.
              </p>
              <TooltipWrapper text={mainButtonTooltip} position="bottom">
                <button
                  type="button"
                  className="btn-magnus btn-magnus-primary px-4 py-2"
                  onClick={() => setClicked(true)}
                >
                  Check the Tooltip Before You Click.
                </button>
              </TooltipWrapper>
            </div>

            {/* Four Directional Positions */}
            <h5 className="mb-3" style={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>
              Tooltip Positions (Buttons)
            </h5>
            <div className="d-flex flex-wrap gap-3 align-items-center mb-4 pb-3 border-bottom">
              <TooltipWrapper text="Tooltip displayed on Top" position="top">
                <button type="button" className="btn-magnus btn-magnus-primary">
                  Tooltip on Top
                </button>
              </TooltipWrapper>

              <TooltipWrapper text="Tooltip displayed on Bottom" position="bottom">
                <button type="button" className="btn-magnus btn-magnus-info">
                  Tooltip on Bottom
                </button>
              </TooltipWrapper>

              <TooltipWrapper text="Tooltip displayed on Left" position="left">
                <button type="button" className="btn-magnus btn-magnus-success">
                  Tooltip on Left
                </button>
              </TooltipWrapper>

              <TooltipWrapper text="Tooltip displayed on Right" position="right">
                <button type="button" className="btn-magnus btn-magnus-warning">
                  Tooltip on Right
                </button>
              </TooltipWrapper>
            </div>

            {/* Links, Icons & Input Fields */}
            <div className="row g-4">
              <div className="col-12 col-md-4">
                <h6 className="fw-semibold mb-2">Link Tooltip</h6>
                <TooltipWrapper
                  text="Visit JALA Technologies official website"
                  position="top"
                >
                  <a
                    href="https://jalatechnologies.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="fw-semibold"
                  >
                    Hover over this link
                  </a>
                </TooltipWrapper>
              </div>

              <div className="col-12 col-md-4">
                <h6 className="fw-semibold mb-2">Icon Tooltips</h6>
                <div className="d-flex align-items-center gap-3">
                  <TooltipWrapper text="Additional information tooltip" position="top">
                    <span
                      tabIndex={0}
                      style={{ color: '#3c8dbc', cursor: 'pointer', display: 'inline-flex' }}
                      aria-label="Info icon"
                    >
                      <Info size={22} />
                    </span>
                  </TooltipWrapper>
                  <TooltipWrapper text="Need help? Hover here for guidance" position="right">
                    <span
                      tabIndex={0}
                      style={{ color: '#00a65a', cursor: 'pointer', display: 'inline-flex' }}
                      aria-label="Help icon"
                    >
                      <HelpCircle size={22} />
                    </span>
                  </TooltipWrapper>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <h6 className="fw-semibold mb-2">Input Field Tooltip</h6>
                <TooltipWrapper
                  text="Enter your registered email address"
                  position="top"
                >
                  <input
                    type="text"
                    className="magnus-form-control"
                    style={{ minWidth: '220px' }}
                    placeholder="Hover or focus this input"
                    aria-label="Tooltip demo input"
                  />
                </TooltipWrapper>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
