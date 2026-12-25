import React from 'react';
import ContentHeader from '../components/ContentHeader';
import MultipleTabsCard from '../components/MultipleTabsCard';

export default function HomePage() {
  return (
    <>
      <ContentHeader title="Home" subtitle="Welcome to JALA Academy" breadcrumbs={[{ label: 'Dashboard' }]} />
      <section className="magnus-content">
        <div className="magnus-box mb-3">
          <div className="magnus-box-body text-center py-4">
            <h2 className="mb-2" style={{ fontSize: '26px', fontWeight: 400, color: '#222' }}>
              Welcome to JALA Academy
            </h2>
            <p className="text-muted mb-0" style={{ fontSize: '15px' }}>
              The world's best up-skilling academy
            </p>
          </div>
        </div>
        <MultipleTabsCard />
      </section>
    </>
  );
}
