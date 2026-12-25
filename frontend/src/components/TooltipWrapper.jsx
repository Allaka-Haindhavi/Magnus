import React, { useState } from 'react';

export default function TooltipWrapper({ text, position = 'top', children }) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="magnus-tooltip-anchor"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && text && (
        <span className={`magnus-tooltip-box pos-${position}`} role="tooltip">
          {text}
        </span>
      )}
    </span>
  );
}
