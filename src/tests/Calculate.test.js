import calculate from '../utils/calculate';


test('soma simples', () => {
expect(calculate('2','3','+')).toBe(5);
});


test('divisao por zero', () => {
expect(calculate('5','0','/')).toBe('Erro');
});


test('multiplicacao', () => {
expect(calculate('6','7','*')).toBe(42);
});