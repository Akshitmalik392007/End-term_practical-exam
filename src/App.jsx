import { useState } from 'react'
import './App.css';

function App() {
  
  const [num, setNum] = useState('');
  const [result, setResult] = useState('');


  const calculateFactorial = () => {
    let n = parseInt(num);

  
    if (isNaN(n)) {
      setResult("Please enter a valid number");
      return;
    }
    
    
    if (n < 0) {
      setResult("Not possible for negative numbers");
      return;
    }
    
    
    let fact = 1;
    for (let i = 1; i <= n; i++) {
      fact = fact * i;
    }
    
    setResult(fact);
  };

  return (
    <div style={{ margin: '50px', fontFamily: 'sans-serif' }}>
      <h2>Factorial Calculator</h2>
      <hr style={{ width: '300px', marginLeft: '0' }} />
      
      <div style={{ marginTop: '20px' }}>
        <input 
          type="number" 
          placeholder="Enter a number" 
          value={num} 
          onChange={(e) => setNum(e.target.value)} 
          style={{ padding: '5px', fontSize: '16px' }}
        />
        
        <button 
          onClick={calculateFactorial}
          style={{ padding: '5px 15px', marginLeft: '10px', fontSize: '16px' }}
        >
          Calculate
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Result: {result}</h3>
      </div>
    </div>
  )
}

export default App
