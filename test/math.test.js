const { add, sub, multiply } = require('../src/math');

describe("basic math functions", () => {
    test("add 1+2=3", () => {
        expect(add(1, 2)).toBe(3);
    });
    test("add 3-2=1", () => {
        expect(sub(3, 2)).toBe(1);
    });
    test("add 2*2=4", () => {
        expect(multiply(2, 2)).toBe(4);
    });

});