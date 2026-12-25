import React from 'react';
import ContentHeader from '../../components/ContentHeader';

export default function IframesPage() {
  return (
    <>
      <ContentHeader
        title="iFrames"
        breadcrumbs={[{ label: 'More' }, { label: 'iFrames' }]}
      />
      <section className="magnus-content">
        <div className="magnus-nav-tabs-custom">
          <ul className="magnus-nav-tabs">
            <li className="active">
              <button type="button">iFrames</button>
            </li>
          </ul>
          <div className="magnus-tab-content">
            <div className="magnus-iframe-section">
              <h3>Frame One</h3>
              <iframe
                id="iframe1"
                name="iframe1"
                title="Frame One - JALA Academy Overview"
                src="/embed/frame-one"
                className="magnus-iframe-frame"
                scrolling="yes"
              />
            </div>

            <div className="magnus-iframe-section">
              <h3>Frame Two</h3>
              <iframe
                id="iframe2"
                name="iframe2"
                title="Frame Two - Magnus Application"
                src="/"
                className="magnus-iframe-frame"
                scrolling="yes"
              />
            </div>

            <div className="magnus-iframe-section mb-0">
              <h3>Frame Three</h3>
              <iframe
                id="iframe3"
                name="iframe3"
                title="Frame Three - Web Technologies Reference"
                src="/embed/frame-three"
                className="magnus-iframe-frame"
                scrolling="yes"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
