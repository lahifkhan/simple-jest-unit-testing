const add = require("./add");
test("valid value input 2 and 3 otuput to be 5", () => {
  expect(add(2, 3)).toBe(5);
});

test("add -2 and -3 equal -5", () => {
  expect(add(-2, -3)).toBe(-5);
});

test("add 0 and 0 equal 0", () => {
  expect(add(0, 0)).toBe(0);
});

test("add undifined and 5 equal eror throw", () => {
  expect(() => add(undefined, 5)).toThrow("Both input must be numbers");
});
test("add string and value equal eror throw", () => {
  expect(() => add("2", 5)).toThrow("Both input must be numbers");
});

test("add null and value eqaul eror throw", () => {
  expect(() => add(null, 5)).toThrow("Both input must be numbers");
});

test("add big numbers correctly", () => {
  expect(add(Number.MAX_SAFE_INTEGER, 1)).toBe(Number.MAX_SAFE_INTEGER + 1);
});
