const numIdenticalPairs = (nums) => {
  let ans = 0;
  let freq = {};
  for (let i = 0; i < nums.length; i++) {
    ans = ans + (freq[nums[i]] || 0);
    freq[nums[i]] = (freq[nums[i]] || 0) + 1;
  }
  return ans;
};

const hasDuplicate = (nums) => {
  const optimized = Array.from(new Set(nums));
  if (optimized.length === nums.length) {
    return false;
  }
  return true;
};

const isAnagram = (s, t) => {
  if (s.length !== t.length) return false;
  const sortString = (i) => i.split("").sort().join("");
  return sortString(s) === sortString(t);
};

const twoSum = (nums, target) => {
  var obj = {};
  for (let i = 0; i < nums.length; i++) {
    if (obj[target - nums[i]] >= 0) {
      returna
};
console.log(twoSum([3, 4, 5, 6], 7));
console.log(numIdenticalPairs([1, 2, 3, 1, 1, 3]));
console.log(hasDuplicate([1, 2, 3, 4]));
