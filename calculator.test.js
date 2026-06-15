const { add, subtract, multiply, divide } = require('./calculator');

describe('add function', () => {
    test('should return the sum of two positive numbers', () => {
        const expected = 5;
        const actual = add(2, 3);
        expect(actual).toBe(expected);
    });

    test('should handle adding zero', () => {
        const expected = 2;
        const actual = add(2, 0);
        expect(actual).toBe(expected);
    });
})

describe('subtract function', () => {
    test('should return the sum of one positive and one negative number', () => {
        const expected = 5
        const actual = subtract(10, 5)
        expect(actual).toBe(expected)
    })

    test('returns a negative result when bumber B is larger than number A', () => {
        const expected = -6
        const actual = subtract(6, 12)
        expect(actual).toBe(expected)
    })

    test('can handle subtraction with decimal values', () => {
        expected = 2.25
        actual = subtract(7.5, 5.25)
        expect(actual).toBe(expected)
    })


})

describe('multiply function', () => {
    test('should return the result of number A multiplied by number B', () => {
        const expected = 54
        const actual = multiply(9, 6)
        expect(actual).toBe(expected)
    })
    
    test('multiplying by 0 returns 0', () => {
        const expected = 0
        const actual = multiply(7, 0)
        expect(actual).toBe(expected)
    })

    test('can handle multiplying by a value smaller than 1', () => {
        const expected = 25
        const actual = multiply(100,0.25)
        expect(actual).toBe(expected)
    })
})

describe('divide function', () => {
    test('should return the result of number A divided by number B', () => {
        const expected = 2;
        const actual = divide(4, 2);
        expect(actual).toBe(expected);
    });

    test('should throw error when dividing by zero', () => {
        expect(() => divide(4, 0)).toThrow('Cannot divide by zero');
    });
})