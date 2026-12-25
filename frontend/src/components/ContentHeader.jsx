import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function ContentHeader({ title, subtitle = '', breadcrumbs = [] }) {
  return (
    <section className="magnus-content-header">
      <h1>
        {title}
        {subtitle && <small>{subtitle}</small>}
      </h1>
      <ol className="magnus-breadcrumb" aria-label="breadcrumb">
        <li>
          <Link to="/">
            <Home size={12} />
            <span>Home</span>
          </Link>
        </li>
        {breadcrumbs.map((crumb, idx) => {
          const isLast = idx === breadcrumbs.length - 1;
          return (
            <li key={`${crumb.label}-${idx}`} className={isLast ? 'active' : ''}>
              {!isLast && crumb.to ? (
                <Link to={crumb.to}>{crumb.label}</Link>
              ) : (
                <span>{crumb.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
