export default function calculate(prev, curr, op) {
const a = parseFloat(prev);
const b = parseFloat(curr);
if (Number.isNaN(a) || Number.isNaN(b)) return '';


switch(op) {
case '+': return a + b;
case '-': return a - b;
case '*': return a * b;
case '/': return b === 0 ? 'Erro' : a / b;
case '%': return (a * b) / 100;
default: return b;
}
}