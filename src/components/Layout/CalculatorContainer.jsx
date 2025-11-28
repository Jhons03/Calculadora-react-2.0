import React, { useEffect } from 'react';
import Display from '../Display/Display';
import Keypad from '../Keypad/Keypad';
import useCalculator from '../../hooks/useCalculator';
import './CalculatorContainer.css';


export default function CalculatorContainer() {
const {
current,
previous,
appendNumber,
chooseOperation,
clear,
del,
compute,
addDecimal,
} = useCalculator();


// Suporte a teclado físico
useEffect(() => {
function handleKey(e) {
const k = e.key;
if ((/\d/).test(k)) appendNumber(k);
else if (k === '.') addDecimal();
else if (['+','-','*','/'].includes(k)) chooseOperation(k);
else if (k === 'Enter' || k === '=') compute();
else if (k === 'Backspace') del();
else if (k.toLowerCase() === 'c') clear();
}
window.addEventListener('keydown', handleKey);
return () => window.removeEventListener('keydown', handleKey);
}, [appendNumber, chooseOperation, compute, del, clear, addDecimal]);


return (
<div className="calculator">
<div className="header">
<h1>Calculadora</h1>
</div>


<Display previous={previous} current={current} />


<Keypad
onNumber={appendNumber}
onOperation={chooseOperation}
onClear={clear}
onDelete={del}
onEquals={compute}
onDecimal={addDecimal}
/>


<div className="footer">Pressione C para limpar, Backspace para deletar</div>
</div>
);
}