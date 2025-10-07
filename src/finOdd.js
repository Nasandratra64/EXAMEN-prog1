import { expect } from 'chai';
import 'mocha';
import { finOdd } from './nombre_test.js';
export

function finOdd(A) {
let count = {};
    for (let i = 0; i < A.length; i++) {
        count[A[i]] = (count[A[i]] || 0) + 1;
    }
    for (let key in count) {
        if (count[key] % 2 !== 0) {
            return parseInt(key);
        }
    }
    
}
