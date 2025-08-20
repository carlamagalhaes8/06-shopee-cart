import createItem from "./services/item.js";

const cart = [];

console.log("Welcome to your shopee cart!");

const item1 = await createItem("RashGuard", 20.99, 1);
const item2 = await createItem("Kimono", 150.99, 2);

console.log(item2.subtotal());