import React, { useState } from 'react';

const TABS = [
  {
    id: 'plan',
    label: 'Plan to Succeed',
    content: (
      <>
        <p className="mb-3" style={{ fontSize: '15px', lineHeight: 1.7 }}>
          Congratulations, You are in the best place to learn the technologies for JOB. Please
          strictly follow the plan for the first 45 days to see the unbelievable results.
        </p>
        <p className="text-muted mb-0" style={{ fontSize: '14px', lineHeight: 1.65 }}>
          You must UNLEARN to LEARN new things every day as technologies are changing faster than
          ever and because the old rules will no longer apply...and so your old knowledge is. It's
          time for us to think beyond.
        </p>
      </>
    ),
  },
  {
    id: 'unlearning',
    label: 'UnLearning',
    content: (
      <p className="mb-0" style={{ fontSize: '15px', lineHeight: 1.7 }}>
        You must UNLEARN to LEARN new things every day as technologies are changing faster than
        ever and because the old rules will no longer apply...and so your old knowledge is. It's
        time for us to think beyond.
      </p>
    ),
  },
  {
    id: 'ways',
    label: 'Ways of Unlearning',
    content: (
      <p className="mb-0" style={{ fontSize: '15px', lineHeight: 1.7 }}>
        It's not just learning technologies, Also You learn how to use your knowledge and experience
        to get a job in less than 100 days.
      </p>
    ),
  },
];

export default function MultipleTabsCard() {
  const [activeTab, setActiveTab] = useState('plan');
  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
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
      <div className="magnus-tab-content" role="tabpanel">
        {currentTab.content}
      </div>
    </div>
  );
}
