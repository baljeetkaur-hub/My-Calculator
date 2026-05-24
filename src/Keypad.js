import React from 'react';
import Button from './Button';

function Keypad({ onButtonClick }) {
  // कैलकुलेटर के सारे बटन्स की लिस्ट
  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    'C', '0', '=', '+'
  ];

  return (
    <div className="calc-keypad">
      {buttons.map((btn, index) => (
        <Button 
          key={index} 
          label={btn} 
          onClick={() => onButtonClick(btn)} 
        />
      ))}
    </div>
  );
}

export default Keypad;