import React from 'react';

export function FrameOneEmbed() {
  return (
    <div style={{ fontFamily: "'Source Sans 3', Arial, sans-serif", background: '#f8fafc', minHeight: '100%' }}>
      <div style={{ background: '#3c8dbc', color: '#fff', padding: '18px 24px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 600 }}>JALA Academy — Real-Time Learning</h2>
        <p style={{ margin: '4px 0 0', opacity: 0.92, fontSize: '14px' }}>
          Zero-to-Hero job readiness program for QA Automation, Full Stack & Cloud engineers
        </p>
      </div>
      <div style={{ padding: '20px 24px', lineHeight: 1.7, color: '#333' }}>
        <h3 style={{ color: '#286090', fontSize: '18px' }}>First 45 Days Roadmap</h3>
        <p>
          Follow a structured hands-on schedule every day. Focus on core fundamentals, build real
          projects, practice debugging, and regularly review your progress with peers and mentors.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', margin: '18px 0' }}>
          {[
            { title: 'QA Automation', desc: 'Selenium, Playwright, API Testing & Frameworks' },
            { title: 'Full Stack Dev', desc: 'React, Node.js, Express, REST APIs & MySQL' },
            { title: 'Cloud & DevOps', desc: 'AWS, Docker, CI/CD Pipelines & Monitoring' },
          ].map((track) => (
            <div key={track.title} style={{ background: '#fff', border: '1px solid #d2d6de', borderTop: '3px solid #3c8dbc', padding: '14px', borderRadius: '3px' }}>
              <h4 style={{ margin: '0 0 6px', fontSize: '15px', color: '#222' }}>{track.title}</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>{track.desc}</p>
            </div>
          ))}
        </div>
        <h3 style={{ color: '#286090', fontSize: '18px', marginTop: '20px' }}>Why Practice Inside Frames?</h3>
        <p>
          Embedded iFrames operate as independent browsing contexts with their own scrolling,
          layout, and DOM tree. This section is intentionally tall so you can test scrolling and
          element interaction inside Frame One.
        </p>
        <ul>
          <li>Always verify frame identity using ID, name, or title attributes.</li>
          <li>Handle nested navigation without disrupting the outer dashboard window.</li>
          <li>Use graceful local or permitted pages when external sites send X-Frame-Options: DENY.</li>
        </ul>
      </div>
    </div>
  );
}

export function FrameThreeEmbed() {
  return (
    <div style={{ fontFamily: "'Source Sans 3', Arial, sans-serif", background: '#fff', minHeight: '100%', padding: '20px 24px', lineHeight: 1.7 }}>
      <div style={{ borderBottom: '2px solid #00a65a', paddingBottom: '10px', marginBottom: '16px' }}>
        <h2 style={{ margin: 0, fontSize: '21px', color: '#222' }}>Web & HTTP Reference Guide</h2>
        <span style={{ fontSize: '13px', color: '#666' }}>Quick cheat-sheet embedded inside Frame Three</span>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', marginBottom: '18px' }}>
        <thead>
          <tr style={{ background: '#f4f6f9' }}>
            <th style={{ border: '1px solid #d2d6de', padding: '8px', textAlign: 'left' }}>Status Code</th>
            <th style={{ border: '1px solid #d2d6de', padding: '8px', textAlign: 'left' }}>Meaning</th>
            <th style={{ border: '1px solid #d2d6de', padding: '8px', textAlign: 'left' }}>Typical Usage</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['200 OK', 'Success', 'Request succeeded and returned the expected payload.'],
            ['201 Created', 'Created', 'A new resource (e.g., Employee or Image) was created.'],
            ['301 Moved', 'Permanent Redirect', 'Resource permanently relocated to a new URL.'],
            ['400 Bad Request', 'Validation Error', 'Malformed request or missing required fields.'],
            ['404 Not Found', 'Missing Resource', 'Requested URL or record does not exist.'],
            ['500 Server Error', 'Internal Error', 'Unexpected server-side exception occurred.'],
          ].map(([code, meaning, usage]) => (
            <tr key={code}>
              <td style={{ border: '1px solid #d2d6de', padding: '8px', fontWeight: 600 }}>{code}</td>
              <td style={{ border: '1px solid #d2d6de', padding: '8px' }}>{meaning}</td>
              <td style={{ border: '1px solid #d2d6de', padding: '8px' }}>{usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ color: '#555' }}>
        Notice how Frame Three scrolls independently from both Frame One and Frame Two, and also
        from the outer Magnus window.
      </p>
      <div style={{ background: '#f4f8fb', borderLeft: '4px solid #3c8dbc', padding: '12px 16px', marginTop: '14px' }}>
        <strong>Tip:</strong> All three frames can be navigated and interacted with safely without
        cross-origin blocking errors.
      </div>
    </div>
  );
}
