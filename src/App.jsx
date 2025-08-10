import React, { useState } from 'react';

function App() {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [soma, setSoma] = useState(null);

  const calcularSoma = () => {
    const numero1 = parseFloat(input1) || 0;
    const numero2 = parseFloat(input2) || 0;
    setSoma(numero1 + numero2);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Somador de Números</h2>
      <input
        type="number"
        value={input1}
        onChange={(e) => setInput1(e.target.value)}
        placeholder="Digite o primeiro número"
      />
      <br /><br />
      <input
        type="number"
        value={input2}
        onChange={(e) => setInput2(e.target.value)}
        placeholder="Digite o segundo número"
      />
      <br /><br />
      <button onClick={calcularSoma}>Somar</button>
      <br /><br />
      {soma !== null && (
        <p>A soma dos números é: {soma}</p>
      )}
    </div>
  );
}

export default App;