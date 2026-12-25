import React, { useState } from 'react';
import ContentHeader from '../../components/ContentHeader';

export default function SliderPage() {
  const [value, setValue] = useState(5);
  const percentage = (value / 10) * 100;

  return (
    <>
      <ContentHeader
        title="Slider"
        breadcrumbs={[{ label: 'More' }, { label: 'Slider' }]}
      />
      <section className="magnus-content">
        <div className="magnus-nav-tabs-custom">
          <ul className="magnus-nav-tabs">
            <li className="active">
              <button type="button">Slider</button>
            </li>
          </ul>
          <div className="magnus-tab-content">
            <div className="magnus-slider-container">
              <label htmlFor="magnus-slider-input" className="magnus-form-label mb-3">
                Drag the slider handle or use Left/Right arrow keys to adjust the value:
              </label>
              <div className="magnus-slider-track-wrap">
                <input
                  id="magnus-slider-input"
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="magnus-range"
                  style={{
                    background: `linear-gradient(to right, #3c8dbc 0%, #3c8dbc ${percentage}%, #d2d6de ${percentage}%, #d2d6de 100%)`,
                  }}
                  aria-label="Interactive Slider"
                  aria-valuemin={0}
                  aria-valuemax={10}
                  aria-valuenow={value}
                />
                <div className="d-flex justify-content-between text-muted mt-2" style={{ fontSize: '12px' }}>
                  {Array.from({ length: 11 }, (_, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontWeight: idx === value ? 700 : 400,
                        color: idx === value ? '#3c8dbc' : '#777',
                      }}
                    >
                      {idx}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-4 mb-0" style={{ fontSize: '18px' }}>
                Current Slider Value: <strong id="slider-current-value">{value}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
