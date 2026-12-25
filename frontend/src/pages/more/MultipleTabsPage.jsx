import React from 'react';
import ContentHeader from '../../components/ContentHeader';
import MultipleTabsCard from '../../components/MultipleTabsCard';

export default function MultipleTabsPage() {
  return (
    <>
      <ContentHeader
        title="Multiple Tabs"
        breadcrumbs={[{ label: 'More' }, { label: 'Multiple Tabs' }]}
      />
      <section className="magnus-content">
        <MultipleTabsCard />
      </section>
    </>
  );
}
