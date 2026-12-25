import React, { useMemo, useRef, useState } from 'react';
import ContentHeader from '../../components/ContentHeader';

const TAGS_DATASET = [
  'ActionScript',
  'Angular',
  'AppleScript',
  'ASP.NET',
  'AWS',
  'BASIC',
  'Bootstrap',
  'C',
  'C#',
  'C++',
  'Clojure',
  'COBOL',
  'ColdFusion',
  'CSS3',
  'DevOps',
  'Docker',
  'Erlang',
  'Express.js',
  'Fortran',
  'Groovy',
  'Haskell',
  'Hibernate',
  'HTML5',
  'Java',
  'JavaScript',
  'jQuery',
  'Kubernetes',
  'Lisp',
  'MongoDB',
  'MySQL',
  'Node.js',
  'Oracle',
  'Perl',
  'PHP',
  'Python',
  'QA-Automation',
  'React',
  'Ruby',
  'Scala',
  'Scheme',
  'Selenium',
  'Spring Boot',
  'SQL',
  'TypeScript',
  'Vue.js',
];

export default function AutocompletePage() {
  const [activeTab, setActiveTab] = useState('single');

  // Single value state
  const [singleQuery, setSingleQuery] = useState('');
  const [singleOpen, setSingleOpen] = useState(false);
  const [singleIndex, setSingleIndex] = useState(-1);
  const [singleSelected, setSingleSelected] = useState('');

  // Multiple value state
  const [multiQuery, setMultiQuery] = useState('');
  const [multiOpen, setMultiOpen] = useState(false);
  const [multiIndex, setMultiIndex] = useState(-1);
  const [multiTags, setMultiTags] = useState([]);
  const multiInputRef = useRef(null);

  const singleMatches = useMemo(() => {
    const q = singleQuery.trim().toLowerCase();
    if (!q) return [];
    return TAGS_DATASET.filter((item) => item.toLowerCase().includes(q));
  }, [singleQuery]);

  const multiMatches = useMemo(() => {
    const q = multiQuery.trim().toLowerCase();
    if (!q) return [];
    return TAGS_DATASET.filter(
      (item) => item.toLowerCase().includes(q) && !multiTags.includes(item)
    );
  }, [multiQuery, multiTags]);

  const handleSingleKeyDown = (e) => {
    if (!singleOpen || singleMatches.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSingleIndex((prev) => (prev + 1) % singleMatches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSingleIndex((prev) => (prev <= 0 ? singleMatches.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && singleIndex >= 0) {
      e.preventDefault();
      const chosen = singleMatches[singleIndex];
      setSingleQuery(chosen);
      setSingleSelected(chosen);
      setSingleOpen(false);
      setSingleIndex(-1);
    } else if (e.key === 'Escape') {
      setSingleOpen(false);
      setSingleIndex(-1);
    }
  };

  const handleSelectSingle = (value) => {
    setSingleQuery(value);
    setSingleSelected(value);
    setSingleOpen(false);
    setSingleIndex(-1);
  };

  const handleAddMultiTag = (value) => {
    if (!multiTags.includes(value)) {
      setMultiTags((prev) => [...prev, value]);
    }
    setMultiQuery('');
    setMultiOpen(false);
    setMultiIndex(-1);
    multiInputRef.current?.focus();
  };

  const handleRemoveMultiTag = (value) => {
    setMultiTags((prev) => prev.filter((t) => t !== value));
    multiInputRef.current?.focus();
  };

  const handleMultiKeyDown = (e) => {
    if (e.key === 'Backspace' && !multiQuery && multiTags.length > 0) {
      setMultiTags((prev) => prev.slice(0, -1));
      return;
    }

    if (!multiOpen || multiMatches.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setMultiIndex((prev) => (prev + 1) % multiMatches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setMultiIndex((prev) => (prev <= 0 ? multiMatches.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && multiIndex >= 0) {
      e.preventDefault();
      handleAddMultiTag(multiMatches[multiIndex]);
    } else if (e.key === 'Escape') {
      setMultiOpen(false);
      setMultiIndex(-1);
    }
  };

  return (
    <>
      <ContentHeader
        title="Autocomplete"
        breadcrumbs={[{ label: 'More' }, { label: 'Autocomplete' }]}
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
                Single Values
              </button>
            </li>
            <li className={activeTab === 'multiple' ? 'active' : ''} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'multiple'}
                onClick={() => setActiveTab('multiple')}
              >
                Multiple Values
              </button>
            </li>
          </ul>

          <div className="magnus-tab-content" role="tabpanel">
            {activeTab === 'single' ? (
              <div>
                <label htmlFor="single-tags-input" className="magnus-form-label">
                  Tags:
                </label>
                <div className="autocomplete-wrapper">
                  <input
                    id="single-tags-input"
                    type="text"
                    className="magnus-form-control"
                    placeholder="Type a letter (e.g., J, P, S, R)..."
                    value={singleQuery}
                    onChange={(e) => {
                      setSingleQuery(e.target.value);
                      setSingleOpen(true);
                      setSingleIndex(-1);
                    }}
                    onFocus={() => singleQuery && setSingleOpen(true)}
                    onBlur={() => setTimeout(() => setSingleOpen(false), 150)}
                    onKeyDown={handleSingleKeyDown}
                    autoComplete="off"
                    aria-autocomplete="list"
                  />
                  {singleOpen && singleMatches.length > 0 && (
                    <ul className="autocomplete-dropdown" role="listbox">
                      {singleMatches.map((item, idx) => (
                        <li
                          key={item}
                          role="option"
                          aria-selected={idx === singleIndex}
                          className={idx === singleIndex ? 'highlighted' : ''}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleSelectSingle(item);
                          }}
                          onMouseEnter={() => setSingleIndex(idx)}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <p className="text-muted mt-3 mb-0" style={{ fontSize: '13px' }}>
                  Use Up/Down arrow keys to navigate suggestions and press Enter to select.
                </p>
                {singleSelected && (
                  <div className="alert alert-info py-2 px-3 mt-3 mb-0" style={{ maxWidth: '520px' }}>
                    Selected value: <strong>{singleSelected}</strong>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <label htmlFor="multi-tags-input" className="magnus-form-label">
                  Tags:
                </label>
                <div className="autocomplete-wrapper">
                  <div
                    className="multi-tag-input"
                    onClick={() => multiInputRef.current?.focus()}
                  >
                    {multiTags.map((tag) => (
                      <span key={tag} className="multi-tag-pill">
                        <span>{tag}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${tag}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveMultiTag(tag);
                          }}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                    <input
                      ref={multiInputRef}
                      id="multi-tags-input"
                      type="text"
                      placeholder={
                        multiTags.length === 0 ? 'Type to search and add multiple tags...' : ''
                      }
                      value={multiQuery}
                      onChange={(e) => {
                        setMultiQuery(e.target.value);
                        setMultiOpen(true);
                        setMultiIndex(-1);
                      }}
                      onFocus={() => multiQuery && setMultiOpen(true)}
                      onBlur={() => setTimeout(() => setMultiOpen(false), 150)}
                      onKeyDown={handleMultiKeyDown}
                      autoComplete="off"
                    />
                  </div>
                  {multiOpen && multiMatches.length > 0 && (
                    <ul className="autocomplete-dropdown" role="listbox">
                      {multiMatches.map((item, idx) => (
                        <li
                          key={item}
                          role="option"
                          aria-selected={idx === multiIndex}
                          className={idx === multiIndex ? 'highlighted' : ''}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleAddMultiTag(item);
                          }}
                          onMouseEnter={() => setMultiIndex(idx)}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <p className="text-muted mt-3 mb-0" style={{ fontSize: '13px' }}>
                  Select multiple technologies. Press Backspace or click × to remove selected tags.
                </p>
                {multiTags.length > 0 && (
                  <div className="alert alert-info py-2 px-3 mt-3 mb-0" style={{ maxWidth: '520px' }}>
                    Selected ({multiTags.length}): <strong>{multiTags.join(', ')}</strong>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
