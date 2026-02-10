const menu = [
    { name: "Margherita", price: 8 },
    { name: "Pepperoni", price: 10 },
    { name: "Hawaiian", price: 10 },
    { name: "Veggie", price: 9 },
]
type Pizza ={
    
        name: string;
        price: number;
        

}


let cashInRegister = 100
const orderQueue = []
let nextOrderId = 1;
function addNewPizza(pizzaObj: Pizza) {
    menu.push(pizzaObj)
}

function placeOrder(pizzaName:string) {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName)
    if(!selectedPizza){
        console.error(`${pizzaName} is not found in the menu`)
        return
    }
    cashInRegister += selectedPizza.price
    const newOrder = { pizza: selectedPizza, id: nextOrderId++, status: "ordered" }
    orderQueue.push(newOrder)
    return newOrder
}
function completeOrder(orderId:number){
  
  const order = orderQueue.find(order => order.id === orderId);

  if (!order) return null;

  order.status = "completed";
  return order;
}




