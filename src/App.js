import React, { useState, useEffect } from 'react';
import './App.css';
import Display from './Display';
import Keypad from './Keypad';

function App() {
  // शर्त 2: 3 बार useState का इस्तेमाल
  const [currentValue, setCurrentValue] = useState('0'); // अभी स्क्रीन पर क्या है
  const [previousValue, setPreviousValue] = useState(null); // पुराना नंबर
  const [operator, setOperator] = useState(null); // कौन सा बटन दबाया (+, -, *, /)

  // शर्त 3: useEffect का इस्तेमाल (यह ब्राउज़र के टैब का नाम अपडेट करेगा)
  useEffect(() => {
    document.title = `Calc: ${currentValue}`;
  }, [currentValue]); // जब भी currentValue बदलेगा, यह रन होगा

  // बटन क्लिक करने पर क्या होना चाहिए
  const handleButtonClick = (value) => {
    if (!isNaN(value)) { 
      // अगर कोई नंबर दबाया है
      if (currentValue === '0') {
        setCurrentValue(value);
      } else {
        setCurrentValue(currentValue + value);
      }
    } else if (value === 'C') { 
      // अगर Clear (C) दबाया है
      setCurrentValue('0');
      setPreviousValue(null);
      setOperator(null);
    } else if (value === '=') { 
      // अगर '=' दबाया है (यहाँ Calculation होगी)
      if (operator && previousValue !== null) {
        const current = parseFloat(currentValue);
        const previous = parseFloat(previousValue);
        let result = 0;
        
        if (operator === '+') result = previous + current;
        if (operator === '-') result = previous - current;
        if (operator === '*') result = previous * current;
        if (operator === '/') result = previous / current;

        setCurrentValue(String(result));
        setPreviousValue(null);
        setOperator(null);
      }
    } else { 
      // अगर कोई ऑपरेटर (+, -, *, /) दबाया है
      setOperator(value);
      setPreviousValue(currentValue);
      setCurrentValue('0');
    }
  };

  return (
    <div className="app-container">
      <h1>My Calculator</h1>
      <div className="calculator">
        {/* शर्त 5: Dynamic UI (यहाँ State बदलने पर UI अपने आप अपडेट होगा) */}
        <Display value={currentValue} />
        <Keypad onButtonClick={handleButtonClick} />
      </div>
    </div>
  );
}

export default App;