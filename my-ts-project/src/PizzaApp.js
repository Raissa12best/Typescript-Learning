"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const menu = [
    { name: "Margherita", price: 8 },
    { name: "Pepperoni", price: 10 },
    { name: "Hawaiian", price: 10 },
    { name: "Veggie", price: 9 },
];
let cashInRegister = 100;
const orderQueue = [];
let nextOrderId = 1;
function addNewPizza(pizzaObj) {
    menu.push(pizzaObj);
}
function placeOrder(pizzaName) {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName);
    if (!selectedPizza) {
        console.error(`${pizzaName} is not found in the menu`);
        return;
    }
    cashInRegister += selectedPizza.price;
    const newOrder = { pizza: selectedPizza, id: nextOrderId++, status: "ordered" };
    orderQueue.push(newOrder);
    return newOrder;
}
function completeOrder(orderId) {
    const order = orderQueue.find(order => order.id === orderId);
    if (!order)
        return null;
    order.status = "completed";
    return order;
}
//# sourceMappingURL=PizzaApp.js.map