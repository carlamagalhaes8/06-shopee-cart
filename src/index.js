import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishlist = [];

console.log("Welcome to your shopee cart!");

// adiciona 2 itens ao carrinho
const item1 = await createItem("RashGuard", 49.99, 1);
const item2 = await createItem("Kimono", 249.99, 2);
const item3 = await createItem("Faixa azul", 39.99, 3);

// deleta 2 itens do carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// await cartService.removeItem(myCart, 2);
await cartService.removeItem(myCart, item2);

await cartService.displayCart(myCart);

// await cartService.addItem(myWhishlist, item3);

// await cartService.deleteItem(myCart, item2.name)
// await cartService.deleteItem(myCart, item1.name)

await cartService.calculateTotal(myCart);