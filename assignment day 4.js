// 1. Multiply by 10
const nums1 = [1, 2, 3];
const multiplied = nums1.map(num => num * 10);
console.log(multiplied);

// 2. Short Names (< 5 letters)
const names = ["James", "Ada", "Lily", "Alberto"];
const shortNames = names.filter(name => name.length < 5);
console.log(shortNames);

// 3. Log Everything
const nums2 = [1, 2, 3, 4];
nums2.forEach(num => {
  console.log(num + " - logged in terminal");
});

// 4. Uppercased
const words = ["hello", "world"];
const uppercased = words.map(word => word.toUpperCase());
console.log(uppercased);

// 5. Even Only
const nums3 = [1, 2, 3, 4, 5, 6];
const evens = nums3.filter(num => num % 2 === 0);
console.log(evens);

// 6. Price Tags
const prices = [5, 10];
const priceTags = prices.map(price => price.toFixed(2));
console.log(priceTags);                                                            

// 7. Search for 'A'
const namesWithA = ["Apple", "Banana", "Avocado", "Cherry"];
const startsWithA = namesWithA.filter(name => name.startsWith("A"));
console.log(startsWithA);

// 8. Server Logs
const statusCodes = [200, 404, 500];
statusCodes.forEach(code => {
  console.log(`Status received: ${code}`);
});

// 9. Half Price
const fullPrices = [100, 50, 20];
const halfPrice = fullPrices.map(price => price * 0.5);
console.log(halfPrice);

// 10. Passing Grade (> 65)
const scores = [55, 60, 88, 92, 40];
const passing = scores.filter(score => score > 65);
console.log(passing);



