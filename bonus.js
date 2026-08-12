

var findKthPositive = function (arr, k) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const missingCount = arr[mid] - (mid + 1);

    if (missingCount < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return left + k;
};

console.log(findKthPositive([2, 3, 4, 7, 11], 5)); 
console.log(findKthPositive([1, 2, 3, 4], 2)); 

module.exports = findKthPositive;
