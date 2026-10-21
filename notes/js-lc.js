/**
 * @return {null|boolean|number|string|Array|Object}
 */
Array.prototype.last = function() {
    if(this.length === 0){
        return -1;
    }
    return this[this.length-1];
};
const nums = [1, 2, 3];
const evens = [2, 4, 6];
const empty = [];
console.log(nums.last());
console.log(evens.last());
console.log(empty.last());

/**
 * const arr = [1, 2, 3];
 * arr.last(); // 3
 */