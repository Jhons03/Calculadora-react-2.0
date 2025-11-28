import calculate from '../utils/calculate';
import { useCallback, useState } from 'react';

export default function useCalculator() {
const [current, setCurrent] = useState('');
const [previous, setPrevious] = useState('');
const [operation, setOperation] = useState(null);


const appendNumber = useCallback((num) => {
// evita múltiplos zeros à esquerda
if (num === '0' && current === '0') return;
setCurrent((c) => (c === '0' && num !== '.' ? num : c + num));
}, [setCurrent, current]);


const addDecimal = useCallback(() => {
setCurrent((c) => (c.includes('.') ? c : (c === '' ? '0.' : c + '.')));
}, []);


const chooseOperation = useCallback((op) => {
if (!current && !previous) return;
if (!current && previous) {
setOperation(op);
return;
}
if (previous) {
const result = calculate(previous, current, operation);
setPrevious(String(result));
} else {
setPrevious(current);
}
setCurrent('');
setOperation(op);
}, [current, previous, operation]);


const clear = useCallback(() => {
setCurrent('');
setPrevious('');
setOperation(null);
}, []);


const del = useCallback(() => {
setCurrent((c) => c.slice(0, -1));
}, []);


const compute = useCallback(() => {
if (!previous || !current) return;
const result = calculate(previous, current, operation);
setCurrent(String(result));
setPrevious('');
setOperation(null);
}, [previous, current, operation]);


return {
current,
previous: previous ? `${previous} ${operation || ''}` : '',
appendNumber,
chooseOperation,
clear,
del,
compute,
addDecimal,
};
}