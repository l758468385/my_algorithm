/*
* 给定一个整数数组 nums 和 一个整数目标 target , 请你在该数组中 找出 和为目标值 的那两个整数, 并返回他们的数组下标
* */

const nums = [2, 7, 11, 15]
const target = 13

const towSum = (nums, target) => {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (target === nums[i] + nums[j]) {
                return [i, j]
            }
        }
    }
}

console.log('towSum(nums, target)',towSum(nums, target))

// 优化后的版本

const towSumOpt = (nums, target) => {
    let map = new Map()

    for (let i = 0; i < nums.length; i++) {
        if(map.has(target - nums[i])) {
            return [map.get(target - nums[i]), i]
        }else {
            map.set(nums[i], i)
        }
    }
}

console.log('towSumOpt',towSumOpt(nums, target))