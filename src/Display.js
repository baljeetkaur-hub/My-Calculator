import React from 'react';

// शर्त 4: Props (यहाँ value prop है)
function Display({ value }) {
  return (
    <div className="calc-display">
      {value}
    </div>
  );
}

export default Display;