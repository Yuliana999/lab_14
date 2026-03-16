let cities = ["Ternopil", "Lviv", "Warsaw"]; 
let result = cities.join("*");
console.log(result); 


let numbers = [2, 3, 4, 5];
let product = 1;

for (let i = 0; i < numbers.length; i++) {
    product *= numbers[i];
}
console.log(product); 


function findMin() {
    let min = arguments[0];

    for (let i = 1; i < arguments.length; i++) {
        if (arguments[i] < min) {
            min = arguments[i];
        }
    }

    return min;
}

console.log(findMin(12, 14, 4, -4, 0.2)); 


function findUnique(arr) {
    let uniqueSet = new Set(arr);
    return uniqueSet.size === arr.length;
}

console.log(findUnique([1, 2, 3, 5, 3]));
console.log(findUnique([1, 2, 3, 5, 11]));



let shoppingList = [
    { name: "Bread", quantity: 1, bought: false },
    { name: "Milk", quantity: 2, bought: true },
    { name: "Eggs", quantity: 10, bought: false }
];


function showList(list) {
    let notBought = list.filter(item => !item.bought);
    let bought = list.filter(item => item.bought);
    let sortedList = [...notBought, ...bought];
    console.log(sortedList);
}


function addPurchase(list, productName, quantity) {
    let existing = list.find(item => item.name === productName);
    if (existing) {
        existing.quantity += quantity; // збільшуємо кількість
    } else {
        list.push({ name: productName, quantity: quantity, bought: false });
    }
}


function buyProduct(list, productName) {
    let product = list.find(item => item.name === productName);
    if (product) {
        product.bought = true;
    }
}


showList(shoppingList);

addPurchase(shoppingList, "Bread", 2);
addPurchase(shoppingList, "Butter", 1);
console.log(shoppingList);


buyProduct(shoppingList, "Eggs");
console.log(shoppingList);
