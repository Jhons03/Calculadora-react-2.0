import React from 'react';
import KeyButton from './KeyButton';
import './Keypad.css';


export default function Keypad({ onNumber, onOperation, onClear, onDelete, onEquals, onDecimal }) {
return (
<div className="keypad" role="group">
<KeyButton className="btn-ac" onClick={onClear}>AC</KeyButton>
<KeyButton onClick={onDelete}>DEL</KeyButton>
<KeyButton onClick={() => onOperation('%')}>%</KeyButton>
<KeyButton className="btn-operator" onClick={() => onOperation('/')}>/</KeyButton>


<KeyButton className="btn-number" onClick={() => onNumber('7')}>7</KeyButton>
<KeyButton className="btn-number" onClick={() => onNumber('8')}>8</KeyButton>
<KeyButton className="btn-number" onClick={() => onNumber('9')}>9</KeyButton>
<KeyButton className="btn-operator" onClick={() => onOperation('*')}>*</KeyButton>


<KeyButton className="btn-number" onClick={() => onNumber('4')}>4</KeyButton>
<KeyButton className="btn-number" onClick={() => onNumber('5')}>5</KeyButton>
<KeyButton className="btn-number" onClick={() => onNumber('6')}>6</KeyButton>
<KeyButton className="btn-operator" onClick={() => onOperation('-')}>-</KeyButton>


<KeyButton className="btn-number" onClick={() => onNumber('1')}>1</KeyButton>
<KeyButton className="btn-number" onClick={() => onNumber('2')}>2</KeyButton>
<KeyButton className="btn-number" onClick={() => onNumber('3')}>3</KeyButton>
<KeyButton className="btn-operator" onClick={() => onOperation('+')}>+</KeyButton>


<KeyButton className="btn-number" onClick={() => onNumber('0')}>0</KeyButton>
<KeyButton className="btn-number" onClick={onDecimal}>.</KeyButton>
<KeyButton className="btn-eq" onClick={onEquals}>=</KeyButton>
</div>
);
}