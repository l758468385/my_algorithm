/*
*  给定一个数组，prices[i] 表示第 i 天的股票价格。
*  你只能选择某一天买入，另一天卖出（买在前，卖在后），求最大利润。
*  如果不能获得利润，就返回 0。
*
*  输入: [7,1,5,3,6,4]
*  输出: 5
*  解释: 在第 2 天买入（价格=1），在第 5 天卖出（价格=6），利润=6-1=5
* */

const prices = [7,1,5,3,6,4];
function maxProfit(prices) {
    let maxProfit = 0;
    for (let i = 0; i < prices.length; i++) {
        for (let j = i + 1; j < prices.length; j++) {
            const profit = prices[j] - prices[i];
            if(profit > maxProfit) {
                maxProfit = profit
            }
        }
    }
    return maxProfit;
}

console.log(maxProfit(prices))

// 优化版本
function maxProfitOpt(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;

    for (let i = 0; i < prices.length; i++) {
        const currentPrice = prices[i];
        if (currentPrice < minPrice) {
            minPrice = currentPrice;
        }
        const potentialProfit = currentPrice - minPrice
        if(potentialProfit > maxProfit) {
            maxProfit = potentialProfit;
        }
    }
    return maxProfit;
}

console.log('maxProfitOpt',maxProfitOpt(prices));
