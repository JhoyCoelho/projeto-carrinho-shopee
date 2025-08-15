import * as cartService from "./services/cart.js"
import createItem from "./services/item.js"

const myCart = [];
const myWishList = [];

console.log("Bem vindo ao seu carrinho de compras");

//criando itens
const item1 = await createItem("carrinho", 20.99, 1);
const item2 = await createItem("boneco", 39.99, 2);

//adicionando itens no carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItemQtd(myCart, item2);

//await cartService.deleteItem(myCart, item2.name);
await cartService.displayCart(myCart);

await cartService.calcTotal(myCart);