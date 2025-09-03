/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
  if (nums.length === 0) return 0;

  let set = new Set(nums);
  let longest = 0;

  for (let num of set) {
    // Only start counting if it's the beginning of a sequence
    if (!set.has(num - 1)) {
      let currentNum = num;
      let streak = 1;

      while (set.has(currentNum + 1)) {
        currentNum += 1;
        streak += 1;
      }
      longest = Math.max(longest, streak);
    }
  }
  return longest;
};
