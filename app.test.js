const { calculateDiscount } = require('./server.js');

test('Properly calculates a 20% discount on a 100 dollar item', () => {
    expect(calculateDiscount(100, 20)).toBe(80);
});

test('Returns original price if discount is invalid', () => {
    expect(calculateDiscount(100, 150)).toBe(100);
});