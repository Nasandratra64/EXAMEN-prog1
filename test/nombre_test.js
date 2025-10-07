import { finOdd } from '../src/finOdd.js';
import { expect } from 'chai';
import 'mocha';

describe('finOdd', () => {
  it('should return 7 for [7]', () => {
    const input = [7];
    const expected = 7;
    expect(finOdd(input)).to.equal(expected);
  });

  it('should return 0 for [0, 1, 0, 1, 0]', () => {
    const input = [0, 1, 0, 1, 0];
    const expected = 0;
    expect(finOdd(input)).to.equal(expected);
  });
});