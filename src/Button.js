import React from 'react';

// शर्त 4: Props (यहाँ label और onClick props हैं)
function Button({ label, onClick }) {
  return (
    <button className="calc-button" onClick={onClick}>
      {label}
    </button>
  );
}

export default Button;