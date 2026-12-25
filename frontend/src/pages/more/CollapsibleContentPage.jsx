import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import ContentHeader from '../../components/ContentHeader';

const SINGLE_PANELS = [
  {
    id: 'goals',
    title: 'Know your goals and Prioritize Wisely',
    content: (
      <>
        <p>
          What are your priorities for the day? Make a list of your priorities and plan your day.
          The tasks of the day must be outlined with the most important and urgent ones on top.
        </p>
        <p className="mb-0">
          Likewise, determine your short-term and long-term goals and evaluate your progress
          frequently.
        </p>
      </>
    ),
  },
  {
    id: 'focus',
    title: 'Be focused and Eliminate Distractions',
    content: (
      <>
        <p>
          Are you really present physically and mentally? Yes, this is the most important
          question to ask yourself before starting any study or work session.
        </p>
        <p className="mb-0">
          Mute non-essential notifications, work in focused time blocks, and keep your workspace
          clutter-free so you can give 100% attention to the task at hand.
        </p>
      </>
    ),
  },
  {
    id: 'mentor',
    title: 'Chose the right mentor to Succeed in career',
    content: (
      <>
        <p>
          There is a big difference between a mentor and a coach. A great mentor helps you see
          blind spots, shares real-world experience, and guides your long-term career trajectory.
        </p>
        <p className="mb-0">
          Seek mentors who challenge you constructively, review your progress honestly, and help
          you build confidence through consistent practice.
        </p>
      </>
    ),
  },
];

const MULTIPLE_PANELS = [
  {
    id: 'collaborate',
    title: 'Collaborate with Colleagues',
    items: [
      'Teach and learn from each other',
      'Collaborate on lesson plans – Two minds are better than one.',
      'Build your own social network',
      'Get feedback regularly',
      'Work together to solve problems',
      'Become a teacher-leader',
      'Adopt a team mentality',
      'Ask for help',
      'Find a mentor',
      'Be open to new ideas',
    ],
  },
  {
    id: 'learn',
    title: 'Learn Anything Quickly',
    items: [
      'Learn by doing.',
      'Ask for help.',
      'Teach someone else.',
      'Focus on the 20%.',
      'Identify the problem that needs solving.',
      'Seek out more online resources.',
      'Experiment with sample code.',
    ],
  },
  {
    id: 'habits',
    title: 'Develop Good Habits',
    items: [
      'Set a consistent daily learning schedule.',
      'Break large goals into small achievable tasks.',
      'Review what you learned at the end of every day.',
      'Stay curious and ask thoughtful questions.',
      'Maintain a healthy balance between focus and rest.',
    ],
  },
  {
    id: 'time',
    title: 'Manage Your Time',
    items: [
      'Plan the next day every evening before finishing work.',
      'Group similar tasks together to minimize context switching.',
      'Eliminate low-value interruptions during peak focus hours.',
      'Track how you spend your time for one week to spot bottlenecks.',
      'Protect time for deep hands-on practice.',
    ],
  },
];

export default function CollapsibleContentPage() {
  const [activeTab, setActiveTab] = useState('single');
  const [singleOpenId, setSingleOpenId] = useState('goals');
  const [multipleOpenIds, setMultipleOpenIds] = useState([]);

  const toggleSingle = (id) => {
    setSingleOpenId((prev) => (prev === id ? null : id));
  };

  const toggleMultiple = (id) => {
    setMultipleOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <ContentHeader
        title="Collapsible Content"
        breadcrumbs={[{ label: 'More' }, { label: 'Collapsible Content' }]}
      />
      <section className="magnus-content">
        <div className="magnus-nav-tabs-custom">
          <ul className="magnus-nav-tabs" role="tablist">
            <li className={activeTab === 'single' ? 'active' : ''} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'single'}
                onClick={() => setActiveTab('single')}
              >
                Single Collapse
              </button>
            </li>
            <li className={activeTab === 'multiple' ? 'active' : ''} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'multiple'}
                onClick={() => setActiveTab('multiple')}
              >
                Multiple Collapse
              </button>
            </li>
          </ul>

          <div className="magnus-tab-content" role="tabpanel">
            {activeTab === 'single' ? (
              <div>
                {SINGLE_PANELS.map((panel) => {
                  const isOpen = singleOpenId === panel.id;
                  return (
                    <div key={panel.id} className="magnus-accordion-item">
                      <button
                        type="button"
                        className="magnus-accordion-header"
                        onClick={() => toggleSingle(panel.id)}
                        aria-expanded={isOpen}
                      >
                        <span>{panel.title}</span>
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </button>
                      <div className={`magnus-accordion-collapse ${isOpen ? 'open' : ''}`}>
                        <div className="magnus-accordion-inner">
                          <div className="magnus-accordion-body">{panel.content}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div>
                {MULTIPLE_PANELS.map((panel) => {
                  const isOpen = multipleOpenIds.includes(panel.id);
                  return (
                    <div key={panel.id} className="magnus-accordion-item">
                      <button
                        type="button"
                        className="magnus-accordion-header"
                        onClick={() => toggleMultiple(panel.id)}
                        aria-expanded={isOpen}
                      >
                        <span>{panel.title}</span>
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </button>
                      <div className={`magnus-accordion-collapse ${isOpen ? 'open' : ''}`}>
                        <div className="magnus-accordion-inner">
                          <div className="magnus-accordion-body">
                            <ul className="mb-0 ps-3">
                              {panel.items.map((item) => (
                                <li key={item} className="mb-1">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
