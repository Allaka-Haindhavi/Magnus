import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import ContentHeader from '../../components/ContentHeader';

const SINGLE_MENUS = ['Testing', 'Java', '.Net', 'Data Base'];

const SUB_MENUS = [
  {
    name: 'Testing',
    children: ['Selenium', 'Manual Testing', 'DB Testing', 'Unit Testing'],
  },
  {
    name: 'Java',
    children: ['Adv Java', 'Core Java', 'Spring', 'Hibernate'],
  },
  {
    name: '.Net',
    children: ['C#', 'ASP.NET', 'ADO.NET', 'MVC'],
  },
  {
    name: 'Data Base',
    children: ['SQL', 'My Sql', 'Oracle', 'H2'],
  },
];

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState('single');
  const [selectedSingle, setSelectedSingle] = useState('');
  const [selectedSub, setSelectedSub] = useState('');
  const [openSubGroup, setOpenSubGroup] = useState(null);

  return (
    <>
      <ContentHeader
        title="Menu"
        breadcrumbs={[{ label: 'More' }, { label: 'Menu' }]}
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
                Single Menus
              </button>
            </li>
            <li className={activeTab === 'sub' ? 'active' : ''} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'sub'}
                onClick={() => setActiveTab('sub')}
              >
                Sub Menus
              </button>
            </li>
          </ul>

          <div className="magnus-tab-content" role="tabpanel">
            {activeTab === 'single' ? (
              <div className="row g-4 align-items-start">
                <div className="col-12 col-sm-auto">
                  <ul className="single-menu-list">
                    {SINGLE_MENUS.map((item) => (
                      <li key={item} className="single-menu-item">
                        <button
                          type="button"
                          className={`single-menu-btn ${selectedSingle === item ? 'active' : ''}`}
                          onClick={() => setSelectedSingle(item)}
                        >
                          <span>{item}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-12 col-sm">
                  <div className="menu-selection-output" aria-live="polite">
                    {selectedSingle ? (
                      <span>
                        You Have Selected <strong>{selectedSingle}</strong> Menu Option.
                      </span>
                    ) : (
                      <span className="text-muted">
                        Click a menu option on the left to display your selection.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="row g-4 align-items-start" style={{ minHeight: '260px' }}>
                <div className="col-12 col-sm-auto">
                  <ul className="single-menu-list">
                    {SUB_MENUS.map((group) => {
                      const isOpen = openSubGroup === group.name;
                      return (
                        <li
                          key={group.name}
                          className="single-menu-item"
                          onMouseEnter={() => setOpenSubGroup(group.name)}
                          onMouseLeave={() => setOpenSubGroup(null)}
                        >
                          <button
                            type="button"
                            className={`single-menu-btn ${isOpen ? 'active' : ''}`}
                            onClick={() =>
                              setOpenSubGroup((prev) => (prev === group.name ? null : group.name))
                            }
                            aria-expanded={isOpen}
                          >
                            <span>{group.name}</span>
                            <ChevronRight size={15} />
                          </button>
                          {isOpen && (
                            <ul className="submenu-flyout">
                              {group.children.map((sub) => (
                                <li key={sub}>
                                  <button
                                    type="button"
                                    className={selectedSub === sub ? 'active' : ''}
                                    onClick={() => {
                                      setSelectedSub(sub);
                                      setOpenSubGroup(null);
                                    }}
                                  >
                                    {sub}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="col-12 col-sm">
                  <div className="menu-selection-output" aria-live="polite">
                    {selectedSub ? (
                      <span>
                        You Have Selected <strong>{selectedSub}</strong> Menu Option.
                      </span>
                    ) : (
                      <span className="text-muted">
                        Hover or click a menu category to expand sub menus and make a selection.
                      </span>
                    )}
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
