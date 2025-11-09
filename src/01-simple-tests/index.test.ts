// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    const result = simpleCalculator({ a: 5, b: 3, action: Action.Add });
    expect(result).toBe(8);
  });

  test('should subtract two numbers', () => {
    const result = simpleCalculator({ a: 10, b: 4, action: Action.Subtract });
    expect(result).toBe(6);
  });

  test('should multiply two numbers', () => {
    const result = simpleCalculator({ a: 7, b: 6, action: Action.Multiply });
    expect(result).toBe(42);
  });

  test('should divide two numbers', () => {
    const result = simpleCalculator({ a: 15, b: 3, action: Action.Divide });
    expect(result).toBe(5);
  });

  test('should exponentiate two numbers', () => {
    const result = simpleCalculator({
      a: 2,
      b: 3,
      action: Action.Exponentiate,
    });
    expect(result).toBe(8);
  });

  test('should return null for invalid action', () => {
    const result = simpleCalculator({ a: 5, b: 3, action: 'invalid' });
    expect(result).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    const result1 = simpleCalculator({ a: '5', b: 3, action: Action.Add });
    const result2 = simpleCalculator({ a: 5, b: '3', action: Action.Add });

    expect(result1).toBeNull();
    expect(result2).toBeNull();
  });

  // Additional test cases
  test('should handle negative numbers correctly', () => {
    const result = simpleCalculator({ a: -4, b: 3, action: Action.Add });
    expect(result).toBe(-1);
  });

  test('should handle zero correctly', () => {
    const result = simpleCalculator({ a: 0, b: 5, action: Action.Multiply });
    expect(result).toBe(0);
  });

  test('should handle decimal numbers correctly', () => {
    const result = simpleCalculator({ a: 1.5, b: 2, action: Action.Multiply });
    expect(result).toBe(3);
  });
});
