//quais ações meu carrinho pode fazer

//casos de uso 
//-> adicionar item 
async function addItem(userCart, item) {
    userCart.push(item);
};
//-> deletar item
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1) {
        userCart.splice(index, 1);
    }
};
//-> remover item (quantidade)
async function removeItemQtd(userCart, item) {
    //1. encontra o indice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name);

    //2. caso não encontre item
    if (indexFound == -1) {
        console.log("Item não encontrado");
        return
    }

    //3. caso item > 1 -> subtrai item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -=1;
        return
    }

    //4. caso item = 1, deletar item
    if (userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1);
    }
}
//-> calcular o total (valor)
async function calcTotal(userCart) {
    console.log("\nO valor total do carrinho é: ");
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`📦 Total: ${result}`);
};
//display cart
async function displayCart(userCart) {
    console.log("\nLista de itens do carrinho:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$${item.price} | ${item.quantity}x| subtotal = ${item.subtotal()}`);
    });
}

export {
    addItem,
    deleteItem,
    removeItemQtd,
    calcTotal,
    displayCart
};