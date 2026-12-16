var removeDuplicates = function(nums) {
    let result = [...new Set(nums)]
   
   for(i=0;i<nums.length;i++){
    nums[i] = result[i]
   }
   return result.length
};2